"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#fff8ed]">
      {/* Background Decoration */}
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-orange-200/30 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-red-200/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24 lg:px-8">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="z-10"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white px-4 py-2 text-sm font-semibold text-red-600 shadow-sm">
            <span>🔥</span>
            Freshly Baked, Always Delicious
          </div>

          <h1 className="max-w-xl text-5xl leading-tight font-extrabold tracking-tight text-gray-900 md:text-6xl lg:text-7xl">
            Hot & Fresh Pizza
            <span className="mt-2 block text-red-600">
              Delivered to Your Door
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-gray-600 md:text-lg">
            Experience the perfect taste of happiness with our freshly
            baked pizzas, premium ingredients, and irresistible flavors.
            Your favorite pizza is just a click away!
          </p>

          {/* Buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/menu"
              className="rounded-full bg-red-600 px-8 py-4 font-bold text-white shadow-lg shadow-red-200 transition duration-300 hover:-translate-y-1 hover:bg-red-700"
            >
              Explore Menu →
            </Link>

            <Link
              href="/menu"
              className="rounded-full border-2 border-orange-200 bg-white px-8 py-4 font-bold text-gray-800 transition duration-300 hover:border-red-600 hover:text-red-600"
            >
              Order Now
            </Link>
          </div>

          {/* Highlights */}
          <div className="mt-12 flex flex-wrap gap-8">
            <div>
              <h3 className="text-2xl font-extrabold text-gray-900">
                30<span className="text-red-600">+</span>
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Pizza Varieties
              </p>
            </div>

            <div className="border-l border-orange-200 pl-8">
              <h3 className="text-2xl font-extrabold text-gray-900">
                15<span className="text-red-600">min</span>
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Fast Preparation
              </p>
            </div>

            <div className="border-l border-orange-200 pl-8">
              <h3 className="text-2xl font-extrabold text-gray-900">
                100%
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Fresh Ingredients
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative mx-auto w-full max-w-xl"
        >
          {/* Image Background */}
          <div className="absolute inset-5 rounded-full bg-orange-200/60 blur-2xl" />

          <div className="relative overflow-hidden rounded-[2.5rem] border-8 border-white shadow-2xl shadow-orange-200/50">
            <img
              src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1000&q=85"
              alt="Freshly baked delicious pizza"
              className="h-[350px] w-full object-cover sm:h-[450px]"
            />
          </div>

          {/* Floating Label */}
          <div className="absolute -bottom-5 right-2 rounded-2xl bg-white px-5 py-4 shadow-xl sm:-right-5">
            <p className="text-sm font-bold text-gray-900">
              🍕 Made with Love
            </p>
            <p className="mt-1 text-xs text-gray-500">
              Fresh ingredients, every time
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
