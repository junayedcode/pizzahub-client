"use client";

import { motion } from "framer-motion";

const features = [
  {
    icon: "🚀",
    title: "Fast Delivery",
    description:
      "Get your favorite pizza delivered fresh and hot right to your doorstep.",
  },
  {
    icon: "🥬",
    title: "Fresh Ingredients",
    description:
      "We use quality ingredients and fresh toppings for every pizza.",
  },
  {
    icon: "👨‍🍳",
    title: "Expert Chefs",
    description:
      "Our passionate chefs prepare every pizza with care and attention.",
  },
  {
    icon: "💳",
    title: "Easy Payment",
    description:
      "Enjoy a smooth and secure checkout experience when placing your order.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <p className="mb-2 text-sm font-bold uppercase tracking-widest text-red-600">
            Why PizzaHub
          </p>

          <h2 className="text-3xl font-extrabold text-[#292524] md:text-4xl">
            Why Choose Us?
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-gray-600">
            Great taste, quality ingredients, and a better pizza ordering
            experience—all in one place.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="rounded-2xl border border-orange-100 bg-[#fffaf3] p-7 text-center transition hover:-translate-y-2 hover:shadow-lg"
            >
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-3xl">
                {feature.icon}
              </div>

              <h3 className="mb-3 text-xl font-bold text-[#292524]">
                {feature.title}
              </h3>

              <p className="text-sm leading-7 text-gray-600">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
