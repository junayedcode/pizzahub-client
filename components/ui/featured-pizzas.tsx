
import Link from "next/link";

const pizzas = [
  {
    id: 1,
    name: "Classic Pepperoni",
    category: "Classic Pizza",
    price: 450,
    image:
      "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=700&q=85",
  },
  {
    id: 2,
    name: "Margherita Pizza",
    category: "Vegetarian",
    price: 380,
    image:
      "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=700&q=85",
  },
  {
    id: 3,
    name: "BBQ Chicken Pizza",
    category: "Meat Lovers",
    price: 550,
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=700&q=85",
  },
  {
    id: 4,
    name: "Veggie Supreme",
    category: "Vegetarian",
    price: 420,
    image:
      "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=700&q=85",
  },
  {
    id: 5,
    name: "Four Cheese Pizza",
    category: "Specialty",
    price: 600,
    image:
      "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=700&q=85",
  },
  {
    id: 6,
    name: "Spicy Beef Pizza",
    category: "Meat Lovers",
    price: 520,
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=700&q=85",
  },
];

const FeaturedPizzas = () => {
  return (
    <section className="bg-white px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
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
        </div>

        {/* Pizza Cards */}
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {pizzas.map((pizza) => (
            <div
              key={pizza.id}
              className="group overflow-hidden rounded-3xl border border-orange-100 bg-[#fffaf4] transition duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-orange-100"
            >
              {/* Image */}
              <div className="relative h-60 overflow-hidden">
                <img
                  src={pizza.image}
                  alt={pizza.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />

              </div>

              {/* Card Content */}
              <div className="p-6">
                <p className="text-sm font-semibold text-red-600">
                  {pizza.category}
                </p>

                <h3 className="mt-2 text-xl font-extrabold text-gray-900">
                  {pizza.name}
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  Freshly prepared with premium ingredients.
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-orange-100 pt-5">
                  <div>
                    <p className="text-xs text-gray-500">Starting from</p>
                    <p className="mt-1 text-2xl font-extrabold text-red-600">
                      ${pizza.price}
                    </p>
                  </div>

                  <Link
                    href={`/menu/${pizza.id}`}
                    className="rounded-full bg-gray-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-red-600"
                  >
                    View Details →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FeaturedPizzas;
