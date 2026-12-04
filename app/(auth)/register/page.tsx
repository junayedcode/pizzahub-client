
"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

export default function RegisterPage() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [accountType, setAccountType] = useState("customer");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState("");

  // EMAIL REGISTER
  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      toast.error("Password must be at least 6 characters.");
      return;
    }

    if (!/[A-Z]/.test(password) || !/[a-z]/.test(password)) {
      setError(
        "Password must contain at least one uppercase and one lowercase letter."
      );
      toast.error(
        "Password must contain at least one uppercase and one lowercase letter."
      );
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      toast.error("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      console.log("Registration Started:", {
        name,
        email,
        accountType,
      });

      const { data, error } = await authClient.signUp.email({
        name,
        email,
        password,
        role: accountType,
      });

      console.log("Registration Response:", data);
      console.log("Registration Error:", error);

      if (error) {
        setError(error.message || "Registration failed.");
        toast.error(error.message || "Registration failed.");
        return;
      }

      if (!data?.user) {
        setError("Registration completed, but user information was not returned.");
        toast.error("Registration completed, but user information was not returned.");
        return;
      }

      console.log("========== REGISTERED USER ==========",error);

      console.log({
        id: data.user.id,
        name: data.user.name,
        email: data.user.email,
        role: data.user.role,
        emailVerified: data.user.emailVerified,
        image: data.user.image,
        createdAt: data.user.createdAt,
      });

      console.log("======================================");

      toast.success("Account created successfully!");

      if (accountType === "vendor") {
        router.push("/dashboard/vendor");
      } else {
        router.push("/dashboard/customer");
      }

      router.refresh();

    } catch (err) {
      console.error("Registration Exception:", err);
      setError("Something went wrong. Please try again.");
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // GOOGLE SIGNUP
  const handleGoogleSignup = async () => {
    try {
      setError("");
      setGoogleLoading(true);

      console.log("Google Signup Started");

      const { data, error } = await authClient.signIn.social({
        provider: "google",
        callbackURL: "/dashboard/customer",
      });

      console.log("Google Signup Response:", data);
      console.log("Google Signup Error:", error);

      if (error) {
        setError(error.message || "Google signup failed.");
        setGoogleLoading(false);
      }

    } catch (err) {
      console.error("Google Signup Exception:", err);
      setError("Google signup failed. Please try again.");
      setGoogleLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#fffaf3] p-4 md:p-8">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl overflow-hidden rounded-3xl bg-white shadow-xl lg:grid-cols-2">

        {/* LEFT SIDE */}
        <div className="relative flex flex-col justify-between overflow-hidden bg-[#b91c1c] p-8 text-white md:p-12">

          <Link href="/" className="text-3xl font-extrabold">
            🍕 PizzaHub
          </Link>

          <div className="relative z-10 my-12">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[3px] text-orange-200">
              Join Our Community
            </p>

            <h1 className="max-w-md text-4xl font-extrabold leading-tight md:text-5xl">
              Create Your Account,
              <br />
              Enjoy Every Bite!
            </h1>

            <p className="mt-6 max-w-md leading-7 text-red-100">
              Join PizzaHub today! Discover delicious pizzas, order your
              favorites and enjoy a wonderful food experience.
            </p>

            <div className="mt-10 text-8xl">🍕</div>
          </div>

          <p className="text-sm text-red-200">
            © 2026 PizzaHub. All rights reserved.
          </p>

          <div className="absolute -bottom-24 -right-20 h-80 w-80 rounded-full border-[40px] border-white/10" />
          <div className="absolute -right-10 top-32 h-40 w-40 rounded-full bg-white/5" />
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center justify-center p-6 md:p-12">
          <div className="w-full max-w-md">

            <div className="mb-7">
              <h2 className="text-3xl font-extrabold text-[#292524]">
                Create Account
              </h2>

              <p className="mt-2 text-gray-500">
                Fill in your details to get started.
              </p>
            </div>

            {/* GOOGLE SIGNUP */}
            <button
              type="button"
              onClick={handleGoogleSignup}
              disabled={googleLoading || loading}
              className="flex w-full items-center justify-center gap-3 rounded-xl border border-gray-200 py-3 font-semibold text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span className="text-xl font-bold text-blue-600">G</span>
              {googleLoading ? "Connecting..." : "Continue with Google"}
            </button>

            <div className="my-6 flex items-center gap-4">
              <div className="h-px flex-1 bg-gray-200" />
              <span className="text-xs font-medium text-gray-400">
                OR SIGN UP WITH EMAIL
              </span>
              <div className="h-px flex-1 bg-gray-200" />
            </div>

            {/* EMAIL REGISTER FORM */}
            <form onSubmit={handleRegister} className="space-y-4">

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Account Type
                </label>

                <select
                  value={accountType}
                  onChange={(e) => setAccountType(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100"
                >
                  <option value="customer">Customer</option>
                  <option value="vendor">Vendor</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Password
                </label>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 pr-20 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-red-600"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>

                <p className="mt-2 text-xs text-gray-500">
                  Minimum 6 characters.
                </p>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Confirm Password
                </label>

                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm your password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 pr-20 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-red-600"
                  >
                    {showConfirmPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              <label className="flex items-start gap-2 text-sm text-gray-600">
                <input
                  type="checkbox"
                  required
                  className="mt-1 accent-red-600"
                />

                <span>
                  I agree to the Terms of Service and Privacy Policy.
                </span>
              </label>

              {error && (
                <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading || googleLoading}
                className="w-full rounded-xl bg-red-600 py-3.5 font-bold text-white shadow-lg shadow-red-200 transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Creating Account..." : "Create Account"}
              </button>

            </form>

            <p className="mt-6 text-center text-sm text-gray-500">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-bold text-red-600 hover:underline"
              >
                Sign In
              </Link>
            </p>

            <Link
              href="/"
              className="mt-5 block text-center text-sm font-medium text-gray-500 hover:text-red-600"
            >
              ← Back to Home
            </Link>

          </div>
        </div>
      </div>
    </main>
  );
}
