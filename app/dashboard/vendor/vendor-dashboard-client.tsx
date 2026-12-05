"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import AddMenuForm, { type MenuFormData } from "./addmenuform";
import { apiFetch, formatDate } from "@/lib/api";
import type { MenuItem, Order, SubscriptionInfo } from "@/lib/types";
import StatusBadge from "@/components/ui/status-badge";
import DashboardChart from "@/components/ui/dashboard-chart";

type Tab = "overview" | "menu" | "add" | "orders" | "subscription";

const navigation: { icon: string; label: string; tab: Tab }[] = [
  { icon: "▦", label: "Overview", tab: "overview" },
  { icon: "🍕", label: "My Menu Items", tab: "menu" },
  { icon: "➕", label: "Add Menu Item", tab: "add" },
  { icon: "📦", label: "Customer Orders", tab: "orders" },
  { icon: "⭐", label: "Subscription", tab: "subscription" },
];

export default function VendorDashboardClient() {
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [subscription, setSubscription] = useState<SubscriptionInfo | null>(
    null
  );
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [subscriptionAction, setSubscriptionAction] = useState<
    "" | "checkout" | "cancel" | "resume"
  >("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const pageTitle: Record<Tab, string> = {
    overview: "Overview",
    menu: "My Menu Items",
    add: editingItem ? "Edit Menu Item" : "Add Menu Item",
    orders: "Customer Orders",
    subscription: "Subscription",
  };

  const loadMenuItems = useCallback(async () => {
    const response = await apiFetch("/menu/vendor");
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Could not load menu items");
    }

    setMenuItems(Array.isArray(result.data) ? result.data : []);
  }, []);

  const loadOrders = useCallback(async () => {
    const response = await apiFetch("/orders/vendor");
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Could not load orders");
    }

    setOrders(Array.isArray(result.data) ? result.data : []);
  }, []);

  const loadSubscription = useCallback(async () => {
    const response = await apiFetch("/subscription/me");
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Could not load subscription");
    }

    setSubscription(result.data);
    return result.data;
  }, []);

  const handleUpgrade = async () => {
    setSubscriptionAction("checkout");

    try {
      const response = await apiFetch("/subscription/checkout", {
        method: "POST",
      });
      const result = await response.json();

      if (!response.ok || !result.url) {
        throw new Error(
          result.message || "Could not start subscription checkout"
        );
      }

      window.location.assign(result.url);
    } catch (checkoutError) {
      toast.error(
        checkoutError instanceof Error
          ? checkoutError.message
          : "Subscription checkout failed"
      );
      setSubscriptionAction("");
    }
  };

  const handleCancelSubscription = async () => {
    if (
      !window.confirm(
        "Premium stays active until the end of the current billing period. Cancel renewal?"
      )
    ) {
      return;
    }

    setSubscriptionAction("cancel");

    try {
      const response = await apiFetch("/subscription/cancel", {
        method: "POST",
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Could not cancel subscription");
      }

      toast.success(result.message || "Subscription cancellation scheduled.");
      await loadSubscription();
    } catch (cancelError) {
      toast.error(
        cancelError instanceof Error
          ? cancelError.message
          : "Subscription cancellation failed"
      );
    } finally {
      setSubscriptionAction("");
    }
  };

  const handleResumeSubscription = async () => {
    setSubscriptionAction("resume");

    try {
      const response = await apiFetch("/subscription/resume", {
        method: "POST",
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Could not resume subscription");
      }

      toast.success(result.message || "Subscription renewal resumed.");
      await loadSubscription();
    } catch (resumeError) {
      toast.error(
        resumeError instanceof Error
          ? resumeError.message
          : "Subscription resume failed"
      );
    } finally {
      setSubscriptionAction("");
    }
  };

  const loadDashboard = useCallback(async () => {
    try {
      // Wait one tick before updating state when called from an effect.
      await Promise.resolve();
      setLoading(true);
      setError("");

      await Promise.all([loadMenuItems(), loadOrders(), loadSubscription()]);
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Could not load dashboard data"
      );
    } finally {
      setLoading(false);
    }
  }, [loadMenuItems, loadOrders, loadSubscription]);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadDashboard();
    }, 0);

    return () => clearTimeout(timer);
  }, [loadDashboard]);

  // The checkout success URL only tells us Stripe finished; the webhook is
  // still the source of truth, so refresh the plan shortly after returning.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const checkoutState = params.get("subscription");

    if (!checkoutState) {
      return;
    }

    window.history.replaceState(null, "", window.location.pathname);

    const openTabTimer = setTimeout(() => {
      setActiveTab("subscription");
    }, 0);

    if (checkoutState === "cancelled") {
      toast.info("Premium checkout was cancelled.");
      return () => clearTimeout(openTabTimer);
    }

    toast.success("Payment received. Activating Premium…");

    let attempts = 0;
    let refreshTimer: ReturnType<typeof setTimeout>;

    const refreshSubscription = async () => {
      attempts += 1;

      try {
        const latestSubscription = await loadSubscription();

        if (latestSubscription?.isPremium || attempts >= 8) {
          return;
        }
      } catch {
        if (attempts >= 8) {
          return;
        }
      }

      refreshTimer = setTimeout(refreshSubscription, 1500);
    };

    refreshTimer = setTimeout(refreshSubscription, 1500);

    return () => {
      clearTimeout(openTabTimer);
      clearTimeout(refreshTimer);
    };
  }, [loadSubscription]);

  const handleSaveItem = async (data: MenuFormData) => {
    const url = editingItem ? `/menu/${editingItem._id}` : "/menu";
    const method = editingItem ? "PATCH" : "POST";

    const response = await apiFetch(url, {
      method: method,
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Menu save failed");
    }

    toast.success(editingItem ? "Menu item updated!" : "Menu item added!");
    setEditingItem(null);
    await loadMenuItems();
    await loadSubscription();
    setActiveTab("menu");
  };

  const handleDeleteItem = async (item: MenuItem) => {
    const confirmed = window.confirm(
      `Delete "${item.itemName}"? This cannot be undone.`
    );

    if (!confirmed) {
      return;
    }

    try {
      const response = await apiFetch(`/menu/${item._id}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Delete failed");
      }

      toast.success("Menu item deleted!");
      await loadMenuItems();
      await loadSubscription();
    } catch (deleteError) {
      toast.error(
        deleteError instanceof Error ? deleteError.message : "Delete failed"
      );
    }
  };

  const handleToggleAvailability = async (item: MenuItem) => {
    try {
      const response = await apiFetch(`/menu/${item._id}`, {
        method: "PATCH",
        body: JSON.stringify({ isAvailable: !item.isAvailable }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Availability update failed");
      }

      toast.success(
        item.isAvailable ? "Item marked as unavailable" : "Item is now available"
      );
      await loadMenuItems();
    } catch (updateError) {
      toast.error(
        updateError instanceof Error
          ? updateError.message
          : "Availability update failed"
      );
    }
  };

  const handleOrderAction = async (orderId: string, action: "accept" | "reject") => {
    try {
      const response = await apiFetch(`/orders/${orderId}/${action}`, {
        method: "PATCH",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || `Could not ${action} order`);
      }

      toast.success(`Order ${action}ed successfully!`);
      await loadOrders();
    } catch (orderError) {
      toast.error(
        orderError instanceof Error ? orderError.message : "Order update failed"
      );
    }
  };

  const activeItems = menuItems.filter(
    (item) => item.status === "approved" && item.isAvailable
  ).length;
  const pendingOrders = orders.filter((order) => order.status === "pending").length;
  const acceptedOrders = orders.filter((order) => order.status === "accepted").length;
  const planName = subscription?.isPremium ? "Premium" : "Free";

  const stats = [
    { title: "Total Menu Items", value: menuItems.length, icon: "🍕", color: "bg-orange-50" },
    { title: "Active Items", value: activeItems, icon: "✅", color: "bg-green-50" },
    { title: "Pending Orders", value: pendingOrders, icon: "📦", color: "bg-yellow-50" },
    { title: "Accepted Orders", value: acceptedOrders, icon: "🚚", color: "bg-blue-50" },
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
            🏪
          </div>
          <h3 className="mt-3 font-bold">Vendor Account</h3>
          <p className="text-xs text-gray-400">Restaurant Owner</p>
          <span className="mt-2 inline-block rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-700">
            {planName} Plan
          </span>
        </div>

        <p className="mb-4 text-xs font-bold uppercase tracking-widest text-gray-500">
          Vendor Panel
        </p>

        <nav className="space-y-2">
          {navigation.map((item) => (
            <button
              key={item.tab}
              type="button"
              onClick={() => {
                setEditingItem(null);
                setActiveTab(item.tab);
              }}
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
        <div className="mb-8">
          <p className="text-sm text-gray-500">Vendor Dashboard</p>
          <h1 className="mt-1 text-3xl font-extrabold text-[#292524]">
            {pageTitle[activeTab]}
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Manage your restaurant, menu and customer orders.
          </p>
        </div>

        {loading && (
          <p className="rounded-2xl bg-white p-8 text-center text-gray-500">
            Loading dashboard...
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
                <section className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-orange-200 bg-white p-6">
                  <div>
                    <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-700">
                      {planName.toUpperCase()} PLAN
                    </span>
                    <h2 className="mt-3 text-xl font-extrabold text-[#292524]">
                      You are using the {planName} Plan
                    </h2>
                    <p className="mt-2 text-sm text-gray-500">
                      {subscription?.isPremium
                        ? "You can publish unlimited menu items."
                        : `You can have up to ${subscription?.freeLimit || 3} active menu items.`}
                    </p>
                  </div>

                  <button
                    onClick={() => setActiveTab("subscription")}
                    className="rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white hover:bg-red-700"
                  >
                    View Plans →
                  </button>
                </section>

                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                  {stats.map((stat) => (
                    <div
                      key={stat.title}
                      className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm"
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

                <div className="mt-8 grid gap-6 lg:grid-cols-2">
                  <DashboardChart
                    title="Menu and Orders"
                    items={[
                      { label: "Menu Items", value: menuItems.length },
                      { label: "Active Items", value: activeItems },
                      { label: "Pending Orders", value: pendingOrders },
                      { label: "Accepted Orders", value: acceptedOrders },
                    ]}
                  />

                  <section className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm">
                    <h2 className="text-xl font-extrabold text-[#292524]">
                      Quick Actions
                    </h2>

                    <div className="mt-5 grid gap-3">
                      <button
                        type="button"
                        onClick={() => setActiveTab("menu")}
                        className="rounded-xl border border-orange-100 p-4 text-left font-bold text-[#292524] hover:bg-orange-50"
                      >
                        🍕 My Menu Items
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingItem(null);
                          setActiveTab("add");
                        }}
                        className="rounded-xl border border-orange-100 p-4 text-left font-bold text-[#292524] hover:bg-orange-50"
                      >
                        ➕ Add Menu Item
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab("orders")}
                        className="rounded-xl border border-orange-100 p-4 text-left font-bold text-[#292524] hover:bg-orange-50"
                      >
                        📦 Customer Orders
                      </button>
                    </div>
                  </section>
                </div>

                <RecentOrders
                  orders={orders.slice(0, 4)}
                  onViewAll={() => setActiveTab("orders")}
                />
              </>
            )}

            {/* My Menu Items */}
            {activeTab === "menu" && (
              <section className="overflow-hidden rounded-2xl border border-orange-100 bg-white">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 p-6">
                  <div>
                    <h2 className="text-xl font-extrabold text-[#292524]">
                      Your Menu Items
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                      Total {menuItems.length} items
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      setEditingItem(null);
                      setActiveTab("add");
                    }}
                    className="rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white hover:bg-red-700"
                  >
                    + Add New Item
                  </button>
                </div>

                {menuItems.length === 0 ? (
                  <p className="p-8 text-center text-gray-500">
                    No menu items found. Please add a menu item.
                  </p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[850px] text-left">
                      <thead className="bg-[#fffaf3] text-sm text-gray-500">
                        <tr>
                          <th className="px-6 py-4">Item</th>
                          <th className="px-6 py-4">Category</th>
                          <th className="px-6 py-4">Price</th>
                          <th className="px-6 py-4">Status</th>
                          <th className="px-6 py-4">Available</th>
                          <th className="px-6 py-4">Actions</th>
                        </tr>
                      </thead>

                      <tbody>
                        {menuItems.map((item) => (
                          <tr key={item._id} className="border-t border-gray-100 text-sm">
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                {item.images?.[0] ? (
                                  <img
                                    src={item.images[0]}
                                    alt={item.itemName}
                                    className="h-12 w-12 rounded-lg object-cover"
                                  />
                                ) : (
                                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-orange-50 text-xl">
                                    🍕
                                  </div>
                                )}
                                <span className="font-bold text-[#292524]">
                                  {item.itemName}
                                </span>
                              </div>
                            </td>
                            <td className="px-6 py-4 text-gray-600">
                              {item.category}
                            </td>
                            <td className="px-6 py-4 font-bold text-[#292524]">
                              ৳{item.price}
                            </td>
                            <td className="px-6 py-4">
                              <StatusBadge status={item.status} />
                            </td>
                            <td className="px-6 py-4">
                              <button
                                type="button"
                                onClick={() => handleToggleAvailability(item)}
                                className={`rounded-full px-3 py-1 text-xs font-bold ${
                                  item.isAvailable
                                    ? "bg-green-100 text-green-700"
                                    : "bg-gray-100 text-gray-600"
                                }`}
                              >
                                {item.isAvailable ? "Available" : "Unavailable"}
                              </button>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex flex-wrap gap-2">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingItem(item);
                                    setActiveTab("add");
                                  }}
                                  className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700"
                                >
                                  Edit
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteItem(item)}
                                  className="rounded-lg bg-red-50 px-3 py-2 text-xs font-bold text-red-700"
                                >
                                  Delete
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            )}

            {/* Add / Edit Menu Item */}
            {activeTab === "add" && (
              <AddMenuForm
                key={editingItem?._id || "new-menu-item"}
                initialData={editingItem}
                onCancel={() => {
                  setEditingItem(null);
                  setActiveTab("menu");
                }}
                onSubmit={handleSaveItem}
              />
            )}

            {/* Customer Orders */}
            {activeTab === "orders" && (
              <section className="overflow-hidden rounded-2xl border border-orange-100 bg-white">
                <div className="border-b border-gray-100 p-6">
                  <h2 className="text-xl font-extrabold text-[#292524]">
                    Customer Orders
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Accept or reject pending orders from your customers.
                  </p>
                </div>

                {orders.length === 0 ? (
                  <p className="p-8 text-center text-gray-500">
                    No customer orders yet.
                  </p>
                ) : (
                  <div className="divide-y divide-gray-100">
                    {orders.map((order) => (
                      <div key={order._id} className="p-6">
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div>
                            <h3 className="font-extrabold text-[#292524]">
                              {order.itemName}
                            </h3>
                            <p className="mt-1 text-sm text-gray-500">
                              Customer: {order.customerName} ({order.customerEmail})
                            </p>
                          </div>

                          <StatusBadge status={order.status} />
                        </div>

                        <div className="mt-4 grid gap-3 text-sm text-gray-600 md:grid-cols-2">
                          <p>📅 Delivery: {formatDate(order.deliveryDate)}</p>
                          <p>💰 Amount: ৳{order.itemPrice}</p>
                          <p>
                            💳 Payment: {order.paymentStatus || "unpaid"}
                          </p>
                          <p>📍 Address: {order.deliveryAddress}</p>
                          <p>🕒 Requested: {formatDate(order.createdAt)}</p>
                        </div>

                        {order.message && (
                          <p className="mt-3 rounded-xl bg-orange-50 p-3 text-sm text-gray-600">
                            Message: {order.message}
                          </p>
                        )}

                        {order.status === "pending" && (
                          <div className="mt-4 flex flex-wrap gap-3">
                            {order.paymentStatus === "paid" && (
                              <button
                                type="button"
                                onClick={() =>
                                  handleOrderAction(order._id, "accept")
                                }
                                className="rounded-xl bg-green-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-green-700"
                              >
                                ✓ Accept Order
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => handleOrderAction(order._id, "reject")}
                              className="rounded-xl bg-red-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-red-700"
                            >
                              ✕ Reject Order
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* Subscription */}
            {activeTab === "subscription" && (
              <section>
                <div className="mb-6 rounded-2xl border border-orange-200 bg-white p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-700">
                        CURRENT PLAN
                      </span>
                      <h2 className="mt-3 text-2xl font-extrabold text-[#292524]">
                        {planName} Plan
                      </h2>
                    </div>

                    <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-bold uppercase text-gray-600">
                      {(
                        subscription?.status ||
                        (subscription?.isPremium ? "active" : "inactive")
                      ).replace(/_/g, " ")}
                    </span>
                  </div>

                  <p className="mt-3 text-sm text-gray-500">
                    Active menu items: {subscription?.activeItems || 0} /{" "}
                    {subscription?.isPremium
                      ? "Unlimited"
                      : subscription?.freeLimit || 3}
                  </p>

                  {subscription?.subscriptionExpiresAt && (
                    <p className="mt-1 text-sm text-gray-500">
                      {subscription.isPremium
                        ? subscription.cancelAtPeriodEnd
                          ? `Premium ends on ${formatDate(
                              subscription.subscriptionExpiresAt
                            )}`
                          : `Next billing date: ${formatDate(
                              subscription.subscriptionExpiresAt
                            )}`
                        : `Previous subscription ended on ${formatDate(
                            subscription.subscriptionExpiresAt
                          )}`}
                    </p>
                  )}

                  {subscription?.isPremium && (
                    <span className="mt-3 inline-block rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
                      ⭐ Premium Vendor
                    </span>
                  )}

                  {subscription?.isPremium &&
                    subscription.cancelAtPeriodEnd && (
                      <div className="mt-4 rounded-xl bg-amber-50 p-3">
                        <p className="text-sm text-amber-800">
                          Your subscription is set to cancel at the end of the
                          current billing period. Premium stays active until
                          then.
                        </p>
                        <button
                          type="button"
                          onClick={handleResumeSubscription}
                          disabled={Boolean(subscriptionAction)}
                          className="mt-3 rounded-xl bg-amber-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          {subscriptionAction === "resume"
                            ? "Resuming…"
                            : "Resume renewal"}
                        </button>
                      </div>
                    )}
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                  <div className="rounded-2xl border border-orange-100 bg-white p-7">
                    <h3 className="text-xl font-extrabold text-[#292524]">
                      Free Plan
                    </h3>
                    <p className="mt-3 text-3xl font-extrabold text-[#292524]">
                      ৳0 <span className="text-sm font-medium text-gray-400">/ month</span>
                    </p>
                    <ul className="my-6 space-y-3 text-sm text-gray-600">
                      <li>✓ Up to 3 active menu items</li>
                      <li>✓ Basic restaurant dashboard</li>
                      <li>✓ Receive customer orders</li>
                    </ul>
                    <button
                      disabled
                      className="w-full rounded-xl bg-gray-100 py-3 font-bold text-gray-500"
                    >
                      {subscription?.isPremium ? "Free Plan" : "Current Plan"}
                    </button>
                  </div>

                  <div className="rounded-2xl border-2 border-red-500 bg-white p-7">
                    <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-600">
                      RECOMMENDED
                    </span>
                    <h3 className="mt-4 text-xl font-extrabold text-[#292524]">
                      Premium Plan
                    </h3>
                    <p className="mt-3 text-3xl font-extrabold text-[#292524]">
                      $19 <span className="text-sm font-medium text-gray-400">/ month</span>
                    </p>
                    <ul className="my-6 space-y-3 text-sm text-gray-600">
                      <li>✓ Unlimited menu items</li>
                      <li>✓ Featured homepage placement</li>
                      <li>✓ Premium vendor badge</li>
                      <li>✓ All Free Plan features</li>
                    </ul>

                    {subscription?.isPremium ? (
                      <>
                        <button
                          disabled
                          className="w-full rounded-xl bg-green-600 py-3 font-bold text-white"
                        >
                          ✓ Premium Active
                        </button>
                        {subscription.canManage &&
                          !subscription.cancelAtPeriodEnd && (
                            <button
                              type="button"
                              onClick={handleCancelSubscription}
                              disabled={Boolean(subscriptionAction)}
                              className="mt-3 w-full rounded-xl border border-gray-200 py-3 text-sm font-bold text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                              {subscriptionAction === "cancel"
                                ? "Scheduling cancellation…"
                                : "Cancel renewal"}
                            </button>
                          )}
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={handleUpgrade}
                        disabled={
                          subscriptionAction === "checkout" ||
                          subscription?.priceConfigured === false
                        }
                        className="w-full rounded-xl bg-red-600 py-3 font-bold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {subscriptionAction === "checkout"
                          ? "Redirecting to Stripe…"
                          : subscription?.priceConfigured === false
                            ? "Payments not configured"
                            : "Upgrade to Premium"}
                      </button>
                    )}
                  </div>
                </div>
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

function RecentOrders({
  orders,
  onViewAll,
}: {
  orders: Order[];
  onViewAll?: () => void;
}) {
  return (
    <section className="mt-9 overflow-hidden rounded-2xl border border-orange-100 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 p-6">
        <div>
          <h2 className="text-xl font-extrabold text-[#292524]">
            Recent Orders
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Latest customer orders
          </p>
        </div>

        {onViewAll && (
          <button
            onClick={onViewAll}
            className="text-sm font-bold text-red-600 hover:underline"
          >
            View All →
          </button>
        )}
      </div>

      {orders.length === 0 ? (
        <p className="p-8 text-center text-gray-500">No recent orders.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left">
            <thead className="bg-[#fffaf3] text-sm text-gray-500">
              <tr>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Pizza</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Delivery</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr key={order._id} className="border-t border-gray-100 text-sm">
                  <td className="px-6 py-5 text-gray-600">
                    {order.customerName}
                  </td>
                  <td className="px-6 py-5 text-gray-600">
                    {order.itemName}
                  </td>
                  <td className="px-6 py-5 font-bold text-[#292524]">
                    ৳{order.itemPrice}
                  </td>
                  <td className="px-6 py-5 text-gray-600">
                    {formatDate(order.deliveryDate)}
                  </td>
                  <td className="px-6 py-5">
                    <StatusBadge status={order.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
