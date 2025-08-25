// app/(dashboard)/wishlist/page.jsx
"use client";

import { useWishlist } from "@/contexts/WishlistContext";
import TiltProductCard from "@/components/product/TiltProductCard";
import Link from "next/link";
import { FiHeart, FiLoader } from "react-icons/fi";
import { Button } from "@/components/common/Button";

export default function WishlistPage() {
  const { wishlistItems, isLoading } = useWishlist();

  // Show a loading state while the wishlist is being fetched from the database
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center text-center p-12 bg-white dark:bg-gray-800 rounded-lg shadow-md">
        <FiLoader className="w-10 h-10 text-indigo-500 animate-spin mb-4" />
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Loading Your Wishlist...
        </h2>
        <p className="text-gray-500 dark:text-gray-400">
          Please wait a moment.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
        My Wishlist
      </h1>

      {wishlistItems.length === 0 ? (
        <div className="text-center py-16">
          <FiHeart className="mx-auto h-16 w-16 text-gray-300 dark:text-gray-600 mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
            Your wishlist is empty
          </h3>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Click the heart icon on any product to save it for later.
          </p>
          <div className="mt-6">
            <Link href="/products">
              <Button>Explore Products</Button>
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {wishlistItems.map((item) => (
            <div
              key={item.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${item.index * 0.1}s` }}
            >
              {/* We reuse the beautiful TiltProductCard to display the items */}
              <TiltProductCard product={item.products} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
