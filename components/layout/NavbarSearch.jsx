// components/layout/NavbarSearch.jsx
"use client";

import { useRouter } from "next/navigation";
import { FiSearch } from "react-icons/fi";

export default function NavbarSearch() {
  const router = useRouter();

  const handleSearch = (event) => {
    // Only submit the search when the user presses Enter
    if (event.key === "Enter") {
      const query = event.target.value;
      if (query) {
        router.push(`/products?query=${encodeURIComponent(query)}`);
      } else {
        router.push("/products");
      }
    }
  };

  return (
    <div className="relative w-full group">
      <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
      <input
        type="text"
        placeholder="Search products..."
        onKeyDown={handleSearch}
        className="w-full pl-12 pr-4 py-3 bg-gray-100/80 dark:bg-gray-800/80 border-0 rounded-2xl text-sm"
      />
    </div>
  );
}
