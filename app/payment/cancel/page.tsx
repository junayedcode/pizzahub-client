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
          No payment was taken. You can return to the menu and try your order
          again.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/menu"
            className="rounded-xl bg-red-600 px-6 py-3 font-bold text-white hover:bg-red-700"
          >
            Back to Menu
          </Link>

          <Link
            href="/dashboard/orders"
            className="rounded-xl border border-gray-200 px-6 py-3 font-bold text-gray-700 hover:bg-gray-50"
          >
            My Orders
          </Link>
        </div>
      </div>
    </main>
  );
}
