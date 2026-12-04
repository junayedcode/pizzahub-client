"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { apiFetch, formatDate } from "@/lib/api";
import type { UserProfile } from "@/lib/types";

type ProfileClientProps = {
  user: UserProfile;
};

export default function ProfileClient({ user }: ProfileClientProps) {
  const [profile, setProfile] = useState<UserProfile>(user);
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);
  const [image, setImage] = useState(user.image);
  const [businessName, setBusinessName] = useState(user.businessName);
  const [loading, setLoading] = useState(false);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [error, setError] = useState("");

  // Load the latest profile from the Express API so the page is not
  // dependent only on the session object.
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const response = await apiFetch("/profile");
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Could not load profile");
        }

        const freshProfile = result.data as UserProfile;

        setProfile(freshProfile);
        setName(freshProfile.name);
        setPhone(freshProfile.phone);
        setImage(freshProfile.image);
        setBusinessName(freshProfile.businessName);
      } catch (loadError) {
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Could not load profile"
        );
      } finally {
        setLoadingProfile(false);
      }
    };

    loadProfile();
  }, []);

  const dashboardHref =
    profile.role === "admin"
      ? "/dashboard/admin"
      : profile.role === "vendor"
        ? "/dashboard/vendor"
        : "/dashboard/customer";

  const initials = profile.name
    ? profile.name
        .split(" ")
        .map((word) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "U";

  const handleSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!name.trim()) {
      toast.error("Name cannot be empty.");
      return;
    }

    try {
      setLoading(true);

      const body: {
        name: string;
        phone: string;
        image: string;
        businessName?: string;
      } = {
        name: name.trim(),
        phone: phone.trim(),
        image: image.trim(),
      };

      if (profile.role === "vendor") {
        body.businessName = businessName.trim();
      }

      const response = await apiFetch("/profile", {
        method: "PATCH",
        body: JSON.stringify(body),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Profile update failed");
      }

      setProfile(result.data);
      setName(result.data.name);
      setPhone(result.data.phone);
      setImage(result.data.image);
      setBusinessName(result.data.businessName);

      toast.success("Profile updated successfully!");
    } catch (saveError) {
      const message =
        saveError instanceof Error ? saveError.message : "Profile update failed";

      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#fffaf5] px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <Link
            href={dashboardHref}
            className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-red-600"
          >
            ← Back to Dashboard
          </Link>

          <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>

          <p className="mt-2 text-gray-500">
            View and update your personal account information.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="h-36 bg-gradient-to-r from-red-600 to-orange-400 sm:h-44" />

          <div className="px-6 pb-8 sm:px-10">
            <div className="-mt-14 mb-6 flex flex-col gap-4 sm:-mt-16 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex items-end gap-4">
                {profile.image ? (
                  <img
                    src={profile.image}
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
                    {profile.name || "User"}
                  </h2>
                  <p className="text-sm capitalize text-gray-500">
                    {profile.role} Account
                  </p>
                </div>
              </div>

              <span
                className={`w-fit rounded-full px-4 py-2 text-sm font-medium ${
                  profile.isBlocked
                    ? "bg-red-50 text-red-700"
                    : "bg-green-50 text-green-700"
                }`}
              >
                {profile.isBlocked ? "Account Blocked" : "✓ Account Active"}
              </span>
            </div>

            {loadingProfile && (
              <p className="mb-4 rounded-xl bg-orange-50 p-3 text-sm text-gray-600">
                Loading latest profile information...
              </p>
            )}

            {error && (
              <p className="mb-4 rounded-xl bg-red-50 p-3 text-sm text-red-600">
                {error}
              </p>
            )}

            <form onSubmit={handleSave} className="border-t border-gray-100 pt-8">
              <div className="mb-6">
                <h3 className="text-lg font-bold text-gray-900">
                  Personal Information
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Update the details you want to change.
                </p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-800 outline-none focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={profile.email}
                    readOnly
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-800 outline-none"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    placeholder="Example: +880 1700000000"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-800 outline-none focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Account Type
                  </label>
                  <input
                    type="text"
                    value={profile.role}
                    readOnly
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 capitalize text-gray-800 outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Profile Image URL
                  </label>
                  <input
                    type="url"
                    value={image}
                    onChange={(event) => setImage(event.target.value)}
                    placeholder="https://example.com/my-photo.jpg"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-800 outline-none focus:border-red-500"
                  />
                  <p className="mt-2 text-xs text-gray-400">
                    Paste a public image URL. Leave it empty to use your initials.
                  </p>
                </div>

                {profile.role === "vendor" && (
                  <div className="sm:col-span-2">
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Business Name
                    </label>
                    <input
                      type="text"
                      value={businessName}
                      onChange={(event) => setBusinessName(event.target.value)}
                      placeholder="Example: PizzaHub Dhanmondi"
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-800 outline-none focus:border-red-500"
                    />
                  </div>
                )}
              </div>

              {profile.role === "vendor" && (
                <div className="mt-8 rounded-xl bg-orange-50 p-5">
                  <h3 className="font-semibold text-gray-900">
                    Vendor Subscription
                  </h3>
                  <p className="mt-2 text-sm text-gray-600">
                    Current plan:{" "}
                    <span className="font-bold capitalize">
                      {profile.subscriptionPlan || "free"}
                    </span>
                  </p>
                  {profile.subscriptionExpiresAt && (
                    <p className="mt-1 text-sm text-gray-600">
                      Expires: {formatDate(profile.subscriptionExpiresAt)}
                    </p>
                  )}
                  <Link
                    href="/dashboard/vendor"
                    className="mt-3 inline-flex text-sm font-bold text-red-600 hover:underline"
                  >
                    View subscription plans →
                  </Link>
                </div>
              )}

              <div className="mt-8 rounded-xl bg-orange-50 p-5">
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

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-gray-100 pt-6">
                <p className="text-sm text-gray-500">
                  Member since {formatDate(profile.createdAt || undefined)}
                </p>

                <button
                  type="submit"
                  disabled={loading}
                  className="rounded-xl bg-red-600 px-6 py-3 text-sm font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
