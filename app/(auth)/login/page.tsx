
"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

export default function LoginPage() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState("");

  // EMAIL LOGIN
  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      console.log("Login Started:", { email });

      const { data, error } = await authClient.signIn.email({
        email,
        password,
      });

      console.log("Login Response:", data);
      console.log("Login Error:", error);

      if (error) {
        setError(error.message || "Invalid email or password.");
        toast.error(error.message || "Invalid email or password.");
        return;
      }

      if (!data?.user) {
        setError("User information not found.");
        return;
      }

      console.log("Logged In User:", {
        id: data.user.id,
        name: data.user.name,
        email: data.user.email,
        role: data.user.role,
        emailVerified: data.user.emailVerified,
      });

      const role = data.user.role;

      toast.success("Signed in successfully!");

      // If the user was sent here from a menu details page, return there.
      const redirectParam = new URLSearchParams(window.location.search).get(
        "redirect"
      );

      if (role === "admin") {
        router.push("/dashboard/admin");
      } else if (role === "vendor") {
        router.push("/dashboard/vendor");
      } else if (redirectParam && redirectParam.startsWith("/")) {
        router.push(redirectParam);
      } else {
        router.push("/dashboard/customer");
      }

      router.refresh();

    } catch (err) {
      console.error("Login Exception:", err);
      setError("Something went wrong. Please try again.");
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // GOOGLE LOGIN
  const handleGoogleLogin = async () => {
    try {
      setError("");
      setGoogleLoading(true);

      console.log("Google Login Started");

      const { data, error } = await authClient.signIn.social({
        provider: "google",
        callbackURL: "/dashboard/customer",
      });

      console.log("Google Login Response:", data);
      console.log("Google Login Error:", error);

      if (error) {
        setError(error.message || "Google login failed.");
        setGoogleLoading(false);
      }

    } catch (err) {
      console.error("Google Login Exception:", err);
      setError("Google login failed. Please try again.");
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
              Welcome Back
            </p>

            <h1 className="max-w-md text-4xl font-extrabold leading-tight md:text-5xl">
              Delicious Pizza,
              <br />
              Happy Moments!
            </h1>

            <p className="mt-6 max-w-md leading-7 text-red-100">
              Sign in to explore delicious pizzas, manage your orders
              and enjoy a wonderful food experience with PizzaHub.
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

            <div className="mb-8">
              <h2 className="text-3xl font-extrabold text-[#292524]">
                Welcome Back!
              </h2>

              <p className="mt-2 text-gray-500">
                Please enter your details to sign in.
              </p>
            </div>

            {/* GOOGLE LOGIN */}
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={googleLoading || loading}
              className="flex w-full items-center justify-center gap-3 rounded-xl border border-gray-200 py-3 font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-60"
            >
              <span className="text-xl font-bold text-blue-600">G</span>
              {googleLoading ? "Connecting..." : "Continue with Google"}
            </button>

            <div className="my-7 flex items-center gap-4">
              <div className="h-px flex-1 bg-gray-200" />
              <span className="text-sm text-gray-400">
                OR CONTINUE WITH EMAIL
              </span>
              <div className="h-px flex-1 bg-gray-200" />
            </div>

            {/* EMAIL LOGIN FORM */}
            <form onSubmit={handleLogin} className="space-y-5">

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
                  Password
                </label>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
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
              </div>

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
                {loading ? "Signing In..." : "Sign In"}
              </button>

            </form>

            <p className="mt-8 text-center text-sm text-gray-500">
              Don&apos;t have an account?{" "}
              <Link
                href="/register"
                className="font-bold text-red-600 hover:underline"
              >
                Create Account
              </Link>
            </p>

            <Link
              href="/"
              className="mt-6 block text-center text-sm font-medium text-gray-500 hover:text-red-600"
            >
              ← Back to Home
            </Link>

          </div>
        </div>
      </div>
    </main>
  );
}
