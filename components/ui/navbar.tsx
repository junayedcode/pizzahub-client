
"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const user = session?.user;

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Browse Menu", href: "/menu" },
    { name: "About", href: "/about" },
    {
      name: "Dashboard",
      href:
        user?.role === "admin"
          ? "/dashboard/admin"
          : user?.role === "vendor"
            ? "/dashboard/vendor"
            : "/dashboard/customer",
    },
  ];

  const handleLogout = async () => {
    try {
      setLoggingOut(true);

      await authClient.signOut();

      setIsOpen(false);
      router.push("/login");
      router.refresh();
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setLoggingOut(false);
    }
  };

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
            <>
              <span className="font-semibold text-gray-800">
                Hi, {user.name}
              </span>

              <button
                onClick={handleLogout}
                disabled={loggingOut}
                className="rounded-full bg-red-600 px-6 py-3 text-sm font-bold text-white shadow-md shadow-red-200 transition hover:bg-red-700 disabled:opacity-60"
              >
                {loggingOut ? "Logging out..." : "Logout"}
              </button>
            </>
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
                onClick={() => setIsOpen(false)}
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
                  <p className="text-center font-bold text-gray-800">
                    Welcome, {user.name}
                  </p>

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
                    onClick={() => setIsOpen(false)}
                    className="rounded-full border border-red-600 py-3 text-center font-bold text-red-600"
                  >
                    Sign In
                  </Link>

                  <Link
                    href="/register"
                    onClick={() => setIsOpen(false)}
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
