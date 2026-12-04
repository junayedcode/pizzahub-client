
"use client";

import { useEffect, useState } from "react";

type MenuItem = {
  _id: string;
  itemName: string;
  category: string;
  description: string;
  price: number;
  location: string;
  image: string;
  status: string;
};

const API_URL = "http://localhost:5000";

export default function Menupage() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // GET: Fetch Approved Menu Items
  useEffect(() => {
    const loadApprovedMenu = async () => {
      try {
        const response = await fetch(
          `${API_URL}/menu?status=Approved`
        );

        const result = await response.json();

        console.log("APPROVED MENU:", result);

        if (!response.ok) {
          throw new Error(result.message || "Menu fetch failed");
        }

        setMenuItems(
          Array.isArray(result.data) ? result.data : []
        );
      } catch (error) {
        console.error("Public Menu Error:", error);

        setError(
          error instanceof Error
            ? error.message
            : "Something went wrong!"
        );
      } finally {
        setLoading(false);
      }
    };

    loadApprovedMenu();
  }, []);

  return (
    <main className="min-h-screen bg-[#fffaf3] px-5 py-12 md:px-10">

      {/* Header */}
      <section className="mx-auto mb-10 max-w-7xl text-center">
        <p className="font-bold uppercase tracking-widest text-red-600">
          PizzaHub Menu
        </p>

        <h1 className="mt-3 text-4xl font-extrabold text-[#292524] md:text-5xl">
          Our Delicious Menu
        </h1>

        <p className="mx-auto mt-4 max-w-xl text-gray-500">
          Explore our delicious food items and choose your favorite.
        </p>
      </section>

      {/* Loading */}
      {loading && (
        <p className="py-16 text-center text-gray-500">
          Loading menu items...
        </p>
      )}

      {/* Error */}
      {!loading && error && (
        <p className="py-16 text-center text-red-600">
          {error}
        </p>
      )}

      {/* Empty Menu */}
      {!loading && !error && menuItems.length === 0 && (
        <div className="py-16 text-center">
          <div className="text-6xl">🍕</div>

          <h2 className="mt-5 text-2xl font-extrabold text-[#292524]">
            No Menu Items Available
          </h2>

          <p className="mt-2 text-gray-500">
            Our approved menu items will appear here.
          </p>
        </div>
      )}

      {/* Approved Menu Items */}
      {!loading && !error && menuItems.length > 0 && (
        <section className="mx-auto grid max-w-7xl gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {menuItems.map((item) => (
            <div
              key={item._id}
              className="overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              {/* Food Image */}
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.itemName}
                  className="h-52 w-full object-cover"
                />
              ) : (
                <div className="flex h-52 items-center justify-center bg-orange-50 text-6xl">
                  🍕
                </div>
              )}

              {/* Food Information */}
              <div className="p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-red-600">
                  {item.category}
                </p>

                <h2 className="mt-2 text-xl font-extrabold text-[#292524]">
                  {item.itemName}
                </h2>

                <p className="mt-2 min-h-10 text-sm text-gray-500">
                  {item.description}
                </p>

                <p className="mt-3 text-sm text-gray-500">
                  📍 {item.location}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                  <span className="text-xl font-extrabold text-red-600">
                    ৳{item.price}
                  </span>

                  <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
                    Available
                  </span>
                </div>
              </div>
            </div>
          ))}
        </section>
      )}
    </main>
  );
}
