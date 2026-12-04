
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";

type Tab = "overview" | "users" | "menu" | "orders" | "transactions";

type MenuItem = {
  _id: string;
  itemName: string;
  category: string;
  description: string;
  price: number;
  location: string;
  image: string;
  status: string;
  createdAt?: string;
};

const API_URL = "http://localhost:5000";

const stats = [
  { title: "Total Users", value: "1,250", icon: "👥", color: "bg-blue-50" },
  { title: "Total Vendors", value: "85", icon: "🏪", color: "bg-purple-50" },
  { title: "Total Menu Items", value: "320", icon: "🍕", color: "bg-orange-50" },
  { title: "Total Revenue", value: "৳2,45,000", icon: "💰", color: "bg-green-50" },
];

const users = [
  { name: "Rahim Ahmed", email: "rahim@example.com", role: "Customer", status: "Active" },
  { name: "Karim Hasan", email: "karim@example.com", role: "Vendor", status: "Active" },
  { name: "Nusrat Jahan", email: "nusrat@example.com", role: "Customer", status: "Pending" },
  { name: "Sabbir Hossain", email: "sabbir@example.com", role: "Vendor", status: "Active" },
];

const navigation: { icon: string; label: string; tab: Tab }[] = [
  { icon: "▦", label: "Overview", tab: "overview" },
  { icon: "👥", label: "Manage Users", tab: "users" },
  { icon: "🍕", label: "Manage Menu", tab: "menu" },
  { icon: "📦", label: "Manage Orders", tab: "orders" },
  { icon: "💳", label: "Transactions", tab: "transactions" },
];

