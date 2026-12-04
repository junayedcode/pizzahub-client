"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { API_URL, apiFetch } from "@/lib/api";
import type { MenuItem } from "@/lib/types";

export default function MenuDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const itemId = String(params.id || "");

  const { data: session } = authClient.useSession();
  const user = session?.user;

  const [item, setItem] = useState<MenuItem | null>(null);
  const [activeImage, setActiveImage] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [deliveryDate, setDeliveryDate] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  useEffect(() => {
    const loadItem = async () => {
      try {
        const response = await fetch(`${API_URL}/menu/${itemId}`);
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Menu item not found");
        }

        setItem(result.data);
        setActiveImage(result.data.images?.[0] || result.data.image || "");
      } catch (loadError) {
        setError(
          loadError instanceof Error ? loadError.message : "Something went wrong!"
        );
      } finally {
        setLoading(false);
      }
    };

    if (itemId) {
      loadItem();
    }
  }, [itemId]);

  const handleOrder = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!user) {
      router.push(`/login?redirect=/menu/${itemId}`);
      return;
    }

    try {
      setSubmitting(true);

      const response = await apiFetch("/orders", {
        method: "POST",
        body: JSON.stringify({
          itemId: itemId,
          deliveryDate: deliveryDate,
          deliveryAddress: deliveryAddress,
          message: message,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Order placement failed");
      }

      toast.success("Order placed successfully!");
      setOrderPlaced(true);
      setDeliveryDate("");
      setDeliveryAddress("");
      setMessage("");
    } catch (orderError) {
      toast.error(
        orderError instanceof Error ? orderError.message : "Order failed"
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-[#fffaf3] px-5 py-20 text-center text-gray-500">
        Loading menu item...
      </main>
    );
  }

  if (error || !item) {
    return (
      <main className="min-h-screen bg-[#fffaf3] px-5 py-20 text-center">
        <p className="text-5xl">🍕</p>
        <h1 className="mt-5 text-2xl font-extrabold text-[#292524]">
          Item Not Available
        </h1>
        <p className="mt-2 text-gray-500">{error || "Menu item not found"}</p>
        <Link
          href="/menu"
          className="mt-6 inline-flex rounded-xl bg-red-600 px-5 py-3 font-bold text-white"
        >
          Back to Menu
        </Link>
      </main>
    );
  }

  const images = item.images?.length > 0 ? item.images : item.image ? [item.image] : [];
  const isOwner = user && item.vendorId === user.id;

  return (
    <main className="min-h-screen bg-[#fffaf3] px-5 py-12 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/menu"
          className="mb-6 inline-flex text-sm font-bold text-red-600 hover:underline"
        >
          ← Back to Menu
        </Link>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Images */}
          <section>
            <div className="overflow-hidden rounded-2xl border border-orange-100 bg-white">
              {activeImage ? (
                <img
                  src={activeImage}
                  alt={item.itemName}
                  className="h-[360px] w-full object-cover"
                />
              ) : (
                <div className="flex h-[360px] items-center justify-center bg-orange-50 text-7xl">
                  🍕
                </div>
              )}
            </div>

            {images.length > 1 && (
              <div className="mt-4 flex flex-wrap gap-3">
                {images.map((image) => (
                  <button
                    key={image}
                    type="button"
                    onClick={() => setActiveImage(image)}
                    className={`overflow-hidden rounded-xl border-2 ${
                      activeImage === image ? "border-red-600" : "border-transparent"
                    }`}
                  >
                    <img
                      src={image}
                      alt={item.itemName}
                      className="h-20 w-24 object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </section>

          {/* Details */}
          <section>
            <p className="text-sm font-bold uppercase tracking-widest text-red-600">
              {item.category}
            </p>

            <h1 className="mt-3 text-3xl font-extrabold text-[#292524] md:text-4xl">
              {item.itemName}
            </h1>

            <p className="mt-4 leading-7 text-gray-600">{item.description}</p>

            <div className="mt-5 space-y-2 text-sm text-gray-600">
              <p>📍 {item.location || "Location not provided"}</p>
              <p>🏪 {item.vendorName || "PizzaHub Vendor"}</p>
            </div>

            <p className="mt-6 text-3xl font-extrabold text-red-600">
              ৳{item.price}
            </p>

            <div className="mt-8 rounded-2xl border border-orange-100 bg-white p-6">
              <h2 className="text-xl font-extrabold text-[#292524]">
                Place Your Order
              </h2>

              {!user && (
                <div className="mt-4">
                  <p className="text-sm text-gray-500">
                    You must sign in before ordering.
                  </p>
                  <button
                    type="button"
                    onClick={() => router.push(`/login?redirect=/menu/${itemId}`)}
                    className="mt-4 rounded-xl bg-red-600 px-5 py-3 font-bold text-white"
                  >
                    Sign In to Order
                  </button>
                </div>
              )}

              {user && user.role !== "customer" && (
                <p className="mt-4 rounded-xl bg-yellow-50 p-4 text-sm text-yellow-700">
                  Only customer accounts can place orders.
                </p>
              )}

              {user && user.role === "customer" && isOwner && (
                <p className="mt-4 rounded-xl bg-red-50 p-4 text-sm text-red-700">
                  You cannot order your own menu item.
                </p>
              )}

              {user && user.role === "customer" && !isOwner && (
                <>
                  {orderPlaced && (
                    <div className="mt-4 rounded-xl bg-green-50 p-4 text-sm text-green-700">
                      <p className="font-bold">Order placed successfully!</p>
                      <Link
                        href="/dashboard/orders"
                        className="mt-2 inline-flex font-bold underline"
                      >
                        View My Orders
                      </Link>
                    </div>
                  )}

                  <form onSubmit={handleOrder} className="mt-4 space-y-4">
                    <div>
                      <label className="mb-2 block text-sm font-bold text-[#292524]">
                        Delivery Date *
                      </label>
                      <input
                        type="date"
                        required
                        min={new Date().toISOString().split("T")[0]}
                        value={deliveryDate}
                        onChange={(event) => setDeliveryDate(event.target.value)}
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-red-500"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-bold text-[#292524]">
                        Delivery Address *
                      </label>
                      <textarea
                        required
                        rows={3}
                        value={deliveryAddress}
                        onChange={(event) => setDeliveryAddress(event.target.value)}
                        placeholder="House, road, area, city"
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-red-500"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-bold text-[#292524]">
                        Additional Message
                      </label>
                      <textarea
                        rows={3}
                        value={message}
                        onChange={(event) => setMessage(event.target.value)}
                        placeholder="Special instructions for the vendor"
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-red-500"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full rounded-xl bg-red-600 py-3 font-bold text-white hover:bg-red-700 disabled:opacity-60"
                    >
                      {submitting ? "Placing Order..." : "Place Order"}
                    </button>

                    <p className="text-center text-xs text-gray-400">
                      Online payment will be added later.
                    </p>
                  </form>
                </>
              )}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
