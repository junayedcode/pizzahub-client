"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    icon: "🍕",
    title: "Choose Your Pizza",
    description:
      "Explore our delicious menu and select your favorite pizza.",
  },
  {
    number: "02",
    icon: "🛒",
    title: "Place Your Order",
    description:
      "Add your delivery details and confirm your pizza order.",
  },
  {
    number: "03",
    icon: "🚚",
    title: "Enjoy Your Pizza",
    description:
      "Wait for delivery and enjoy your fresh, hot and delicious pizza.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-[#fffaf3] px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center"
        >
          <p className="mb-2 text-sm font-bold uppercase tracking-widest text-red-600">
            Simple Process
          </p>

          <h2 className="text-3xl font-extrabold text-[#292524] md:text-4xl">
            How It Works
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-gray-600">
            Ordering your favorite pizza has never been easier. Just follow
            these three simple steps.
          </p>
        </motion.div>

        <div className="grid gap-10 md:grid-cols-3">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="relative text-center"
            >
              <div className="relative mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-white text-5xl shadow-md">
                {step.icon}

                <span className="absolute -right-2 -top-2 flex h-9 w-9 items-center justify-center rounded-full bg-red-600 text-sm font-bold text-white">
                  {step.number}
                </span>
              </div>

              <h3 className="mb-3 text-xl font-bold text-[#292524]">
                {step.title}
              </h3>

              <p className="mx-auto max-w-xs text-sm leading-7 text-gray-600">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
