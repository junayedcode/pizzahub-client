import Link from "next/link";
import type { MenuItem } from "@/lib/types";

type MenuCardProps = {
  item: MenuItem;
};

export default function MenuCard({ item }: MenuCardProps) {
  const image = item.images?.[0] || item.image || "";

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      {image ? (
        <img
          src={image}
          alt={item.itemName}
          className="h-52 w-full object-cover"
        />
      ) : (
        <div className="flex h-52 items-center justify-center bg-orange-50 text-6xl">
          🍕
        </div>
      )}

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-red-600">
          {item.category}
        </p>

        <h2 className="mt-2 text-xl font-extrabold text-[#292524]">
          {item.itemName}
        </h2>

        <p className="mt-2 line-clamp-2 min-h-10 text-sm text-gray-500">
          {item.description}
        </p>

        <p className="mt-3 text-sm text-gray-500">
          📍 {item.location || "Location not provided"}
        </p>

        <p className="mt-1 text-sm text-gray-500">
          🏪 {item.vendorName || "PizzaHub Vendor"}
        </p>

        <div className="mt-auto flex items-center justify-between border-t border-gray-100 pt-4">
          <span className="text-xl font-extrabold text-red-600">
            ৳{item.price}
          </span>

          <Link
            href={`/menu/${item._id}`}
            className="rounded-full bg-gray-900 px-4 py-2 text-sm font-bold text-white transition hover:bg-red-600"
          >
            View Details →
          </Link>
        </div>
      </div>
    </div>
  );
}
