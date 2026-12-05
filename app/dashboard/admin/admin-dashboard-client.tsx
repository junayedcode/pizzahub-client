"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { apiFetch, formatDate } from "@/lib/api";
import type {
  AdminStats,
  MenuItem,
  Order,
  Transaction,
  UserProfile,
} from "@/lib/types";
import DashboardChart from "@/components/ui/dashboard-chart";
import StatusBadge from "@/components/ui/status-badge";

type Tab = "overview" | "users" | "menu" | "orders" | "transactions";

const navigation: { icon: string; label: string; tab: Tab }[] = [
  { icon: "▦", label: "Overview", tab: "overview" },
  { icon: "👥", label: "Manage Users", tab: "users" },
  { icon: "🍕", label: "Manage Menu", tab: "menu" },
  { icon: "📦", label: "Manage Orders", tab: "orders" },
  { icon: "💳", label: "Transactions", tab: "transactions" },
];

const emptyStats: AdminStats = {
  totalUsers: 0,
  totalVendors: 0,
  totalCustomers: 0,
  totalMenuItems: 0,
  pendingMenuItems: 0,
  approvedMenuItems: 0,
  totalOrders: 0,
  pendingOrders: 0,
  totalTransactions: 0,
  premiumVendors: 0,
};

// Read JSON and throw a readable error when the API rejects the request.
async function readJson(path: string) {
  const response = await apiFetch(path);
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Request failed");
  }

  return result.data;
}

