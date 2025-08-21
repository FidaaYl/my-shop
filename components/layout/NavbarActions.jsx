// components/layout/NavbarActions.jsx
"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { FiSun, FiMoon, FiShoppingCart, FiMenu, FiX } from "react-icons/fi";
import { useEffect, useState, useRef } from "react";
import { useCart } from "@/contexts/CartContext";
import CartModal from "../cart/CartModal"; // Import the new CartModal

export function NavbarActions() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { cartCount } = useCart();
  const cartRef = useRef(null);

  useEffect(() => setMounted(true), []);

  // Effect to close modal on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (cartRef.current && !cartRef.current.contains(event.target)) {
        setIsCartOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [cartRef]);

  if (!mounted) {
    // Render a pixel-perfect placeholder to prevent hydration mismatch and layout shift
    return (
      <div className="flex items-center space-x-2">
        <div className="w-[44px] h-[44px] p-3 rounded-xl bg-gray-100/80 dark:bg-gray-800/80"></div>
        <div className="w-[44px] h-[44px] p-3 rounded-xl bg-gray-100/80 dark:bg-gray-800/80"></div>
        <div className="lg:hidden w-[44px] h-[44px] p-3 rounded-xl bg-gray-100/80 dark:bg-gray-800/80"></div>
      </div>
    );
  }

  return (
    // The relative container is essential for positioning the CartModal
    <div className="relative" ref={cartRef}>
      <div className="flex items-center space-x-2">
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="relative p-3 rounded-xl bg-gray-100/80 dark:bg-gray-800/80 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-300 group"
          aria-label="Toggle theme"
        >
          <div className="relative w-5 h-5">
            <FiSun
              className={`absolute inset-0 transition-all duration-500 ${
                theme === "light" ? "rotate-0 scale-100" : "-rotate-90 scale-0"
              }`}
            />
            <FiMoon
              className={`absolute inset-0 transition-all duration-500 ${
                theme === "dark" ? "rotate-0 scale-100" : "rotate-90 scale-0"
              }`}
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-purple-600 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity blur-lg"></div>
        </button>

        <button
          onClick={() => setIsCartOpen((prev) => !prev)} // Toggles the cart modal
          className="relative p-3 rounded-xl bg-gray-100/80 dark:bg-gray-800/80 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-300 group"
        >
          <FiShoppingCart className="w-5 h-5 text-gray-700 dark:text-gray-300 group-hover:text-purple-600" />
          {cartCount > 0 && (
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-xs font-bold rounded-full flex items-center justify-center shadow-lg animate-pulse">
              {cartCount}
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-purple-600 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity blur-lg"></div>
        </button>

        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden relative p-3 rounded-xl bg-gray-100/80 dark:bg-gray-800/80 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-300"
        >
          <div className="w-5 h-5 relative">
            <FiMenu
              className={`absolute inset-0 transition-all duration-300 ${
                isMenuOpen ? "rotate-180 opacity-0" : "rotate-0 opacity-100"
              }`}
            />
            <FiX
              className={`absolute inset-0 transition-all duration-300 ${
                isMenuOpen ? "rotate-0 opacity-100" : "rotate-180 opacity-0"
              }`}
            />
          </div>
        </button>
      </div>

      <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

      {/* Your mobile menu UI, unchanged */}
      <div
        className={`lg:hidden fixed inset-0 z-40 transition-all duration-500 ${
          isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        <div
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={() => setIsMenuOpen(false)}
        ></div>
        <div
          className={`absolute top-0 right-0 w-80 h-full bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl shadow-2xl transform transition-transform duration-500 ${
            isMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="p-6 pt-24">
            <nav className="space-y-2">
              <Link
                href="/"
                onClick={() => setIsMenuOpen(false)}
                className="group flex items-center py-4 px-4 rounded-2xl text-lg font-medium"
              >
                Home
              </Link>
              <Link
                href="/products"
                onClick={() => setIsMenuOpen(false)}
                className="group flex items-center py-4 px-4 rounded-2xl text-lg font-medium"
              >
                Products
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
}
