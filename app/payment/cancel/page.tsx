import Link from "next/link";

export default function PaymentCancelPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#fffaf3] px-5 py-16">
      <div className="w-full max-w-lg rounded-3xl border border-orange-100 bg-white p-10 text-center shadow-sm">
        <p className="text-6xl">↩️</p>

        <h1 className="mt-6 text-3xl font-extrabold text-[#292524]">
          Payment Cancelled
        </h1>

        <p className="mt-3 text-gray-500">
          No payment was taken. Online payments are not enabled yet, so you can
          safely return to your dashboard.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/dashboard/vendor"
            className="rounded-xl bg-red-600 px-6 py-3 font-bold text-white hover:bg-red-700"
          >
            Back to Dashboard
          </Link>

          <Link
            href="/"
            className="rounded-xl border border-gray-200 px-6 py-3 font-bold text-gray-700 hover:bg-gray-50"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
