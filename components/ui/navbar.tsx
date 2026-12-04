
"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const user = session?.user;

  const dashboardHref =
    user?.role === "admin"
      ? "/dashboard/admin"
      : user?.role === "vendor"
        ? "/dashboard/vendor"
        : "/dashboard/customer";

  const roleLink =
    user?.role === "customer"
      ? { name: "My Orders", href: "/dashboard/orders" }
      : user?.role === "vendor"
        ? { name: "My Menu", href: "/dashboard/vendor" }
        : user?.role === "admin"
          ? { name: "Admin Panel", href: "/dashboard/admin" }
          : null;

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Browse Menu", href: "/menu" },
    { name: "About", href: "/about" },
    ...(roleLink ? [roleLink] : []),
  ];

  const handleLogout = async () => {
    try {
      setLoggingOut(true);

      await authClient.signOut();

      setProfileOpen(false);
      setIsOpen(false);

      router.push("/login");
      router.refresh();
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setLoggingOut(false);
    }
  };

  const closeMenus = () => {
    setProfileOpen(false);
    setIsOpen(false);
  };

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((word) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "U";

  const profileDropdown = (
    <div className="relative">
      <button
        onClick={() => setProfileOpen(!profileOpen)}
        className="flex items-center gap-2 rounded-full border border-orange-200 bg-white px-2 py-1.5 transition hover:bg-orange-50"
        aria-expanded={profileOpen}
      >
        {user?.image ? (
          <img
            src={user.image}
            alt="Profile"
            className="h-9 w-9 rounded-full object-cover"
          />
        ) : (
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-red-100 font-bold text-red-600">
            {initials}
          </span>
        )}

        <span className="max-w-28 truncate text-sm font-bold text-gray-800">
          {user?.name || "My Account"}
        </span>

        <span
          className={`text-xs text-gray-500 transition-transform ${
            profileOpen ? "rotate-180" : ""
          }`}
        >
          ▼
        </span>
      </button>

      {profileOpen && (
        <div className="absolute right-0 top-14 z-50 w-60 overflow-hidden rounded-xl border border-orange-100 bg-white py-2 shadow-xl">
          <div className="border-b border-gray-100 px-4 py-3">
            <p className="truncate font-bold text-gray-900">
              {user?.name}
            </p>
            <p className="truncate text-xs text-gray-500">
              {user?.email}
            </p>
            <span className="mt-2 inline-block rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold capitalize text-red-600">
              {user?.role || "customer"}
            </span>
          </div>

          <Link
            href="/dashboard/profile"
            onClick={closeMenus}
            className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-orange-50 hover:text-red-600"
          >
            👤 My Profile
          </Link>

          <Link
            href={dashboardHref}
            onClick={closeMenus}
            className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-orange-50 hover:text-red-600"
          >
            📊 My Dashboard
          </Link>

          <div className="my-1 border-t border-gray-100" />

          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-60"
          >
            🚪 {loggingOut ? "Logging out..." : "Logout"}
          </button>
        </div>
      )}
    </div>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-orange-100 bg-[#fffaf3]/95 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-600 text-2xl">
            🍕
          </span>

          <span className="text-2xl font-extrabold tracking-tight text-gray-900">
            Pizza<span className="text-red-600">Hub</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-semibold text-gray-700 transition hover:text-red-600"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Buttons */}
        <div className="hidden items-center gap-3 md:flex">
          {isPending ? (
            <span className="text-sm text-gray-500">Loading...</span>
          ) : user ? (
            profileDropdown
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-full px-5 py-2.5 text-sm font-bold text-gray-800 transition hover:bg-orange-100"
              >
                Login
              </Link>

              <Link
                href="/register"
                className="rounded-full bg-red-600 px-6 py-3 text-sm font-bold text-white shadow-md shadow-red-200 transition hover:bg-red-700"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-orange-200 text-2xl text-gray-800 md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
        >
          {isOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="border-t border-orange-100 bg-[#fffaf3] px-5 py-5 md:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={closeMenus}
                className="font-semibold text-gray-700 transition hover:text-red-600"
              >
                {link.name}
              </Link>
            ))}

            <div className="flex flex-col gap-3 border-t border-orange-100 pt-4">
              {isPending ? (
                <p className="text-center text-sm text-gray-500">
                  Loading...
                </p>
              ) : user ? (
                <>
                  <div className="flex items-center gap-3">
                    {user.image ? (
                      <img
                        src={user.image}
                        alt="Profile"
                        className="h-11 w-11 rounded-full object-cover"
                      />
                    ) : (
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-red-100 font-bold text-red-600">
                        {initials}
                      </span>
                    )}

                    <div className="min-w-0">
                      <p className="truncate font-bold text-gray-900">
                        {user.name}
                      </p>
                      <p className="text-xs capitalize text-gray-500">
                        {user.role || "customer"}
                      </p>
                    </div>
                  </div>

                  <Link
                    href="/dashboard/profile"
                    onClick={closeMenus}
                    className="rounded-lg px-3 py-3 font-semibold text-gray-700 hover:bg-orange-100"
                  >
                    👤 My Profile
                  </Link>

                  <Link
                    href={dashboardHref}
                    onClick={closeMenus}
                    className="rounded-lg px-3 py-3 font-semibold text-gray-700 hover:bg-orange-100"
                  >
                    📊 My Dashboard
                  </Link>

                  <button
                    onClick={handleLogout}
                    disabled={loggingOut}
                    className="rounded-full bg-red-600 py-3 text-center font-bold text-white disabled:opacity-60"
                  >
                    {loggingOut ? "Logging out..." : "Logout"}
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={closeMenus}
                    className="rounded-full border border-red-600 py-3 text-center font-bold text-red-600"
                  >
                    Sign In
                  </Link>

                  <Link
                    href="/register"
                    onClick={closeMenus}
                    className="rounded-full bg-red-600 py-3 text-center font-bold text-white"
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
