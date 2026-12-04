
"use client";

import { useState } from "react";

interface AddMenuFormProps {
  onCancel: () => void;
  onSubmit: (data: {
    itemName: string;
    category: string;
    description: string;
    price: number;
    location: string;
    image: string;
  }) => void | Promise<void>;
}

const inputClass =
  "w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-[#292524] outline-none transition placeholder:text-gray-400 focus:border-red-500 focus:ring-2 focus:ring-red-100";

export default function AddMenuForm({
  onCancel,
  onSubmit,
}: AddMenuFormProps) {
  const [itemName, setItemName] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [location, setLocation] = useState("");
  const [image, setImage] = useState("");

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setLoading(true);

      const menuData = {
        itemName: itemName.trim(),
        category,
        description: description.trim(),
        price: Number(price),
        location: location.trim(),
        image: image.trim(),
      };

      if (
        !menuData.itemName ||
        !menuData.category ||
        !menuData.description ||
        !menuData.location ||
        !menuData.image ||
        price === "" ||
        !Number.isFinite(menuData.price) ||
        menuData.price <= 0
      ) {
        alert("Please fill in all fields correctly!");
        return;
      }

      console.log("Sending Menu Data:", menuData);

      await onSubmit(menuData);

    } catch (error) {
      console.error("Add Menu Error:", error);
      alert("Menu added failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl rounded-2xl border border-orange-100 bg-white p-6 shadow-sm md:p-8">

      <div className="mb-6">
        <h2 className="text-xl font-extrabold text-[#292524]">
          Add New Pizza
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          Fill in the details to add a new item to your menu.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">

        <div>
          <label className="mb-2 block text-sm font-bold text-[#292524]">
            Item Name *
          </label>
          <input
            required
            value={itemName}
            onChange={(e) => setItemName(e.target.value)}
            placeholder="Example: Classic Pepperoni Pizza"
            className={inputClass}
          />
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-bold text-[#292524]">
              Category *
            </label>
            <select
              required
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={`${inputClass} bg-white`}
            >
              <option value="">Select Category</option>
              <option value="Classic">Classic</option>
              <option value="Vegetarian">Vegetarian</option>
              <option value="Meat Lovers">Meat Lovers</option>
              <option value="Specialty/Gourmet">Specialty / Gourmet</option>
              <option value="Sides/Appetizers">Sides / Appetizers</option>
              <option value="Beverages/Desserts">Beverages / Desserts</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-bold text-[#292524]">
              Price (৳) *
            </label>
            <input
              required
              min="1"
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Example: 450"
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-bold text-[#292524]">
            Description *
          </label>
          <textarea
            required
            rows={5}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe your pizza and ingredients..."
            className={`${inputClass} resize-none`}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-bold text-[#292524]">
            Restaurant Location *
          </label>
          <input
            required
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Example: Dhanmondi, Dhaka"
            className={inputClass}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-bold text-[#292524]">
            Food Image URL *
          </label>
          <input
            required
            type="url"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            placeholder="Paste your ImgBB image URL"
            className={inputClass}
          />
          <p className="mt-2 text-xs text-gray-400">
            Paste your ImgBB image URL.
          </p>
        </div>

        {image && (
          <div>
            <p className="mb-2 text-sm font-bold text-[#292524]">
              Image Preview
            </p>
            <img
              src={image}
              alt="Pizza preview"
              className="h-48 w-full rounded-xl border border-orange-100 object-cover sm:w-72"
            />
          </div>
        )}

        <div className="flex flex-wrap gap-3 border-t border-gray-100 pt-6">
          <button
            type="submit"
            disabled={loading}
            className="rounded-xl bg-red-600 px-7 py-3 font-bold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Adding..." : "+ Add Menu Item"}
          </button>

          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="rounded-xl border border-gray-200 px-7 py-3 font-bold text-gray-600 hover:bg-gray-50"
          >
            Cancel
          </button>
        </div>

      </form>
    </div>
  );
}
