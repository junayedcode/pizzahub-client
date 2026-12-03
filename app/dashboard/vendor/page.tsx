
"use client";

import Link from "next/link";

const stats = [
  { title: "Total Menu Items", value: "12", icon: "🍕", color: "bg-orange-50" },
  { title: "Total Orders", value: "48", icon: "📦", color: "bg-blue-50" },
  { title: "Pending Orders", value: "08", icon: "⏳", color: "bg-yellow-50" },
  { title: "Total Revenue", value: "৳24,500", icon: "💰", color: "bg-green-50" },
];

const orders = [
  { id: "#PH-2001", customer: "Rahim Ahmed", item: "Pepperoni Pizza", amount: "৳450", status: "Pending" },
  { id: "#PH-2002", customer: "Karim Hasan", item: "BBQ Chicken", amount: "৳550", status: "Accepted" },
  { id: "#PH-2003", customer: "Nusrat Jahan", item: "Margherita Pizza", amount: "৳380", status: "Delivered" },
];

export default function VendorDashboard() {
  return (
    <main className="min-h-screen bg-[#fffaf3] md:flex">
      {/* Sidebar */}
      <aside className="w-full shrink-0 bg-[#292524] p-6 text-white md:min-h-screen md:w-64">
        <Link href="/" className="text-2xl font-extrabold">
          🍕 PizzaHub
        </Link>

        <div className="my-9 rounded-2xl bg-white/10 p-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-xl">
            🍕
          </div>
          <h3 className="mt-3 font-bold">Pizza Restaurant</h3>
          <p className="text-xs text-gray-400">Vendor Account</p>
        </div>

        <p className="mb-4 text-xs font-bold uppercase tracking-widest text-gray-500">
          Vendor Panel
        </p>

        <nav className="space-y-2">
          {[
            ["▦", "Overview", "/dashboard/vendor"],
            ["🍕", "My Menu", "/dashboard/vendor/menu"],
            ["📦", "Orders", "/dashboard/vendor/orders"],
            ["🏪", "Restaurant", "/dashboard/vendor/restaurant"],
            ["💎", "Subscription", "/dashboard/vendor/subscription"],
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
            <p className="text-sm text-gray-500">Vendor Dashboard</p>
            <h1 className="mt-1 text-3xl font-extrabold text-[#292524]">
              Overview
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Manage your restaurant and track your business.
            </p>
          </div>

          <Link
            href="/dashboard/vendor/menu"
            className="rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-red-700"
          >
            + Add Menu Item
          </Link>
        </div>

        {/* Statistics */}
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

        {/* Subscription */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-[#292524] p-7 text-white">
          <div>
            <p className="text-sm font-semibold text-orange-300">
              CURRENT PLAN
            </p>
            <h2 className="mt-2 text-2xl font-extrabold">Free Plan</h2>
            <p className="mt-2 text-sm text-gray-300">
              Upgrade to Premium for unlimited active menu items.
            </p>
          </div>

          <Link
            href="/dashboard/vendor/subscription"
            className="rounded-xl bg-red-600 px-5 py-3 text-sm font-bold transition hover:bg-red-700"
          >
            Upgrade Plan →
          </Link>
        </div>

        {/* Quick Actions */}
        <div className="mt-9">
          <h2 className="mb-5 text-xl font-extrabold text-[#292524]">
            Quick Actions
          </h2>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: "🍕", title: "Manage Menu", desc: "Add, edit and manage pizzas.", href: "/dashboard/vendor/menu" },
              { icon: "📦", title: "Manage Orders", desc: "Review incoming customer orders.", href: "/dashboard/vendor/orders" },
              { icon: "🏪", title: "Restaurant Profile", desc: "Update your restaurant details.", href: "/dashboard/vendor/restaurant" },
            ].map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="rounded-2xl border border-orange-100 bg-white p-6 transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="text-3xl">{item.icon}</div>
                <h3 className="mt-4 font-bold text-[#292524]">{item.title}</h3>
                <p className="mt-2 text-sm text-gray-500">{item.desc}</p>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Orders */}
        <div className="mt-9 overflow-hidden rounded-2xl border border-orange-100 bg-white">
          <div className="flex items-center justify-between border-b border-gray-100 p-6">
            <div>
              <h2 className="text-xl font-extrabold text-[#292524]">
                Recent Orders
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Latest customer orders
              </p>
            </div>
            <Link
              href="/dashboard/vendor/orders"
              className="text-sm font-bold text-red-600 hover:underline"
            >
              View All →
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left">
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
                    <td className="px-6 py-5 font-bold text-[#292524]">{order.id}</td>
                    <td className="px-6 py-5 text-gray-600">{order.customer}</td>
                    <td className="px-6 py-5 text-gray-600">{order.item}</td>
                    <td className="px-6 py-5 font-semibold text-[#292524]">{order.amount}</td>
                    <td className="px-6 py-5">
                      <span className={`rounded-full px-3 py-1 text-xs font-bold ${
                        order.status === "Delivered"
                          ? "bg-green-100 text-green-700"
                          : order.status === "Pending"
                          ? "bg-yellow-100 text-yellow-700"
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
        </div>

        <p className="mt-8 text-center text-sm text-gray-400">
          © 2026 PizzaHub. All rights reserved.
        </p>
      </section>
    </main>
  );
}
