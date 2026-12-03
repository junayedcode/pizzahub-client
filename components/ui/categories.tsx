import Link from "next/link";

const categories = [
  { name: "Classic", emoji: "🍕", description: "Timeless pizza favorites" },
  { name: "Chicken", emoji: "🍗", description: "Delicious chicken toppings" },
  { name: "Beef", emoji: "🥩", description: "Rich and savory flavors" },
  { name: "Vegetarian", emoji: "🥦", description: "Fresh veggie combinations" },
  { name: "Cheese", emoji: "🧀", description: "Extra cheesy goodness" },
];

export default function Categories() {
  return (
    <section className="bg-[#fffaf3] px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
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
        </div>

        <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-5">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={`/menu?category=${category.name.toLowerCase()}`}
              className="group rounded-2xl border border-orange-100 bg-white p-6 text-center shadow-sm transition hover:-translate-y-2 hover:border-red-200 hover:shadow-lg"
            >
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-orange-50 text-4xl transition group-hover:bg-red-50">
                {category.emoji}
              </div>

              <h3 className="text-lg font-bold text-[#292524]">
                {category.name}
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                {category.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}