
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import AddMenuForm from "./addmenuform";

type Tab = "overview" | "menu" | "add" | "orders" | "subscription";

type MenuItem = {
  id: string;
  name: string;
  category: string;
  price: number;
  status: string;
};

type MenuApiItem = {
  _id: string;
  itemName: string;
  category: string;
  price: number | string;
  status?: string;
};

type AddMenuData = {
  itemName: string;
  category: string;
  description: string;
  price: number;
  location: string;
  image: string;
};

const API_URL = "http://localhost:5000";

const stats = [
  { title: "Total Menu Items", value: "12", icon: "🍕", color: "bg-orange-50" },
  { title: "Pending Orders", value: "08", icon: "📦", color: "bg-yellow-50" },
  { title: "Completed Orders", value: "45", icon: "✅", color: "bg-green-50" },
  { title: "Total Earnings", value: "৳45,800", icon: "💰", color: "bg-blue-50" },
];

const orders = [
  { id: "#PH-1001", customer: "Rahim Ahmed", item: "Classic Pepperoni", amount: "৳450", status: "Pending" },
  { id: "#PH-1002", customer: "Karim Hasan", item: "BBQ Chicken Pizza", amount: "৳550", status: "Processing" },
  { id: "#PH-1003", customer: "Nusrat Jahan", item: "Margherita Pizza", amount: "৳380", status: "Completed" },
  { id: "#PH-1004", customer: "Sabbir Hossain", item: "Four Cheese Pizza", amount: "৳600", status: "Pending" },
];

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
  const [menuLoading, setMenuLoading] = useState(true);
  const [menuError, setMenuError] = useState("");

  const pageTitle: Record<Tab, string> = {
    overview: "Overview",
    menu: "My Menu Items",
    add: "Add Menu Item",
    orders: "Customer Orders",
    subscription: "Subscription",
  };

  // Get Menu Items from MongoDB
  const loadMenuItems = useCallback(async () => {
    try {
      const response = await fetch(`${API_URL}/menu`);

      const result = await response.json();

      console.log("GET MENU RESPONSE:", result);

      if (!response.ok) {
        throw new Error(result.message || "Failed to load menu items.");
      }

      const menuData = Array.isArray(result.data)
        ? (result.data as MenuApiItem[])
        : [];

      const formattedMenu: MenuItem[] = menuData.map((item) => ({
        id: String(item._id),
        name: item.itemName,
        category: item.category,
        price: Number(item.price),
        status: item.status || "Pending",
      }));

      setMenuItems(formattedMenu);
      setMenuError("");
    } catch (error) {
      console.error("Fetch Menu Error:", error);

      setMenuError(
        error instanceof Error
          ? error.message
          : "Failed to load menu items. Please try again."
      );
    } finally {
      setMenuLoading(false);
    }
  }, []);

  // Refresh Menu Items
  const refreshMenuItems = useCallback(async () => {
    setMenuLoading(true);
    await loadMenuItems();
  }, [loadMenuItems]);

  // Load Menu when Dashboard opens
  useEffect(() => {
    loadMenuItems();
  }, [loadMenuItems]);

  // Add Menu Item to MongoDB
  const handleAddItem = async (data: AddMenuData) => {
    console.log("HANDLE ADD ITEM CALLED:", data);

    try {
      const response = await fetch(`${API_URL}/menu`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      console.log("POST STATUS:", response.status);
      console.log("POST RESPONSE:", result);

      if (!response.ok) {
        throw new Error(result.message || "Menu added failed!");
      }

      console.log("Menu Saved Successfully!");

      await refreshMenuItems();

      alert("Menu added successfully!");

      setActiveTab("menu");
    } catch (error) {
      console.error("Add Menu Error:", error);

      alert(
        error instanceof Error
          ? error.message
          : "Something went wrong!"
      );

      throw error;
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
            🏪
          </div>
          <h3 className="mt-3 font-bold">Vendor Account</h3>
          <p className="text-xs text-gray-400">Restaurant Owner</p>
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
                setActiveTab(item.tab);

                if (item.tab === "menu") {
                  refreshMenuItems();
                }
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
          href="/"
          className="mt-12 block rounded-xl px-4 py-3 text-sm text-gray-300 hover:bg-white/10"
        >
          ← Back to Home
        </Link>
      </aside>

      {/* Main Content */}
      <section className="min-w-0 flex-1 p-5 md:p-8 lg:p-10">

        {/* Header */}
        <div className="mb-8">
          <p className="text-sm text-gray-500">Vendor Dashboard</p>
          <h1 className="mt-1 text-3xl font-extrabold text-[#292524]">
            {pageTitle[activeTab]}
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Manage your restaurant, menu and customer orders.
          </p>
        </div>

        {/* Overview */}
        {activeTab === "overview" && (
          <>
            <section className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-orange-200 bg-white p-6">
              <div>
                <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-700">
                  FREE PLAN
                </span>
                <h2 className="mt-3 text-xl font-extrabold text-[#292524]">
                  You are using the Free Plan
                </h2>
                <p className="mt-2 text-sm text-gray-500">
                  You can add up to 3 active menu items with your current plan.
                </p>
              </div>

              <button
                onClick={() => setActiveTab("subscription")}
                className="rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white hover:bg-red-700"
              >
                Upgrade to Premium →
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
                        {stat.title === "Total Menu Items"
                          ? menuItems.length
                          : stat.value}
                      </h2>
                    </div>
                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl text-2xl ${stat.color}`}>
                      {stat.icon}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <section className="mt-9">
              <h2 className="mb-5 text-xl font-extrabold text-[#292524]">
                Quick Actions
              </h2>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  { icon: "🍕", title: "My Menu Items", desc: "View and manage your pizza menu.", tab: "menu" as Tab },
                  { icon: "➕", title: "Add Menu Item", desc: "Add a new pizza to your restaurant.", tab: "add" as Tab },
                  { icon: "📦", title: "Customer Orders", desc: "View and update customer orders.", tab: "orders" as Tab },
                ].map((item) => (
                  <button
                    key={item.title}
                    onClick={() => {
                      setActiveTab(item.tab);

                      if (item.tab === "menu") {
                        refreshMenuItems();
                      }
                    }}
                    className="rounded-2xl border border-orange-100 bg-white p-6 text-left transition hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="text-3xl">{item.icon}</div>
                    <h3 className="mt-4 font-bold text-[#292524]">{item.title}</h3>
                    <p className="mt-2 text-sm text-gray-500">{item.desc}</p>
                  </button>
                ))}
              </div>
            </section>

            <RecentOrders onViewAll={() => setActiveTab("orders")} />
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
                onClick={() => setActiveTab("add")}
                className="rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white hover:bg-red-700"
              >
                + Add New Item
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left">
                <thead className="bg-[#fffaf3] text-sm text-gray-500">
                  <tr>
                    <th className="px-6 py-4">Item Name</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">Price</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {menuLoading ? (
                    <tr>
                      <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                        Loading menu...
                      </td>
                    </tr>
                  ) : menuError ? (
                    <tr>
                      <td colSpan={4} className="px-6 py-8 text-center text-red-600">
                        {menuError}
                      </td>
                    </tr>
                  ) : menuItems.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                        No menu items found. Please add a menu item.
                      </td>
                    </tr>
                  ) : (
                    menuItems.map((item) => (
                      <tr key={item.id} className="border-t border-gray-100 text-sm">
                        <td className="px-6 py-5 font-bold text-[#292524]">
                          {item.name}
                        </td>
                        <td className="px-6 py-5 text-gray-600">
                          {item.category}
                        </td>
                        <td className="px-6 py-5 font-bold text-[#292524]">
                          ৳{item.price}
                        </td>
                        <td className="px-6 py-5">
                          <span className={`rounded-full px-3 py-1 text-xs font-bold ${
                            item.status === "Approved"
                              ? "bg-green-100 text-green-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}>
                            {item.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Add Menu Item */}
        {activeTab === "add" && (
          <AddMenuForm
            onCancel={() => setActiveTab("menu")}
            onSubmit={handleAddItem}
          />
        )}

        {/* Customer Orders */}
        {activeTab === "orders" && <RecentOrders />}

        {/* Subscription */}
        {activeTab === "subscription" && (
          <section>
            <div className="mb-6 rounded-2xl border border-orange-200 bg-white p-6">
              <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-700">
                CURRENT PLAN
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-[#292524]">
                Free Plan
              </h2>
              <p className="mt-2 text-sm text-gray-500">
                You can add up to 3 active menu items.
              </p>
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
                  Current Plan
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
                <button
                  disabled
                  className="w-full cursor-not-allowed rounded-xl bg-red-600 py-3 font-bold text-white opacity-70"
                >
                  Payment Integration Coming Soon
                </button>
              </div>
            </div>
          </section>
        )}

        <p className="mt-8 text-center text-sm text-gray-400">
          © 2026 PizzaHub. All rights reserved.
        </p>
      </section>
    </main>
  );
}

function RecentOrders({ onViewAll }: { onViewAll?: () => void }) {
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

      <div className="overflow-x-auto">
        <table className="w-full min-w-[700px] text-left">
          <thead className="bg-[#fffaf3] text-sm text-gray-500">
            <tr>
              <th className="px-6 py-4">Order ID</th>
              <th className="px-6 py-4">Customer</th>
              <th className="px-6 py-4">Pizza</th>
              <th className="px-6 py-4">Amount</th>
              <th className="px-6 py-4">Status</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-t border-gray-100 text-sm">
                <td className="px-6 py-5 font-bold text-[#292524]">
                  {order.id}
                </td>
                <td className="px-6 py-5 text-gray-600">
                  {order.customer}
                </td>
                <td className="px-6 py-5 text-gray-600">
                  {order.item}
                </td>
                <td className="px-6 py-5 font-bold text-[#292524]">
                  {order.amount}
                </td>
                <td className="px-6 py-5">
                  <span className={`rounded-full px-3 py-1 text-xs font-bold ${
                    order.status === "Completed"
                      ? "bg-green-100 text-green-700"
                      : order.status === "Processing"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-yellow-100 text-yellow-700"
                  }`}>
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
