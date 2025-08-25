"use client";
import Link from "next/link";
import Image from "next/image";
import { FiHeart, FiShoppingCart, FiEye, FiStar, FiZap } from "react-icons/fi";
import { useState } from "react";
import { formatCurrency } from "@/lib/utils/formatters"; // <-- 1. IMPORT our new function

export default function ProductCard({ product }) {
  const [isLiked, setIsLiked] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    // Handle add to cart
    console.log("Added to cart:", product.name);
  };

  const handleToggleLike = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsLiked(!isLiked);
  };

  const handleQuickView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    // Handle quick view
    console.log("Quick view:", product.name);
  };

  const discountPercentage = Math.floor(Math.random() * 30) + 10; // Random discount 10-40%
  const originalPrice = (parseFloat(product.price) * 1.3).toFixed(2);
  const rating = 4.2 + Math.random() * 0.8; // Random rating 4.2-5.0

  return (
    <div className="group relative">
      {/* Main Card */}
      <div className="relative bg-white dark:bg-gray-900 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-500 border border-gray-100 dark:border-gray-800 hover:border-purple-200 dark:hover:border-purple-800 hover:-translate-y-2">
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700">
          {/* Badges */}
          <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
            <div className="px-3 py-1 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold rounded-full shadow-lg">
              -{discountPercentage}%
            </div>
            {Math.random() > 0.7 && (
              <div className="flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs font-bold rounded-full shadow-lg">
                <FiZap className="w-3 h-3" />
                Hot
              </div>
            )}
          </div>

          {/* Wishlist Button */}
          <button
            onClick={handleToggleLike}
            className={`absolute top-4 right-4 z-10 p-3 rounded-full backdrop-blur-xl border transition-all duration-300 ${
              isLiked
                ? "bg-red-500/90 border-red-300 text-white shadow-lg shadow-red-500/25"
                : "bg-white/90 dark:bg-gray-900/90 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:text-red-500"
            } hover:scale-110`}
          >
            <FiHeart className={`w-4 h-4 ${isLiked ? "fill-current" : ""}`} />
          </button>

          {/* Product Image */}
          {!imageError ? (
            <Image
              src={product.image || product.image_url}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-700"
              // ✅ FIX: Add the `sizes` prop to describe your responsive grid layout.
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-violet-100 to-purple-100 dark:from-violet-900/20 dark:to-purple-900/20">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-violet-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <span className="text-white font-bold text-xl">
                    {product.name?.charAt(0) || "P"}
                  </span>
                </div>
                <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">
                  {product.name}
                </p>
              </div>
            </div>
          )}
        </div>
        {/* Product Info */}
        <div className="p-6 space-y-4">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
            {product.name}
          </h3>
          <div className="flex items-center gap-2">
            <div className="flex items-center text-yellow-500">
              {[...Array(5)].map((_, i) => (
                <FiStar
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.floor(rating)
                      ? "fill-current"
                      : "text-gray-300 dark:text-gray-600"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {rating.toFixed(1)} ({Math.floor(Math.random() * 100)} reviews)
            </span>
          </div>
          <p className="text-xl font-bold text-gray-900 dark:text-gray-100">
            {formatCurrency(product.price, { compact: true })}{" "}
            {/* <-- 2. USE the function */}
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400 line-through">
            {formatCurrency(originalPrice, { compact: true })}{" "}
            {/* <-- 3. USE the function */}
          </p>
        </div>
      </div>
    </div>
  );
}
