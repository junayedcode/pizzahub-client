"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { API_URL } from "@/lib/api";
import type { MenuItem } from "@/lib/types";
import MenuCard from "@/components/ui/menu-card";

const categories = [
  "Classic",
  "Vegetarian",
  "Meat Lovers",
  "Specialty",
  "Sides",
  "Beverages",
];

function MenuContent() {
  const searchParams = useSearchParams();

  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(searchParams.get("category") || "");
  const [location, setLocation] = useState("");
  const [sort, setSort] = useState("newest");

  const loadApprovedMenu = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const params = new URLSearchParams();

      if (search.trim()) {
        params.set("search", search.trim());
      }

      if (category) {
        params.set("category", category);
      }

      if (location.trim()) {
        params.set("location", location.trim());
      }

      if (sort !== "newest") {
        params.set("sort", sort);
      }

      const response = await fetch(`${API_URL}/menu?${params.toString()}`);
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Menu fetch failed");
      }

      setMenuItems(Array.isArray(result.data) ? result.data : []);
    } catch (loadError) {
      setError(
        loadError instanceof Error ? loadError.message : "Something went wrong!"
      );
      setMenuItems([]);
    } finally {
      setLoading(false);
    }
  }, [search, category, location, sort]);

  // Small delay so search does not call the API on every single key press.
  useEffect(() => {
    const timer = setTimeout(() => {
      loadApprovedMenu();
    }, 300);

    return () => clearTimeout(timer);
  }, [loadApprovedMenu]);

  const resetFilters = () => {
    setSearch("");
    setCategory("");
    setLocation("");
    setSort("newest");
  };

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

      {/* Search and filters */}
      <section className="mx-auto mb-10 max-w-7xl rounded-2xl border border-orange-100 bg-white p-5 shadow-sm">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="mb-2 block text-sm font-bold text-[#292524]">
              Search by name
            </label>
            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search pizza..."
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-red-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-bold text-[#292524]">
              Category
            </label>
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-red-500"
            >
              <option value="">All Categories</option>
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-bold text-[#292524]">
              Location
            </label>
            <input
              type="text"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              placeholder="City or area"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-red-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-bold text-[#292524]">
              Sort by price
            </label>
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-red-500"
            >
              <option value="newest">Newest first</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        <button
          type="button"
          onClick={resetFilters}
          className="mt-4 rounded-xl border border-gray-200 px-4 py-2 text-sm font-bold text-gray-600 hover:bg-gray-50"
        >
          Reset Filters
        </button>
      </section>

      {/* Loading */}
      {loading && (
        <p className="py-16 text-center text-gray-500">
          Loading menu items...
        </p>
      )}

      {/* Error */}
      {!loading && error && (
        <p className="py-16 text-center text-red-600">{error}</p>
      )}

      {/* Empty Menu */}
      {!loading && !error && menuItems.length === 0 && (
        <div className="py-16 text-center">
          <div className="text-6xl">🍕</div>

          <h2 className="mt-5 text-2xl font-extrabold text-[#292524]">
            No Menu Items Found
          </h2>

          <p className="mt-2 text-gray-500">
            Try a different search or category.
          </p>
        </div>
      )}

      {/* Approved Menu Items */}
      {!loading && !error && menuItems.length > 0 && (
        <section className="mx-auto grid max-w-7xl gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {menuItems.map((item) => (
            <MenuCard key={item._id} item={item} />
          ))}
        </section>
      )}
    </main>
  );
}

export default function MenuPage() {
  return (
    <Suspense fallback={<p className="py-16 text-center">Loading menu...</p>}>
      <MenuContent />
    </Suspense>
  );
}