export default function AdminDashboardClient() {
  const [activeTab, setActiveTab] = useState<Tab>("overview");

  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [menuLoading, setMenuLoading] = useState(false);
  const [menuError, setMenuError] = useState("");
  const [approvingId, setApprovingId] = useState<string | null>(null);

  const pageTitle: Record<Tab, string> = {
    overview: "Overview",
    users: "Manage Users",
    menu: "Manage Menu",
    orders: "Manage Orders",
    transactions: "Transactions",
  };

  // GET: Fetch Pending Menu Items
  const loadPendingMenu = useCallback(async () => {
    try {
      setMenuLoading(true);
      setMenuError("");

      const response = await fetch(`${API_URL}/menu?status=Pending`);
      const result = await response.json();

      console.log("PENDING MENU RESPONSE:", result);

      if (!response.ok) {
        throw new Error(result.message || "Menu fetch failed");
      }

      setMenuItems(Array.isArray(result.data) ? result.data : []);
    } catch (error) {
      console.error("Pending Menu Fetch Error:", error);

      setMenuError(
        error instanceof Error
          ? error.message
          : "Something went wrong!"
      );
    } finally {
      setMenuLoading(false);
    }
  }, []);

  // Load Pending Menu when Admin opens Manage Menu
  useEffect(() => {
    if (activeTab === "menu") {
      loadPendingMenu();
    }
  }, [activeTab, loadPendingMenu]);

  // PATCH: Approve Menu Item
  const handleApprove = async (id: string) => {
    try {
      setApprovingId(id);

      const response = await fetch(
        `${API_URL}/menu/${id}/approve`,
        {
          method: "PATCH",
        }
      );

      const result = await response.json();

      console.log("APPROVE RESPONSE:", result);

      if (!response.ok) {
        throw new Error(result.message || "Menu approval failed");
      }

      alert("Menu approved successfully!");

      // Remove approved item from Pending list
      setMenuItems((previousItems) =>
        previousItems.filter((item) => item._id !== id)
      );
    } catch (error) {
      console.error("Menu Approval Error:", error);

      alert(
        error instanceof Error
          ? error.message
          : "Something went wrong!"
      );
    } finally {
      setApprovingId(null);
    }
  };

  return (
    <main className="min-h-screen bg-[#fffaf3] md:flex">

      {/* Sidebar */}
      <aside className="w-full shrink-0 bg-[#292524] p-6 text-white md:min-h-screen md:w-64">
        <Link href="/" className="text-2xl font-extrabold">
          🍕 PizzaHub
        </Link>

        <div className="my-9 rounded-2xl bg-white/10 p-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-xl">
            👑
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
          href="/"
          className="mt-12 block rounded-xl px-4 py-3 text-sm text-gray-300 hover:bg-white/10"
        >
          ← Back to Home
        </Link>
      </aside>

      {/* Main Content */}
      <section className="min-w-0 flex-1 p-5 md:p-8 lg:p-10">

        {/* Header */}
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

          <div className="rounded-xl bg-red-50 px-4 py-3 text-sm font-bold text-red-600">
            👑 Administrator
          </div>
        </div>

        {/* Overview */}
        {activeTab === "overview" && (
          <>
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => (
                <div
                  key={stat.title}
                  className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500">{stat.title}</p>
                      <h2 className="mt-3 text-2xl font-extrabold text-[#292524]">
                        {stat.value}
                      </h2>
                    </div>
                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl text-2xl ${stat.color}`}>
                      {stat.icon}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Actions */}
            <section className="mt-9">
              <h2 className="mb-5 text-xl font-extrabold text-[#292524]">
                Quick Management
              </h2>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  { icon: "👥", title: "Manage Users", desc: "View and manage customer and vendor accounts.", tab: "users" as Tab },
                  { icon: "🍕", title: "Manage Menu", desc: "Review and approve submitted menu items.", tab: "menu" as Tab },
                  { icon: "💳", title: "Transactions", desc: "Monitor vendor subscription payments.", tab: "transactions" as Tab },
                ].map((item) => (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => setActiveTab(item.tab)}
                    className="rounded-2xl border border-orange-100 bg-white p-6 text-left transition hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="text-3xl">{item.icon}</div>
                    <h3 className="mt-4 font-bold text-[#292524]">{item.title}</h3>
                    <p className="mt-2 text-sm text-gray-500">{item.desc}</p>
                  </button>
                ))}
              </div>
            </section>

            {/* Recent Users */}
            <section className="mt-9 overflow-hidden rounded-2xl border border-orange-100 bg-white">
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
                    {users.map((user) => (
                      <tr key={user.email} className="border-t border-gray-100 text-sm">
                        <td className="px-6 py-5 font-bold text-[#292524]">{user.name}</td>
                        <td className="px-6 py-5 text-gray-500">{user.email}</td>
                        <td className="px-6 py-5 text-gray-600">{user.role}</td>
                        <td className="px-6 py-5">
                          <span className={`rounded-full px-3 py-1 text-xs font-bold ${
                            user.status === "Active"
                              ? "bg-green-100 text-green-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}>
                            {user.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </>
        )}

        {/* Manage Users */}
        {activeTab === "users" && (
          <section className="overflow-hidden rounded-2xl border border-orange-100 bg-white">
            <div className="border-b border-gray-100 p-6">
              <h2 className="text-xl font-extrabold text-[#292524]">All Users</h2>
              <p className="mt-1 text-sm text-gray-500">Manage customer and vendor accounts.</p>
            </div>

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
                  {users.map((user) => (
                    <tr key={user.email} className="border-t border-gray-100 text-sm">
                      <td className="px-6 py-5 font-bold text-[#292524]">{user.name}</td>
                      <td className="px-6 py-5 text-gray-500">{user.email}</td>
                      <td className="px-6 py-5 text-gray-600">{user.role}</td>
                      <td className="px-6 py-5">{user.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Manage Menu */}
        {activeTab === "menu" && (
          <section className="overflow-hidden rounded-2xl border border-orange-100 bg-white">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 p-6">
              <div>
                <h2 className="text-xl font-extrabold text-[#292524]">
                  Pending Menu Items
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Review vendor submitted menu items and approve them.
                </p>
              </div>

              <button
                type="button"
                onClick={loadPendingMenu}
                className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-bold text-gray-600 hover:bg-gray-50"
              >
                ↻ Refresh
              </button>
            </div>

            {menuLoading ? (
              <p className="p-8 text-center text-gray-500">
                Loading menu items...
              </p>
            ) : menuError ? (
              <div className="p-8 text-center">
                <p className="text-red-600">{menuError}</p>
                <button
                  type="button"
                  onClick={loadPendingMenu}
                  className="mt-4 rounded-xl bg-red-600 px-5 py-2 text-sm font-bold text-white"
                >
                  Try Again
                </button>
              </div>
            ) : menuItems.length === 0 ? (
              <p className="p-8 text-center text-gray-500">
                No pending menu items found.
              </p>
            ) : (
              <div className="divide-y divide-gray-100">
                {menuItems.map((item) => (
                  <div
                    key={item._id}
                    className="flex flex-col gap-5 p-6 md:flex-row"
                  >
                    {item.image ? (
                      <img
                        src={item.image}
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

                        <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-bold text-yellow-700">
                          {item.status}
                        </span>
                      </div>

                      <p className="mt-1 text-sm text-gray-500">
                        {item.category}
                      </p>

                      <p className="mt-3 text-sm text-gray-600">
                        {item.description}
                      </p>

                      <p className="mt-2 text-sm text-gray-500">
                        📍 {item.location || "Location not provided"}
                      </p>

                      <p className="mt-2 text-lg font-extrabold text-red-600">
                        ৳{item.price}
                      </p>

                      <button
                        type="button"
                        disabled={approvingId === item._id}
                        onClick={() => handleApprove(item._id)}
                        className="mt-4 rounded-xl bg-green-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {approvingId === item._id
                          ? "Approving..."
                          : "✓ Approve Menu"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Manage Orders */}
        {activeTab === "orders" && (
          <section className="rounded-2xl border border-orange-100 bg-white p-6">
            <h2 className="text-xl font-extrabold text-[#292524]">Manage Orders</h2>
            <p className="mt-2 text-sm text-gray-500">
              Manage customer orders from this section.
            </p>
          </section>
        )}

        {/* Transactions */}
        {activeTab === "transactions" && (
          <section className="rounded-2xl border border-orange-100 bg-white p-6">
            <h2 className="text-xl font-extrabold text-[#292524]">Transactions</h2>
            <p className="mt-2 text-sm text-gray-500">
              Monitor vendor subscription payments from this section.
            </p>
          </section>
        )}

        <p className="mt-8 text-center text-sm text-gray-400">
          © 2026 PizzaHub. All rights reserved.
        </p>
      </section>
    </main>
  );
}
