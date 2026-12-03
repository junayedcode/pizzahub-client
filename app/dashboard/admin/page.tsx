
"use client";

import Link from "next/link";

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

export default function AdminDashboard() {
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
          {[
            ["▦", "Overview", "/dashboard/admin"],
            ["👥", "Manage Users", "/dashboard/admin/users"],
            ["🍕", "Manage Menu", "/dashboard/admin/menu"],
            ["📦", "Manage Orders", "/dashboard/admin/orders"],
            ["💳", "Transactions", "/dashboard/admin/transactions"],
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
            <p className="text-sm text-gray-500">Admin Dashboard</p>
            <h1 className="mt-1 text-3xl font-extrabold text-[#292524]">
              Overview
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Manage and monitor your PizzaHub platform.
            </p>
          </div>

          <div className="rounded-xl bg-red-50 px-4 py-3 text-sm font-bold text-red-600">
            👑 Administrator
          </div>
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

        {/* Quick Actions */}
        <section className="mt-9">
          <h2 className="mb-5 text-xl font-extrabold text-[#292524]">
            Quick Management
          </h2>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: "👥", title: "Manage Users", desc: "View and manage customer and vendor accounts.", href: "/dashboard/admin/users" },
              { icon: "🍕", title: "Manage Menu", desc: "Review and approve submitted menu items.", href: "/dashboard/admin/menu" },
              { icon: "💳", title: "Transactions", desc: "Monitor vendor subscription payments.", href: "/dashboard/admin/transactions" },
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

            <Link
              href="/dashboard/admin/users"
              className="text-sm font-bold text-red-600 hover:underline"
            >
              View All →
            </Link>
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

        <p className="mt-8 text-center text-sm text-gray-400">
          © 2026 PizzaHub. All rights reserved.
        </p>
      </section>
    </main>
  );
}

