
import Link from "next/link";

import Footer from "@/components/ui/footer";

const features = [
  {
    icon: "🍕",
    title: "Fresh Ingredients",
    description:
      "We use fresh and quality ingredients to prepare every delicious pizza.",
  },
  {
    icon: "👨‍🍳",
    title: "Expert Chefs",
    description:
      "Our passionate chefs prepare every pizza with care and attention.",
  },
  {
    icon: "🚀",
    title: "Fast Delivery",
    description:
      "We make ordering easy and work to deliver your favorite pizza on time.",
  },
  {
    icon: "❤️",
    title: "Made with Love",
    description:
      "Every pizza is prepared with passion to make your meal special.",
  },
];

export default function AboutPage() {
  return (
    <>
      

      <main className="min-h-screen bg-[#fffaf3]">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-r from-red-700 to-red-500 px-5 py-20 text-white sm:py-28">
          <div className="relative z-10 mx-auto max-w-7xl text-center">
            <span className="mb-5 inline-block rounded-full bg-white/15 px-5 py-2 text-sm font-semibold">
              ❤️ Welcome to PizzaHub
            </span>

            <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              More Than Pizza,
              <br />
              It&apos;s an Experience!
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-red-50 sm:text-lg">
              Bringing happiness to your table with delicious pizzas,
              fresh ingredients, and a passion for great food.
            </p>

            <Link
              href="/menu"
              className="mt-8 inline-flex rounded-full bg-white px-8 py-4 font-bold text-red-600 shadow-lg transition hover:-translate-y-1 hover:bg-orange-50"
            >
              Explore Our Menu →
            </Link>
          </div>

          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border-[35px] border-white/10" />
          <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full border-[40px] border-white/10" />
        </section>

        {/* Our Story */}
        <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 lg:px-8">
          <div>
            <span className="font-bold uppercase tracking-widest text-red-600">
              Our Story
            </span>

            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-gray-900 sm:text-4xl">
              A Little Slice of
              <span className="text-red-600"> Happiness</span>
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              PizzaHub is a pizza ordering platform created to make
              enjoying delicious pizza easier and more convenient.
              We bring customers and pizza vendors together in one place.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              From browsing your favorite pizzas to placing an order,
              our goal is to provide a simple, enjoyable, and smooth
              food ordering experience.
            </p>

            <Link
              href="/menu"
              className="mt-7 inline-flex font-bold text-red-600 transition hover:text-red-700"
            >
              Discover Our Menu →
            </Link>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900"
              alt="Delicious freshly baked pizza"
              className="h-[350px] w-full rounded-3xl object-cover shadow-xl sm:h-[430px]"
            />

            <div className="absolute -bottom-6 -left-3 rounded-2xl bg-white p-5 shadow-xl sm:-left-6">
              <p className="text-3xl font-extrabold text-red-600">🍕</p>
              <p className="mt-1 font-bold text-gray-900">
                Made with Love
              </p>
              <p className="text-sm text-gray-500">
                Every single bite!
              </p>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="bg-white px-5 py-20">
          <div className="mx-auto max-w-4xl text-center">
            <span className="font-bold uppercase tracking-widest text-red-600">
              Our Mission
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Making Every Pizza Moment Special
            </h2>

            <p className="mt-6 text-base leading-8 text-gray-600 sm:text-lg">
              Our mission is to connect customers with great pizza
              vendors through a reliable and user-friendly platform.
              We want every order to be simple, convenient, and satisfying.
            </p>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <div className="mb-12 text-center">
            <span className="font-bold uppercase tracking-widest text-red-600">
              Why PizzaHub?
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Why Choose Us?
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-gray-500">
              We focus on making your pizza ordering experience better.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-orange-100 bg-white p-7 text-center shadow-sm transition hover:-translate-y-2 hover:shadow-lg"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-3xl">
                  {feature.icon}
                </div>

                <h3 className="mt-5 text-lg font-bold text-gray-900">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-500">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-5 pb-20">
          <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gray-900 px-6 py-16 text-center text-white sm:px-12">
            <h2 className="text-3xl font-extrabold sm:text-4xl">
              Ready for Your Next Pizza?
            </h2>

            <p className="mx-auto mt-4 max-w-xl leading-7 text-gray-300">
              Explore our menu and find your new favorite pizza today.
            </p>

            <Link
              href="/menu"
              className="mt-8 inline-flex rounded-full bg-red-600 px-8 py-4 font-bold text-white transition hover:bg-red-700"
            >
              Order Your Pizza →
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
