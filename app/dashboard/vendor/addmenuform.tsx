
"use client";

import { useState } from "react";
import { toast } from "sonner";
import type { MenuItem } from "@/lib/types";

export type MenuFormData = {
  itemName: string;
  category: string;
  description: string;
  price: number;
  location: string;
  images: string[];
};

interface AddMenuFormProps {
  onCancel: () => void;
  onSubmit: (data: MenuFormData) => void | Promise<void>;
  initialData?: MenuItem | null;
}

const inputClass =
  "w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-[#292524] outline-none transition placeholder:text-gray-400 focus:border-red-500 focus:ring-2 focus:ring-red-100";

const categories = [
  "Classic Pizzas",
  "Vegetarian Pizzas",
  "Meat Lovers",
  "Specialty / Gourmet Pizzas",
  "Sides & Appetizers",
  "Beverages & Desserts",
];

export default function AddMenuForm({
  onCancel,
  onSubmit,
  initialData,
}: AddMenuFormProps) {
  const [itemName, setItemName] = useState(initialData?.itemName || "");
  const [category, setCategory] = useState(initialData?.category || "");
  const [description, setDescription] = useState(
    initialData?.description || ""
  );
  const [price, setPrice] = useState(
    initialData ? String(initialData.price) : ""
  );
  const [location, setLocation] = useState(initialData?.location || "");

  const [imageUrls, setImageUrls] = useState<string[]>(
    initialData?.images?.length
      ? initialData.images
      : initialData?.image
        ? [initialData.image]
        : [""]
  );

  const [loading, setLoading] = useState(false);

  const handleImageChange = (index: number, value: string) => {
    setImageUrls((previous) =>
      previous.map((image, i) => (i === index ? value : image))
    );
  };

  const addImageField = () => {
    if (imageUrls.length >= 5) {
      toast.error("You can add maximum 5 images.");
      return;
    }

    setImageUrls((previous) => [...previous, ""]);
  };

  const removeImageField = (index: number) => {
    setImageUrls((previous) => previous.filter((_, i) => i !== index));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const images = imageUrls
      .map((url) => url.trim())
      .filter(Boolean);

    const menuData = {
      itemName: itemName.trim(),
      category,
      description: description.trim(),
      price: Number(price),
      location: location.trim(),
    };

    if (
      !menuData.itemName ||
      !menuData.category ||
      !menuData.description ||
      !menuData.location ||
      price === "" ||
      !Number.isFinite(menuData.price) ||
      menuData.price <= 0
    ) {
      toast.error("Please fill in all fields correctly!");
      return;
    }

    if (images.length === 0) {
      toast.error("Please provide at least one image URL.");
      return;
    }

    if (images.some((url) => !/^https?:\/\/.+/i.test(url))) {
      toast.error("Please enter valid image URLs.");
      return;
    }

    try {
      setLoading(true);

      await onSubmit({
        ...menuData,
        images,
      });
    } catch (error) {
      console.error("Add Menu Error:", error);
      toast.error(
        error instanceof Error ? error.message : "Menu save failed!"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl rounded-2xl border border-orange-100 bg-white p-6 shadow-sm md:p-8">
      <div className="mb-6">
        <h2 className="text-xl font-extrabold text-[#292524]">
          {initialData ? "Edit Pizza" : "Add New Pizza"}
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          {initialData
            ? "Update the details of your menu item."
            : "Fill in the details to add a new item to your menu."}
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
            onChange={(event) => setItemName(event.target.value)}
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
              onChange={(event) => setCategory(event.target.value)}
              className={`${inputClass} bg-white`}
            >
              <option value="">Select Category</option>
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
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
              onChange={(event) => setPrice(event.target.value)}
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
            onChange={(event) => setDescription(event.target.value)}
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
            onChange={(event) => setLocation(event.target.value)}
            placeholder="Example: Dhanmondi, Dhaka"
            className={inputClass}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-bold text-[#292524]">
            Food Image URLs *
          </label>

          <div className="space-y-3">
            {imageUrls.map((url, index) => (
              <div key={index} className="flex gap-2">
                <input
                  type="url"
                  value={url}
                  onChange={(event) =>
                    handleImageChange(index, event.target.value)
                  }
                  placeholder="https://example.com/pizza.jpg"
                  className={inputClass}
                />

                {imageUrls.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeImageField(index)}
                    className="rounded-xl bg-red-50 px-4 font-bold text-red-600"
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
          </div>

          {imageUrls.length < 5 && (
            <button
              type="button"
              onClick={addImageField}
              className="mt-3 rounded-lg bg-orange-50 px-4 py-2 text-sm font-bold text-orange-700"
            >
              + Add Another Image
            </button>
          )}

          <p className="mt-2 text-xs text-gray-400">
            Add up to 5 direct image URLs.
          </p>
        </div>

        {imageUrls.some((url) => url.trim()) && (
          <div>
            <p className="mb-2 text-sm font-bold text-[#292524]">
              Image Preview
            </p>

            <div className="flex flex-wrap gap-3">
              {imageUrls
                .filter((url) => url.trim())
                .map((url, index) => (
                  <img
                    key={`${index}-${url}`}
                    src={url}
                    alt="Pizza preview"
                    className="h-28 w-36 rounded-xl border border-orange-100 object-cover"
                  />
                ))}
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-3 border-t border-gray-100 pt-6">
          <button
            type="submit"
            disabled={loading}
            className="rounded-xl bg-red-600 px-7 py-3 font-bold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading
              ? "Saving..."
              : initialData
                ? "Save Changes"
                : "+ Add Menu Item"}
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
