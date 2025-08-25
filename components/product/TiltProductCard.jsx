// components/product/TiltProductCard.jsx
"use client";
import Tilt from "react-parallax-tilt";
import Link from "next/link";
import {
  FiShoppingCart,
  FiHeart,
  FiEye,
  FiStar,
  FiZap,
  FiTrendingUp,
} from "react-icons/fi";
import { useState, useEffect } from "react";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";
import { useWishlist } from "@/contexts/WishlistContext"; // ✅ Import the new wishlist hook

import { createClient } from "@/lib/utils/supabase/client";
import { formatCurrency } from "@/lib/utils/formatters";
export default function TiltProductCard({ product }) {
  const router = useRouter();
  const [isLiked, setIsLiked] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const { addToCart } = useCart();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist(); // ✅ Get wishlist functions
  const [user, setUser] = useState(null);

  // ✅ FIX: Use state for all values that depend on Math.random()
  const [uiState, setUiState] = useState({
    discountPercentage: 0,
    originalPrice: product.price,
    rating: 0,
    reviewCount: 0,
    isPopular: false,
    isTrending: false,
  });

  // ✅ FIX: This effect runs ONLY on the client, AFTER the initial render,
  // preventing the server-client mismatch.
  useEffect(() => {
    const supabase = createClient();
    const getUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setUser(user);
    };
    getUser();
    setUiState({
      discountPercentage: Math.floor(Math.random() * 30) + 10,
      originalPrice: (parseFloat(product.price) * 1.4).toFixed(2),
      rating: 4.1 + Math.random() * 0.9,
      reviewCount: Math.floor(Math.random() * 500) + 100,
      isPopular: Math.random() > 0.6,
      isTrending: Math.random() > 0.7,
    });
  }, [product.price]); // Re-run if the product prop ever changes
  const isWishlisted = isInWishlist(product.id);

  const handleToggleLike = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      toast.error("Please sign in to add items to your wishlist.");

      router.push("/login");
      return;
    }
    if (isWishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product.id);
    }
  };

  const handleCartClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    toast.success(`${product.name} has been added to your cart.`);
  };

  const handleQuickView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    router.push(`/products/${product.id}`);
  };

  return (
    <Tilt
      className="group relative h-full"
      tiltMaxAngleX={8}
      tiltMaxAngleY={8}
      perspective={1000}
      glareEnable={true}
      glareMaxOpacity={0.15}
      glareColor="rgba(139, 92, 246, 0.3)"
      glarePosition="all"
      glareBorderRadius="24px"
      scale={1.02}
      transitionSpeed={2000}
    >
      <Link href={`/products/${product.id}`} className="block h-full">
        <div className="relative h-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/20 dark:border-gray-800/50 shadow-xl group-hover:shadow-3xl transition-all duration-700 hover:border-purple-300 dark:hover:border-purple-700">
          <div className="absolute inset-0 bg-gradient-to-br from-violet-50/50 via-transparent to-purple-50/50 dark:from-violet-950/20 dark:to-purple-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="relative aspect-square overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-gray-100 via-gray-50 to-white dark:from-gray-800 dark:via-gray-700 dark:to-gray-600"></div>
            <div className="absolute inset-0">
              <div className="absolute top-6 left-6 w-3 h-3 bg-gradient-to-r from-violet-400 to-purple-500 rounded-full opacity-60 animate-pulse"></div>
              <div className="absolute bottom-8 right-8 w-2 h-2 bg-gradient-to-r from-pink-400 to-rose-500 rounded-full opacity-40 animate-pulse delay-1000"></div>
            </div>
            <div className="absolute top-4 left-4 z-20 flex flex-col gap-2">
              {uiState.isTrending && (
                <div className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xs font-bold rounded-full shadow-lg animate-pulse">
                  <FiTrendingUp className="w-3 h-3" /> Trending
                </div>
              )}
              <div className="px-3 py-1.5 bg-gradient-to-r from-red-500 via-pink-500 to-rose-500 text-white text-xs font-black rounded-full shadow-xl shadow-red-500/30">
                -{uiState.discountPercentage}%
              </div>
              {uiState.isPopular && (
                <div className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 text-white text-xs font-bold rounded-full shadow-lg">
                  <FiZap className="w-3 h-3" /> Popular
                </div>
              )}
            </div>

            <button
              onClick={handleToggleLike}
              className={`absolute top-4 right-4 z-20 p-3 rounded-2xl backdrop-blur-2xl border transition-all duration-500 hover:scale-125 ${
                isWishlisted // Use the state variable `isWishlisted` here
                  ? "bg-gradient-to-r from-red-500 to-pink-500 border-red-300 text-white shadow-xl shadow-red-500/40 animate-pulse"
                  : "bg-white/90 dark:bg-gray-900/90 border-gray-200/50 dark:border-gray-700/50 text-gray-600 dark:text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/50"
              }`}
            >
              <FiHeart
                className={`w-5 h-5 transition-all duration-300 ${
                  isWishlisted ? "fill-current" : ""
                }`}
              />
            </button>
            <div className="relative w-full h-full">
              {!imageLoaded && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-violet-500 to-purple-500 rounded-3xl flex items-center justify-center animate-pulse">
                    <span className="text-white font-bold text-2xl">
                      {product.name?.charAt(0) || "P"}
                    </span>
                  </div>
                </div>
              )}
              <img
                src={product.image_url}
                alt={product.name}
                className={`w-full h-full object-cover transition-all duration-1000 group-hover:scale-125 group-hover:rotate-2 ${
                  imageLoaded ? "opacity-100" : "opacity-0"
                }`}
                onLoad={() => setImageLoaded(true)}
                style={{ filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.1))" }}
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 z-10">
              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex gap-3">
                  <button
                    onClick={handleQuickView}
                    className="flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-white/95 dark:bg-gray-900/95 backdrop-blur-2xl text-gray-900 dark:text-white font-semibold rounded-xl hover:bg-white dark:hover:bg-gray-800 transition-all duration-300 hover:scale-105 shadow-xl"
                  >
                    <FiEye className="w-4 h-4" /> View
                  </button>
                  <button
                    onClick={handleCartClick}
                    className="px-4 py-3 bg-white/95 dark:bg-gray-900/95 backdrop-blur-2xl text-gray-900 dark:text-white font-semibold rounded-xl hover:bg-white dark:hover:bg-gray-800 transition-all duration-300 hover:scale-105 shadow-xl"
                  >
                    <FiShoppingCart className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="relative p-6 bg-gradient-to-br from-white/50 to-gray-50/50 dark:from-gray-900/50 dark:to-gray-800/50 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-transparent bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text uppercase tracking-widest">
                {product.category || "Premium"}
              </span>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-gradient-to-r from-emerald-400 to-green-500 rounded-full animate-pulse"></div>
                <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                  Available
                </span>
              </div>
            </div>
            <h3 className="text-lg font-black text-gray-900 dark:text-white mb-3 line-clamp-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-violet-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all duration-500 leading-tight">
              {product.name}
            </h3>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <FiStar
                    key={i}
                    className={`w-4 h-4 transition-all duration-300 ${
                      i < Math.floor(uiState.rating)
                        ? "text-amber-400 fill-amber-400 drop-shadow-sm"
                        : "text-gray-300 dark:text-gray-600"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                {uiState.rating > 0 && uiState.rating.toFixed(1)}
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                ({uiState.reviewCount})
              </span>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-2xl font-black text-transparent bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-200 bg-clip-text">
                  {formatCurrency(product.price, { compact: true })}{" "}
                </span>
                <span className="text-sm text-gray-500 line-through decoration-2">
                  {formatCurrency(uiState.originalPrice, { compact: true })}
                </span>
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/30 px-2 py-1 rounded-full">
                  Save{" "}
                  {formatCurrency(uiState.originalPrice - product.price, {
                    compact: true,
                  })}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-purple-600 dark:text-purple-400">
                  <div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div>
                  <span className="font-medium">Free shipping</span>
                </div>
                <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                  <span className="font-medium">2-day delivery</span>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 rounded-3xl opacity-0 group-hover:opacity-30 blur-2xl transition-all duration-700 -z-10"></div>
          <div className="absolute -inset-2 bg-gradient-to-r from-cyan-400 via-violet-500 to-purple-600 rounded-3xl opacity-0 group-hover:opacity-10 blur-3xl transition-all duration-1000 -z-20"></div>
        </div>
      </Link>
    </Tilt>
  );
}
import { useRouter } from "next/navigation";
