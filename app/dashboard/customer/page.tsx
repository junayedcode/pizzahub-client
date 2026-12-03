
"use client";

import Link from "next/link";
import { useState } from "react";

const menuItems = [
  { label: "Overview", icon: "▦", href: "/dashboard/customer" },
  { label: "Browse Menu", icon: "🍕", href: "/menu" },
  { label: "My Orders", icon: "📦", href: "/dashboard/orders" },
  { label: "My Profile", icon: "👤", href: "/dashboard/profile" },
];

const recentOrders = [
  {
    id: "#PH-1001",
    pizza: "Classic Pepperoni",
    date: "Dec 02, 2026",
    amount: "৳450",
    status: "Delivered",
  },
  {
    id: "#PH-1002",
    pizza: "BBQ Chicken Pizza",
    date: "Dec 01, 2026",
    amount: "৳550",
    status: "On the way",
  },
  {
    id: "#PH-1003",
    pizza: "Margherita Pizza",
    date: "Nov 29, 2026",
    amount: "৳380",
    status: "Pending",
  },
];

export default function CustomerDashboard() {
  const [activeMenu, setActiveMenu] = useState("Overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#fffaf3] md:flex">

      {/* Mobile Header */}
      <div className="flex items-center justify-between bg-[#292524] p-5 text-white md:hidden">
        <Link href="/" className="text-2xl font-extrabold">
          🍕 PizzaHub
        </Link>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="text-2xl"
          aria-label="Toggle sidebar"
        >
          ☰
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "block" : "hidden"
        } w-full shrink-0 bg-[#292524] p-6 text-white md:block md:min-h-screen md:w-64`}
      >
        <Link href="/" className="hidden text-2xl font-extrabold md:block">
          🍕 PizzaHub
        </Link>

        <div className="my-9 rounded-2xl bg-white/10 p-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-xl font-bold">
            J
          </div>
          <h3 className="mt-3 font-bold">Welcome, Customer</h3>
          <p className="text-xs text-gray-400">Customer Account</p>
        </div>

        <p className="mb-4 text-xs font-bold uppercase tracking-widest text-gray-500">
          Menu
        </p>

        <nav className="space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => {
                setActiveMenu(item.label);
                setSidebarOpen(false);
              }}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                activeMenu === item.label
                  ? "bg-red-600 text-white"
                  : "text-gray-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              <span>{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/"
          className="mt-12 block rounded-xl px-4 py-3 text-sm font-semibold text-gray-300 transition hover:bg-white/10 hover:text-white"
        >
          ← Back to Home
        </Link>
      </aside>

      {/* Main Content */}
      <main className="min-w-0 flex-1 p-5 md:p-8 lg:p-10">

        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-gray-500">
              Customer Dashboard
            </p>
            <h1 className="mt-1 text-3xl font-extrabold text-[#292524]">
              Overview
            </h1>
          </div>

          <Link
            href="/menu"
            className="rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-red-700"
          >
            + Order Pizza
          </Link>
        </div>

        {/* Statistics */}
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { title: "Total Orders", value: "12", icon: "📦", color: "bg-blue-50" },
            { title: "Completed", value: "08", icon: "✅", color: "bg-green-50" },
            { title: "Pending Orders", value: "02", icon: "⏳", color: "bg-orange-50" },
            { title: "Total Spent", value: "৳5,450", icon: "💰", color: "bg-red-50" },
          ].map((stat) => (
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
            Quick Actions
          </h2>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <Link
              href="/menu"
              className="rounded-2xl bg-red-600 p-6 text-white transition hover:bg-red-700"
            >
              <div className="text-3xl">🍕</div>
              <h3 className="mt-4 text-lg font-bold">Order New Pizza</h3>
              <p className="mt-1 text-sm text-red-100">
                Explore our delicious pizza menu.
              </p>
            </Link>

            <Link
              href="/dashboard/orders"
              className="rounded-2xl border border-orange-100 bg-white p-6 transition hover:shadow-md"
            >
              <div className="text-3xl">📦</div>
              <h3 className="mt-4 text-lg font-bold text-[#292524]">
                Track My Orders
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Check your latest order status.
              </p>
            </Link>

            <Link
              href="/dashboard/profile"
              className="rounded-2xl border border-orange-100 bg-white p-6 transition hover:shadow-md"
            >
              <div className="text-3xl">👤</div>
              <h3 className="mt-4 text-lg font-bold text-[#292524]">
                Edit Profile
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Update your personal information.
              </p>
            </Link>
          </div>
        </section>

        {/* Recent Orders */}
        <section className="mt-9 overflow-hidden rounded-2xl border border-orange-100 bg-white">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 p-6">
            <div>
              <h2 className="text-xl font-extrabold text-[#292524]">
                Recent Orders
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Your latest pizza orders
              </p>
            </div>

            <Link
              href="/dashboard/orders"
              className="text-sm font-bold text-red-600 hover:underline"
            >
              View All →
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left">
              <thead className="bg-[#fffaf3] text-sm text-gray-500">
                <tr>
                  <th className="px-6 py-4 font-semibold">Order ID</th>
                  <th className="px-6 py-4 font-semibold">Pizza</th>
                  <th className="px-6 py-4 font-semibold">Date</th>
                  <th className="px-6 py-4 font-semibold">Amount</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                </tr>
              </thead>

              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id} className="border-t border-gray-100 text-sm">
                    <td className="px-6 py-5 font-bold text-[#292524]">
                      {order.id}
                    </td>
                    <td className="px-6 py-5 text-gray-600">
                      {order.pizza}
                    </td>
                    <td className="px-6 py-5 text-gray-500">
                      {order.date}
                    </td>
                    <td className="px-6 py-5 font-semibold text-[#292524]">
                      {order.amount}
                    </td>
                    <td className="px-6 py-5">
                      <span className={`rounded-full px-3 py-1 text-xs font-bold ${
                        order.status === "Delivered"
                          ? "bg-green-100 text-green-700"
                          : order.status === "Pending"
                          ? "bg-orange-100 text-orange-700"
                          : "bg-blue-100 text-blue-700"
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

        <p className="mt-8 text-center text-sm text-gray-400">
          © 2026 PizzaHub. All rights reserved.
        </p>
      </main>
    </div>
  );
}
