"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const categories = [
  {
    name: "Classic Pizzas",
    filter: "Classic",
    emoji: "🍕",
    description: "Timeless pizza favorites",
  },
  {
    name: "Vegetarian Pizzas",
    filter: "Vegetarian",
    emoji: "🥦",
    description: "Fresh veggie combinations",
  },
  {
    name: "Meat Lovers",
    filter: "Meat Lovers",
    emoji: "🍗",
    description: "Loaded with delicious meat",
  },
  {
    name: "Specialty / Gourmet Pizzas",
    filter: "Specialty",
    emoji: "⭐",
    description: "Chef special creations",
  },
  {
    name: "Sides & Appetizers",
    filter: "Sides",
    emoji: "🍟",
    description: "Perfect snacks on the side",
  },
  {
    name: "Beverages & Desserts",
    filter: "Beverages",
    emoji: "🥤",
    description: "Drinks and sweet treats",
  },
];

export default function Categories() {
  return (
    <section className="bg-[#fffaf3] px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center"
        >
          <p className="mb-2 text-sm font-bold uppercase tracking-widest text-red-600">
            Explore Categories
          </p>
          <h2 className="text-3xl font-extrabold text-[#292524] md:text-4xl">
            Find Your Favorite Pizza
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-gray-600">
            Explore our delicious pizza collections and discover your next
            favorite flavor.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <Link
                href={`/menu?category=${encodeURIComponent(category.filter)}`}
                className="group block h-full rounded-2xl border border-orange-100 bg-white p-5 text-center shadow-sm transition hover:-translate-y-2 hover:border-red-200 hover:shadow-lg"
              >
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-orange-50 text-3xl transition group-hover:bg-red-50">
                  {category.emoji}
                </div>

                <h3 className="text-sm font-bold text-[#292524]">
                  {category.name}
                </h3>

                <p className="mt-2 text-xs text-gray-500">
                  {category.description}
                </p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
