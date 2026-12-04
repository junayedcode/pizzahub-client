"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { apiFetch, formatDate } from "@/lib/api";
import type { Order } from "@/lib/types";
import StatusBadge from "@/components/ui/status-badge";

export default function CustomerDashboardClient() {
  const { data: session } = authClient.useSession();
  const user = session?.user;

  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadOrders = useCallback(async () => {
    try {
      // Wait one tick before updating state when called from an effect.
      await Promise.resolve();
      setLoading(true);
      setError("");

      const response = await apiFetch("/orders/customer");
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Could not load your orders");
      }

      setOrders(Array.isArray(result.data) ? result.data : []);
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Could not load your orders"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadOrders();
    }, 0);

    return () => clearTimeout(timer);
  }, [loadOrders]);

  const pendingOrders = orders.filter((order) => order.status === "pending");
  const acceptedOrders = orders.filter((order) => order.status === "accepted");

  const totalSpent = orders
    .filter((order) => order.status !== "cancelled" && order.status !== "rejected")
    .reduce((total, order) => total + Number(order.itemPrice || 0), 0);

  const stats = [
    {
      title: "Total Orders",
      value: orders.length,
      icon: "📦",
      color: "bg-blue-50",
    },
    {
      title: "Pending Orders",
      value: pendingOrders.length,
      icon: "⏳",
      color: "bg-yellow-50",
    },
    {
      title: "Accepted Orders",
      value: acceptedOrders.length,
      icon: "✅",
      color: "bg-green-50",
    },
    {
      title: "Total Spent",
      value: `৳${totalSpent}`,
      icon: "💰",
      color: "bg-orange-50",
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
            👤
          </div>
          <h3 className="mt-3 truncate font-bold">
            {user?.name || "Customer Account"}
          </h3>
          <p className="text-xs text-gray-400">Welcome to PizzaHub</p>
        </div>

        <p className="mb-4 text-xs font-bold uppercase tracking-widest text-gray-500">
          Customer Panel
        </p>

        <nav className="space-y-2">
          {[
            ["▦", "Overview", "/dashboard/customer"],
            ["🍕", "Browse Menu", "/menu"],
            ["📦", "My Orders", "/dashboard/orders"],
            ["👤", "My Profile", "/dashboard/profile"],
          ].map(([icon, label, href], index) => (
            <Link
              key={label}
              href={href}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                index === 0
                  ? "bg-red-600 text-white"
                  : "text-gray-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              <span>{icon}</span>
              {label}
            </Link>
          ))}
        </nav>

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
            <p className="text-sm text-gray-500">Customer Dashboard</p>
            <h1 className="mt-1 text-3xl font-extrabold text-[#292524]">
              Overview
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Track your orders and enjoy delicious pizzas.
            </p>
          </div>

          <Link
            href="/menu"
            className="rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-red-700"
          >
            + Order Pizza
          </Link>
        </div>

        {loading && (
          <p className="rounded-2xl bg-white p-8 text-center text-gray-500">
            Loading your dashboard...
          </p>
        )}

        {!loading && error && (
          <div className="rounded-2xl bg-white p-8 text-center">
            <p className="text-red-600">{error}</p>
            <button
              type="button"
              onClick={loadOrders}
              className="mt-4 rounded-xl bg-red-600 px-5 py-2 text-sm font-bold text-white"
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && (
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

                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl text-2xl ${stat.color}`}
                    >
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
                  {
                    icon: "🍕",
                    title: "Browse Menu",
                    desc: "Explore delicious pizzas and find your favorite.",
                    href: "/menu",
                  },
                  {
                    icon: "📦",
                    title: "My Orders",
                    desc: "Track and manage your pizza orders.",
                    href: "/dashboard/orders",
                  },
                  {
                    icon: "👤",
                    title: "My Profile",
                    desc: "View and update your account information.",
                    href: "/dashboard/profile",
                  },
                ].map((item) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    className="rounded-2xl border border-orange-100 bg-white p-6 transition hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="text-3xl">{item.icon}</div>
                    <h3 className="mt-4 font-bold text-[#292524]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-gray-500">{item.desc}</p>
                  </Link>
                ))}
              </div>
            </section>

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

              {orders.length === 0 ? (
                <div className="p-10 text-center">
                  <p className="text-5xl">🍕</p>
                  <h3 className="mt-4 text-lg font-bold text-[#292524]">
                    No orders yet
                  </h3>
                  <p className="mt-2 text-sm text-gray-500">
                    Browse the menu and place your first order.
                  </p>
                  <Link
                    href="/menu"
                    className="mt-5 inline-flex rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white"
                  >
                    Browse Menu
                  </Link>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[700px] text-left">
                    <thead className="bg-[#fffaf3] text-sm text-gray-500">
                      <tr>
                        <th className="px-6 py-4">Pizza</th>
                        <th className="px-6 py-4">Vendor</th>
                        <th className="px-6 py-4">Delivery Date</th>
                        <th className="px-6 py-4">Amount</th>
                        <th className="px-6 py-4">Status</th>
                      </tr>
                    </thead>

                    <tbody>
                      {orders.slice(0, 5).map((order) => (
                        <tr
                          key={order._id}
                          className="border-t border-gray-100 text-sm"
                        >
                          <td className="px-6 py-5 font-bold text-[#292524]">
                            {order.itemName}
                          </td>
                          <td className="px-6 py-5 text-gray-600">
                            {order.vendorName || "PizzaHub Vendor"}
                          </td>
                          <td className="px-6 py-5 text-gray-500">
                            {formatDate(order.deliveryDate)}
                          </td>
                          <td className="px-6 py-5 font-bold text-[#292524]">
                            ৳{order.itemPrice}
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
          </>
        )}

        <p className="mt-8 text-center text-sm text-gray-400">
          © 2026 PizzaHub. All rights reserved.
        </p>
      </section>
    </main>
  );
}
