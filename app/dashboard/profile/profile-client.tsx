
"use client";

import Link from "next/link";

type ProfileClientProps = {
  user: {
    name: string;
    email: string;
    image: string;
    phone: string;
    role: string;
  };
};

export default function ProfileClient({ user }: ProfileClientProps) {
  const initials = user.name
    ? user.name
        .split(" ")
        .map((word) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "U";

  return (
    <main className="min-h-screen bg-[#fffaf5] px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/dashboard/customer"
            className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-red-600"
          >
            ← Back to Dashboard
          </Link>

          <h1 className="text-3xl font-bold text-gray-900">
            My Profile
          </h1>

          <p className="mt-2 text-gray-500">
            View your personal account information.
          </p>
        </div>

        {/* Profile Card */}
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          {/* Cover */}
          <div className="h-36 bg-gradient-to-r from-red-600 to-orange-400 sm:h-44" />

          <div className="px-6 pb-8 sm:px-10">
            {/* Avatar */}
            <div className="-mt-14 mb-6 flex flex-col gap-4 sm:-mt-16 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex items-end gap-4">
                {user.image ? (
                  <img
                    src={user.image}
                    alt="Profile"
                    className="h-28 w-28 rounded-full border-4 border-white bg-white object-cover shadow-md"
                  />
                ) : (
                  <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-white bg-red-100 text-3xl font-bold text-red-600 shadow-md">
                    {initials}
                  </div>
                )}

                <div className="pb-2">
                  <h2 className="text-xl font-bold text-gray-900">
                    {user.name || "User"}
                  </h2>
                  <p className="text-sm capitalize text-gray-500">
                    {user.role} Account
                  </p>
                </div>
              </div>

              <span className="w-fit rounded-full bg-green-50 px-4 py-2 text-sm font-medium text-green-700">
                ● Account Active
              </span>
            </div>

            {/* Personal Information */}
            <div className="border-t border-gray-100 pt-8">
              <div className="mb-6">
                <h3 className="text-lg font-bold text-gray-900">
                  Personal Information
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Your account details.
                </p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                {/* Name */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={user.name}
                    readOnly
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-800 outline-none"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={user.email}
                    readOnly
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-800 outline-none"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    value={user.phone || "Not added yet"}
                    readOnly
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-800 outline-none"
                  />
                </div>

                {/* Role */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Account Type
                  </label>
                  <input
                    type="text"
                    value={user.role}
                    readOnly
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 capitalize text-gray-800 outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Account Information */}
            <div className="mt-10 rounded-xl bg-orange-50 p-5">
              <div className="flex items-start gap-3">
                <span className="text-2xl">🔒</span>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    Account Security
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-gray-600">
                    Keep your account information safe. Never share your
                    password with anyone.
                  </p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-gray-100 pt-6">
              <p className="text-sm text-gray-500">
                Profile information from your PizzaHub account.
              </p>

              <button
                type="button"
                disabled
                className="cursor-not-allowed rounded-xl bg-gray-300 px-6 py-3 text-sm font-semibold text-white"
                title="Profile editing will be added later"
              >
                Edit Profile (Coming Soon)
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
