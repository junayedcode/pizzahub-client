"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { apiFetch, formatDate } from "@/lib/api";
import type { Order } from "@/lib/types";
import OrderTimeline from "@/components/ui/order-timeline";
import StatusBadge from "@/components/ui/status-badge";

export default function CustomerOrdersClient() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancellingId, setCancellingId] = useState("");

  const loadOrders = useCallback(async (showLoading = true) => {
    try {
      // Wait one tick before updating state when called from an effect.
      await Promise.resolve();
      if (showLoading) {
        setLoading(true);
        setError("");
      }

      const response = await apiFetch("/orders/customer");
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Could not load your orders");
      }

      const latestOrders: Order[] = Array.isArray(result.data)
        ? result.data
        : [];
      setOrders(latestOrders);
      return latestOrders;
    } catch (loadError) {
      if (showLoading) {
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Could not load your orders"
        );
      }
      return null;
    } finally {
      if (showLoading) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const checkoutSessionId =
      params.get("payment") === "success" ? params.get("session_id") : null;
    let attempts = 0;
    let refreshTimer: ReturnType<typeof setTimeout>;

    if (checkoutSessionId) {
      window.history.replaceState(null, "", window.location.pathname);
    }

    const refreshOrders = async () => {
      const latestOrders = await loadOrders(attempts === 0);

      if (
        !checkoutSessionId ||
        latestOrders?.some(
          (order) =>
            order.stripeSessionId === checkoutSessionId &&
            order.paymentStatus === "paid"
        ) ||
        attempts >= 8
      ) {
        return;
      }

      attempts += 1;
      refreshTimer = setTimeout(refreshOrders, 1500);
    };

    const timer = setTimeout(refreshOrders, 0);

    return () => {
      clearTimeout(timer);
      clearTimeout(refreshTimer);
    };
  }, [loadOrders]);

  const handleCancel = async (order: Order) => {
    const confirmed = window.confirm(
      `Cancel your order for "${order.itemName}"?`
    );

    if (!confirmed) {
      return;
    }

    try {
      setCancellingId(order._id);

      const response = await apiFetch(`/orders/${order._id}/cancel`, {
        method: "PATCH",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Order cancellation failed");
      }

      setOrders((previousOrders) =>
        previousOrders.map((item) =>
          item._id === order._id ? { ...item, status: "cancelled" } : item
        )
      );

      toast.success("Order cancelled successfully!");
    } catch (cancelError) {
      toast.error(
        cancelError instanceof Error
          ? cancelError.message
          : "Order cancellation failed"
      );
    } finally {
      setCancellingId("");
    }
  };

  const filteredOrders = orders.filter((order) => {
    return filter === "all" || order.status.toLowerCase() === filter;
  });

  return (
    <main className="min-h-screen bg-[#fffaf3] px-5 py-10 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/dashboard/customer"
          className="mb-5 inline-flex text-sm font-bold text-red-600 hover:underline"
        >
          ← Back to Dashboard
        </Link>

        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-red-600">
              Customer Panel
            </p>
            <h1 className="mt-2 text-3xl font-extrabold text-[#292524]">
              My Orders
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Track your orders and cancel pending requests.
            </p>
          </div>

          <Link
            href="/menu"
            className="rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white hover:bg-red-700"
          >
            + Order Pizza
          </Link>
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          {["all", "pending", "accepted", "rejected", "cancelled"].map(
            (status) => (
              <button
                key={status}
                type="button"
                onClick={() => setFilter(status)}
                className={`rounded-full px-4 py-2 text-sm font-bold capitalize transition ${
                  filter === status
                    ? "bg-red-600 text-white"
                    : "border border-orange-100 bg-white text-gray-600 hover:bg-orange-50"
                }`}
              >
                {status}
              </button>
            )
          )}
        </div>

        {loading && (
          <p className="rounded-2xl bg-white p-8 text-center text-gray-500">
            Loading your orders...
          </p>
        )}

        {!loading && error && (
          <div className="rounded-2xl bg-white p-8 text-center">
            <p className="text-red-600">{error}</p>
            <button
              type="button"
              onClick={() => loadOrders()}
              className="mt-4 rounded-xl bg-red-600 px-5 py-2 text-sm font-bold text-white"
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && filteredOrders.length === 0 && (
          <div className="rounded-2xl border border-orange-100 bg-white p-10 text-center">
            <p className="text-5xl">🍕</p>
            <h2 className="mt-4 text-xl font-extrabold text-[#292524]">
              No orders found
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              {orders.length === 0
                ? "You have not placed any orders yet."
                : "There are no orders with this status."}
            </p>
            <Link
              href="/menu"
              className="mt-5 inline-flex rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white"
            >
              Browse Menu
            </Link>
          </div>
        )}

        {!loading && !error && filteredOrders.length > 0 && (
          <div className="space-y-5">
            {filteredOrders.map((order) => (
              <article
                key={order._id}
                className="overflow-hidden rounded-2xl border border-orange-100 bg-white"
              >
                <div className="flex flex-col gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-4">
                    {order.itemImage ? (
                      <img
                        src={order.itemImage}
                        alt={order.itemName}
                        className="h-16 w-16 rounded-xl object-cover"
                      />
                    ) : (
                      <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-orange-50 text-2xl">
                        🍕
                      </div>
                    )}

                    <div>
                      <h2 className="font-extrabold text-[#292524]">
                        {order.itemName}
                      </h2>
                      <p className="mt-1 text-sm text-gray-500">
                        {order.vendorName || "PizzaHub Vendor"}
                      </p>
                    </div>
                  </div>

                  <StatusBadge status={order.status} />
                </div>

                <div className="p-5">
                  <div className="grid gap-3 text-sm text-gray-600 sm:grid-cols-2">
                    <p>💰 Amount: ৳{order.itemPrice}</p>
                    <p>💳 Payment: {order.paymentStatus || "unpaid"}</p>
                    <p>📅 Delivery: {formatDate(order.deliveryDate)}</p>
                    <p>📍 Address: {order.deliveryAddress}</p>
                    <p>🕒 Ordered: {formatDate(order.createdAt)}</p>
                  </div>

                  {order.message && (
                    <p className="mt-4 rounded-xl bg-orange-50 p-3 text-sm text-gray-600">
                      Message: {order.message}
                    </p>
                  )}

                  <div className="mt-5">
                    <OrderTimeline status={order.status} />
                  </div>

                  {order.status === "pending" && (
                    <button
                      type="button"
                      disabled={cancellingId === order._id}
                      onClick={() => handleCancel(order)}
                      className="mt-5 rounded-xl bg-red-50 px-5 py-2.5 text-sm font-bold text-red-700 hover:bg-red-100 disabled:opacity-50"
                    >
                      {cancellingId === order._id
                        ? "Cancelling..."
                        : "Cancel Order"}
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
