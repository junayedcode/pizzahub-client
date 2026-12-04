"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { API_URL } from "@/lib/api";
import type { MenuItem } from "@/lib/types";
import MenuCard from "@/components/ui/menu-card";

export default function FeaturedPizzas() {
  const [pizzas, setPizzas] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadFeaturedPizzas = async () => {
      try {
        const response = await fetch(`${API_URL}/menu`);
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Could not load featured pizzas");
        }

        setPizzas(Array.isArray(result.data) ? result.data.slice(0, 6) : []);
      } catch (loadError) {
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Could not load featured pizzas"
        );
      } finally {
        setLoading(false);
      }
    };

    loadFeaturedPizzas();
  }, []);

  return (
    <section className="bg-white px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
        >
          <div>
            <span className="font-bold uppercase tracking-[3px] text-red-600">
              Our Special Menu
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-gray-900 md:text-4xl lg:text-5xl">
              Explore Our{" "}
              <span className="text-red-600">Featured Pizzas</span>
            </h2>

            <p className="mt-4 max-w-xl leading-7 text-gray-500">
              Discover our most loved pizzas, made with fresh ingredients
              and unforgettable flavors.
            </p>
          </div>

          <Link
            href="/menu"
            className="w-fit rounded-full border-2 border-red-600 px-6 py-3 font-bold text-red-600 transition hover:bg-red-600 hover:text-white"
          >
            View All Pizzas →
          </Link>
        </motion.div>

        {loading && (
          <p className="py-10 text-center text-gray-500">
            Loading featured pizzas...
          </p>
        )}

        {!loading && error && (
          <p className="py-10 text-center text-red-600">{error}</p>
        )}

        {!loading && !error && pizzas.length === 0 && (
          <div className="rounded-2xl border border-orange-100 bg-[#fffaf4] py-12 text-center">
            <p className="text-5xl">🍕</p>
            <h3 className="mt-4 text-xl font-bold text-gray-800">
              No approved pizzas yet
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Approved menu items will appear here.
            </p>
          </div>
        )}

        {!loading && !error && pizzas.length > 0 && (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {pizzas.map((pizza, index) => (
              <motion.div
                key={pizza._id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <MenuCard item={pizza} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