export default function AdminDashboardClient() {
  const [activeTab, setActiveTab] = useState<Tab>("overview");

  const [stats, setStats] = useState<AdminStats>(emptyStats);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionId, setActionId] = useState("");

  const [userSearch, setUserSearch] = useState("");
  const [userRole, setUserRole] = useState("all");
  const [menuSearch, setMenuSearch] = useState("");
  const [menuStatus, setMenuStatus] = useState("all");
  const [orderStatus, setOrderStatus] = useState("all");

  const pageTitle: Record<Tab, string> = {
    overview: "Overview",
    users: "Manage Users",
    menu: "Manage Menu",
    orders: "Manage Orders",
    transactions: "Transactions",
  };

  const loadDashboard = useCallback(async () => {
    try {
      // Wait one tick before updating state so this can be called safely
      // from an effect without causing a synchronous cascading render.
      await Promise.resolve();
      setLoading(true);
      setError("");

      const [statsData, usersData, menuData, ordersData, transactionsData] =
        await Promise.all([
          readJson("/admin/stats"),
          readJson("/admin/users"),
          readJson("/admin/menu"),
          readJson("/admin/orders"),
          readJson("/admin/transactions"),
        ]);

      setStats(statsData || emptyStats);
      setUsers(Array.isArray(usersData) ? usersData : []);
      setMenuItems(Array.isArray(menuData) ? menuData : []);
      setOrders(Array.isArray(ordersData) ? ordersData : []);
      setTransactions(Array.isArray(transactionsData) ? transactionsData : []);
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Could not load admin dashboard"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadDashboard();
    }, 0);

    return () => clearTimeout(timer);
  }, [loadDashboard]);

  const handleRoleChange = async (userId: string, role: string) => {
    try {
      setActionId(userId);

      const response = await apiFetch(`/admin/users/${userId}/role`, {
        method: "PATCH",
        body: JSON.stringify({ role: role }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Role update failed");
      }

      setUsers((previousUsers) =>
        previousUsers.map((user) =>
          user._id === userId ? { ...user, role: role } : user
        )
      );

      toast.success("User role updated successfully!");
    } catch (roleError) {
      toast.error(
        roleError instanceof Error ? roleError.message : "Role update failed"
      );
    } finally {
      setActionId("");
    }
  };

  const handleBlockToggle = async (user: UserProfile) => {
    try {
      setActionId(user._id);

      const response = await apiFetch(`/admin/users/${user._id}/block`, {
        method: "PATCH",
        body: JSON.stringify({ isBlocked: !user.isBlocked }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "User update failed");
      }

      setUsers((previousUsers) =>
        previousUsers.map((item) =>
          item._id === user._id
            ? { ...item, isBlocked: !user.isBlocked }
            : item
        )
      );

      toast.success(
        user.isBlocked ? "User unblocked successfully!" : "User blocked successfully!"
      );
    } catch (blockError) {
      toast.error(
        blockError instanceof Error ? blockError.message : "User update failed"
      );
    } finally {
      setActionId("");
    }
  };

  const handleMenuStatus = async (item: MenuItem, status: string) => {
    try {
      setActionId(item._id);

      const response = await apiFetch(`/admin/menu/${item._id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status: status }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Menu update failed");
      }

      setMenuItems((previousItems) =>
        previousItems.map((menuItem) =>
          menuItem._id === item._id
            ? { ...menuItem, status: status }
            : menuItem
        )
      );

      toast.success(`Menu item marked as ${status}!`);
      await loadDashboard();
    } catch (menuError) {
      toast.error(
        menuError instanceof Error ? menuError.message : "Menu update failed"
      );
    } finally {
      setActionId("");
    }
  };

  const handleDeleteMenu = async (item: MenuItem) => {
    const confirmed = window.confirm(
      `Delete "${item.itemName}"? This cannot be undone.`
    );

    if (!confirmed) {
      return;
    }

    try {
      setActionId(item._id);

      const response = await apiFetch(`/admin/menu/${item._id}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Delete failed");
      }

      setMenuItems((previousItems) =>
        previousItems.filter((menuItem) => menuItem._id !== item._id)
      );

      toast.success("Menu item deleted successfully!");
    } catch (deleteError) {
      toast.error(
        deleteError instanceof Error ? deleteError.message : "Delete failed"
      );
    } finally {
      setActionId("");
    }
  };

  const filteredUsers = users.filter((user) => {
    const search = userSearch.trim().toLowerCase();

    const matchesSearch =
      !search ||
      user.name.toLowerCase().includes(search) ||
      user.email.toLowerCase().includes(search);

    const matchesRole = userRole === "all" || user.role === userRole;

    return matchesSearch && matchesRole;
  });

  const filteredMenu = menuItems.filter((item) => {
    const search = menuSearch.trim().toLowerCase();

    const matchesSearch =
      !search ||
      item.itemName.toLowerCase().includes(search) ||
      item.category.toLowerCase().includes(search);

    const matchesStatus =
      menuStatus === "all" || item.status.toLowerCase() === menuStatus;

    return matchesSearch && matchesStatus;
  });

  const filteredOrders = orders.filter((order) => {
    return orderStatus === "all" || order.status.toLowerCase() === orderStatus;
  });

  const overviewCards = [
    {
      title: "Total Users",
      value: stats.totalUsers,
      icon: "👥",
      color: "bg-blue-50",
    },
    {
      title: "Total Vendors",
      value: stats.totalVendors,
      icon: "🏪",
      color: "bg-purple-50",
    },
    {
      title: "Menu Items",
      value: stats.totalMenuItems,
      icon: "🍕",
      color: "bg-orange-50",
    },
    {
      title: "Total Orders",
      value: stats.totalOrders,
      icon: "📦",
      color: "bg-green-50",
    },
  ];

  return (
    <main className="min-h-screen bg-[#fffaf3] md:flex">
      {/* Sidebar */}
      <aside className="w-full shrink-0 bg-[#292524] p-6 text-white md:min-h-screen md:w-64">
        <Link href="/" className="text-2xl font-extrabold">
          🍕 PizzaHub
        </Link>

        <div className="my-9 rounded-2xl bg-white/10 p-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-xl">
            🛡️
          </div>
          <h3 className="mt-3 font-bold">Administrator</h3>
          <p className="text-xs text-gray-400">Admin Account</p>
        </div>

        <p className="mb-4 text-xs font-bold uppercase tracking-widest text-gray-500">
          Admin Panel
        </p>

        <nav className="space-y-2">
          {navigation.map((item) => (
            <button
              key={item.tab}
              type="button"
              onClick={() => setActiveTab(item.tab)}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition ${
                activeTab === item.tab
                  ? "bg-red-600 text-white"
                  : "text-gray-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              <span>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <Link
          href="/dashboard/profile"
          className="mt-4 block rounded-xl px-4 py-3 text-sm text-gray-300 hover:bg-white/10"
        >
          👤 Profile Settings
        </Link>

        <Link
          href="/"
          className="mt-8 block rounded-xl px-4 py-3 text-sm text-gray-300 hover:bg-white/10"
        >
          ← Back to Home
        </Link>
      </aside>

      {/* Main Content */}
      <section className="min-w-0 flex-1 p-5 md:p-8 lg:p-10">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-gray-500">Admin Dashboard</p>
            <h1 className="mt-1 text-3xl font-extrabold text-[#292524]">
              {pageTitle[activeTab]}
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Manage and monitor your PizzaHub platform.
            </p>
          </div>

          <button
            type="button"
            onClick={loadDashboard}
            className="rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white hover:bg-red-700"
          >
            ↻ Refresh Data
          </button>
        </div>

        {loading && (
          <p className="rounded-2xl bg-white p-8 text-center text-gray-500">
            Loading admin dashboard...
          </p>
        )}

        {!loading && error && (
          <div className="rounded-2xl bg-white p-8 text-center">
            <p className="text-red-600">{error}</p>
            <button
              type="button"
              onClick={loadDashboard}
              className="mt-4 rounded-xl bg-red-600 px-5 py-2 text-sm font-bold text-white"
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && (
          <>
            {/* Overview */}
            {activeTab === "overview" && (
              <>
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                  {overviewCards.map((card) => (
                    <div
                      key={card.title}
                      className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-500">{card.title}</p>
                          <h2 className="mt-3 text-2xl font-extrabold text-[#292524]">
                            {card.value}
                          </h2>
                        </div>
                        <div
                          className={`flex h-12 w-12 items-center justify-center rounded-xl text-2xl ${card.color}`}
                        >
                          {card.icon}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 grid gap-6 lg:grid-cols-2">
                  <DashboardChart
                    title="Platform Overview"
                    items={[
                      { label: "Customers", value: stats.totalCustomers },
                      { label: "Vendors", value: stats.totalVendors },
                      { label: "Premium Vendors", value: stats.premiumVendors },
                      { label: "Pending Menu Items", value: stats.pendingMenuItems },
                      { label: "Pending Orders", value: stats.pendingOrders },
                    ]}
                  />

                  <section className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm">
                    <h2 className="text-xl font-extrabold text-[#292524]">
                      Quick Management
                    </h2>

                    <div className="mt-5 grid gap-3">
                      <button
                        type="button"
                        onClick={() => setActiveTab("users")}
                        className="rounded-xl border border-orange-100 p-4 text-left font-bold text-[#292524] hover:bg-orange-50"
                      >
                        👥 Manage Users
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab("menu")}
                        className="rounded-xl border border-orange-100 p-4 text-left font-bold text-[#292524] hover:bg-orange-50"
                      >
                        🍕 Review Menu Items
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab("orders")}
                        className="rounded-xl border border-orange-100 p-4 text-left font-bold text-[#292524] hover:bg-orange-50"
                      >
                        📦 View Orders
                      </button>
                    </div>
                  </section>
                </div>

                <section className="mt-8 overflow-hidden rounded-2xl border border-orange-100 bg-white">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 p-6">
                    <div>
                      <h2 className="text-xl font-extrabold text-[#292524]">
                        Recent Users
                      </h2>
                      <p className="mt-1 text-sm text-gray-500">
                        Recently registered platform users
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveTab("users")}
                      className="text-sm font-bold text-red-600 hover:underline"
                    >
                      View All →
                    </button>
                  </div>

                  {users.length === 0 ? (
                    <p className="p-8 text-center text-gray-500">
                      No users found.
                    </p>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[650px] text-left">
                        <thead className="bg-[#fffaf3] text-sm text-gray-500">
                          <tr>
                            <th className="px-6 py-4">Name</th>
                            <th className="px-6 py-4">Email</th>
                            <th className="px-6 py-4">Role</th>
                            <th className="px-6 py-4">Status</th>
                          </tr>
                        </thead>

                        <tbody>
                          {users.slice(0, 5).map((user) => (
                            <tr
                              key={user._id}
                              className="border-t border-gray-100 text-sm"
                            >
                              <td className="px-6 py-5 font-bold text-[#292524]">
                                {user.name}
                              </td>
                              <td className="px-6 py-5 text-gray-500">
                                {user.email}
                              </td>
                              <td className="px-6 py-5 capitalize text-gray-600">
                                {user.role}
                              </td>
                              <td className="px-6 py-5">
                                <span
                                  className={`rounded-full px-3 py-1 text-xs font-bold ${
                                    user.isBlocked
                                      ? "bg-red-100 text-red-700"
                                      : "bg-green-100 text-green-700"
                                  }`}
                                >
                                  {user.isBlocked ? "Blocked" : "Active"}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              </>
            )}

            {/* Manage Users */}
            {activeTab === "users" && (
              <section className="overflow-hidden rounded-2xl border border-orange-100 bg-white">
                <div className="border-b border-gray-100 p-6">
                  <h2 className="text-xl font-extrabold text-[#292524]">
                    All Users
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Search users, change roles and block accounts when needed.
                  </p>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      value={userSearch}
                      onChange={(event) => setUserSearch(event.target.value)}
                      placeholder="Search by name or email"
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-red-500"
                    />

                    <select
                      value={userRole}
                      onChange={(event) => setUserRole(event.target.value)}
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-red-500"
                    >
                      <option value="all">All Roles</option>
                      <option value="customer">Customers</option>
                      <option value="vendor">Vendors</option>
                      <option value="admin">Admins</option>
                    </select>
                  </div>
                </div>

                {filteredUsers.length === 0 ? (
                  <p className="p-8 text-center text-gray-500">
                    No users match your search.
                  </p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[900px] text-left">
                      <thead className="bg-[#fffaf3] text-sm text-gray-500">
                        <tr>
                          <th className="px-6 py-4">Name</th>
                          <th className="px-6 py-4">Email</th>
                          <th className="px-6 py-4">Role</th>
                          <th className="px-6 py-4">Status</th>
                          <th className="px-6 py-4">Actions</th>
                        </tr>
                      </thead>

                      <tbody>
                        {filteredUsers.map((user) => (
                          <tr
                            key={user._id}
                            className="border-t border-gray-100 text-sm"
                          >
                            <td className="px-6 py-5 font-bold text-[#292524]">
                              {user.name}
                            </td>
                            <td className="px-6 py-5 text-gray-500">
                              {user.email}
                            </td>
                            <td className="px-6 py-5">
                              <select
                                value={user.role}
                                disabled={actionId === user._id}
                                onChange={(event) =>
                                  handleRoleChange(user._id, event.target.value)
                                }
                                className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm capitalize outline-none focus:border-red-500"
                              >
                                <option value="customer">Customer</option>
                                <option value="vendor">Vendor</option>
                                <option value="admin">Admin</option>
                              </select>
                            </td>
                            <td className="px-6 py-5">
                              <span
                                className={`rounded-full px-3 py-1 text-xs font-bold ${
                                  user.isBlocked
                                    ? "bg-red-100 text-red-700"
                                    : "bg-green-100 text-green-700"
                                }`}
                              >
                                {user.isBlocked ? "Blocked" : "Active"}
                              </span>
                            </td>
                            <td className="px-6 py-5">
                              <button
                                type="button"
                                disabled={actionId === user._id}
                                onClick={() => handleBlockToggle(user)}
                                className={`rounded-lg px-3 py-2 text-xs font-bold disabled:opacity-50 ${
                                  user.isBlocked
                                    ? "bg-green-50 text-green-700"
                                    : "bg-red-50 text-red-700"
                                }`}
                              >
                                {user.isBlocked ? "Unblock" : "Block"}
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            )}

            {/* Manage Menu */}
            {activeTab === "menu" && (
              <section className="overflow-hidden rounded-2xl border border-orange-100 bg-white">
                <div className="border-b border-gray-100 p-6">
                  <h2 className="text-xl font-extrabold text-[#292524]">
                    All Menu Items
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Review vendor submissions and approve or reject them.
                  </p>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      value={menuSearch}
                      onChange={(event) => setMenuSearch(event.target.value)}
                      placeholder="Search by item name or category"
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-red-500"
                    />

                    <select
                      value={menuStatus}
                      onChange={(event) => setMenuStatus(event.target.value)}
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-red-500"
                    >
                      <option value="all">All Statuses</option>
                      <option value="pending">Pending</option>
                      <option value="approved">Approved</option>
                      <option value="rejected">Rejected</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>
                </div>

                {filteredMenu.length === 0 ? (
                  <p className="p-8 text-center text-gray-500">
                    No menu items match your filters.
                  </p>
                ) : (
                  <div className="divide-y divide-gray-100">
                    {filteredMenu.map((item) => {
                      const image = item.images?.[0] || item.image || "";

                      return (
                        <div
                          key={item._id}
                          className="flex flex-col gap-5 p-6 md:flex-row"
                        >
                          {image ? (
                            <img
                              src={image}
                              alt={item.itemName}
                              className="h-36 w-full rounded-xl object-cover md:w-44"
                            />
                          ) : (
                            <div className="flex h-36 w-full items-center justify-center rounded-xl bg-orange-50 text-4xl md:w-44">
                              🍕
                            </div>
                          )}

                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-3">
                              <h3 className="text-lg font-extrabold text-[#292524]">
                                {item.itemName}
                              </h3>
                              <StatusBadge status={item.status} />
                            </div>

                            <p className="mt-1 text-sm text-gray-500">
                              {item.category}
                            </p>

                            <p className="mt-3 text-sm text-gray-600">
                              {item.description}
                            </p>

                            <p className="mt-2 text-sm text-gray-500">
                              🏪 {item.vendorName || "Unknown vendor"} · 📍{" "}
                              {item.location || "Location not provided"}
                            </p>

                            <p className="mt-2 text-lg font-extrabold text-red-600">
                              ৳{item.price}
                            </p>

                            <div className="mt-4 flex flex-wrap gap-2">
                              {item.status !== "approved" && (
                                <button
                                  type="button"
                                  disabled={actionId === item._id}
                                  onClick={() =>
                                    handleMenuStatus(item, "approved")
                                  }
                                  className="rounded-xl bg-green-600 px-4 py-2 text-sm font-bold text-white hover:bg-green-700 disabled:opacity-50"
                                >
                                  ✓ Approve
                                </button>
                              )}

                              {item.status !== "rejected" && (
                                <button
                                  type="button"
                                  disabled={actionId === item._id}
                                  onClick={() =>
                                    handleMenuStatus(item, "rejected")
                                  }
                                  className="rounded-xl bg-yellow-500 px-4 py-2 text-sm font-bold text-white hover:bg-yellow-600 disabled:opacity-50"
                                >
                                  ✕ Reject
                                </button>
                              )}

                              <button
                                type="button"
                                disabled={actionId === item._id}
                                onClick={() => handleDeleteMenu(item)}
                                className="rounded-xl bg-red-50 px-4 py-2 text-sm font-bold text-red-700 hover:bg-red-100 disabled:opacity-50"
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            )}

            {/* Manage Orders */}
            {activeTab === "orders" && (
              <section className="overflow-hidden rounded-2xl border border-orange-100 bg-white">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 p-6">
                  <div>
                    <h2 className="text-xl font-extrabold text-[#292524]">
                      All Orders
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                      Monitor customer orders across all vendors.
                    </p>
                  </div>

                  <select
                    value={orderStatus}
                    onChange={(event) => setOrderStatus(event.target.value)}
                    className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-red-500"
                  >
                    <option value="all">All Statuses</option>
                    <option value="pending">Pending</option>
                    <option value="accepted">Accepted</option>
                    <option value="rejected">Rejected</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>

                {filteredOrders.length === 0 ? (
                  <p className="p-8 text-center text-gray-500">
                    No orders found.
                  </p>
                ) : (
                  <div className="divide-y divide-gray-100">
                    {filteredOrders.map((order) => (
                      <div key={order._id} className="p-6">
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div>
                            <h3 className="font-extrabold text-[#292524]">
                              {order.itemName}
                            </h3>
                            <p className="mt-1 text-sm text-gray-500">
                              Customer: {order.customerName} ({order.customerEmail})
                            </p>
                            <p className="mt-1 text-sm text-gray-500">
                              Vendor: {order.vendorName || "Unknown vendor"}
                            </p>
                          </div>
                          <StatusBadge status={order.status} />
                        </div>

                        <div className="mt-4 grid gap-3 text-sm text-gray-600 md:grid-cols-2">
                          <p>💰 Amount: ৳{order.itemPrice}</p>
                          <p>📅 Delivery: {formatDate(order.deliveryDate)}</p>
                          <p>📍 Address: {order.deliveryAddress}</p>
                          <p>🕒 Ordered: {formatDate(order.createdAt)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* Transactions */}
            {activeTab === "transactions" && (
              <section className="overflow-hidden rounded-2xl border border-orange-100 bg-white">
                <div className="border-b border-gray-100 p-6">
                  <h2 className="text-xl font-extrabold text-[#292524]">
                    Transactions
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Completed Stripe order payments will appear here.
                  </p>
                </div>

                {transactions.length === 0 ? (
                  <div className="p-10 text-center">
                    <p className="text-5xl">💳</p>
                    <h3 className="mt-4 text-lg font-bold text-[#292524]">
                      No transactions yet
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
                      Completed Stripe order payments will appear here.
                    </p>
                  </div>
                ) : (
                  <div className="divide-y divide-gray-100">
                    {transactions.map((transaction) => (
                      <div
                        key={transaction._id}
                        className="flex flex-wrap items-center justify-between gap-4 p-6 text-sm"
                      >
                        <div>
                          <p className="font-bold text-[#292524]">
                            {transaction.itemName ||
                              transaction.vendorName ||
                              "Order payment"}
                          </p>
                          <p className="mt-1 text-gray-500">
                            {formatDate(transaction.createdAt)}
                          </p>
                        </div>

                        <div className="text-right">
                          <p className="font-extrabold text-[#292524]">
                            ৳{transaction.amount || 0}
                          </p>
                          <p className="mt-1 capitalize text-gray-500">
                            {transaction.status || "completed"}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}
          </>
        )}

        <p className="mt-8 text-center text-sm text-gray-400">
          © 2026 PizzaHub. All rights reserved.
        </p>
      </section>
    </main>
  );
}
