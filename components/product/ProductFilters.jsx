// components/product/ProductFilters.jsx
"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils/helpers";

export default function ProductFilters({ categories }) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  // ✅ Logic updated to use category.id for filtering
  const handleFilterChange = (categoryId) => {
    const params = new URLSearchParams(searchParams);
    const currentCategoryId = params.get("categoryId");

    if (String(categoryId) === currentCategoryId || categoryId === null) {
      params.delete("categoryId");
    } else {
      params.set("categoryId", categoryId);
    }
    replace(`${pathname}?${params.toString()}`);
  };

  const activeCategoryId = searchParams.get("categoryId");

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        onClick={() => handleFilterChange(null)}
        className={cn(
          "px-4 py-2 text-sm font-medium rounded-full transition-colors",
          !activeCategoryId
            ? "bg-indigo-600 text-white"
            : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
        )}
      >
        All
      </button>
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => handleFilterChange(category.id)}
          className={cn(
            "px-4 py-2 text-sm font-medium rounded-full transition-colors",
            activeCategoryId === String(category.id)
              ? "bg-indigo-600 text-white"
              : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
          )}
        >
          {category.name}
        </button>
      ))}
    </div>
  );
}
