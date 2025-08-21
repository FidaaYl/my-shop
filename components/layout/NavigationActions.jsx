// components/layout/NavbarActions.jsx
"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import {
  FiSun,
  FiMoon,
  FiShoppingCart,
  FiSearch,
  FiMenu,
  FiX,
} from "react-icons/fi";
import { useEffect, useState } from "react";
import { useCart } from "@/contexts/CartContext";
import CartSidebar from "../cart/CartSidebar";

export function NavbarActions() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { cartCount } = useCart();

  useEffect(() => setMounted(true), []);

  return (
    <>
      <div className="flex items-center space-x-2">
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="relative p-3 rounded-xl bg-gray-100/80 dark:bg-gray-800/80"
          aria-label="Toggle theme"
        >
          {mounted && (
            <div className="relative w-5 h-5">
              <FiSun
                className={`absolute inset-0 transition-all duration-500 ${
                  theme === "dark"
                    ? "opacity-0 -rotate-90"
                    : "opacity-100 rotate-0"
                }`}
              />
              <FiMoon
                className={`absolute inset-0 transition-all duration-500 ${
                  theme === "dark"
                    ? "opacity-100 rotate-0"
                    : "opacity-0 rotate-90"
                }`}
              />
            </div>
          )}
        </button>

        <button
          onClick={() => setIsCartOpen(true)}
          className="relative p-3 rounded-xl bg-gray-100/80 dark:bg-gray-800/80"
        >
          <FiShoppingCart className="w-5 h-5" />
          {cartCount > 0 && (
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-xs font-bold rounded-full flex items-center justify-center shadow-lg">
              {cartCount}
            </div>
          )}
        </button>

        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden relative p-3 rounded-xl bg-gray-100/80 dark:bg-gray-800/80"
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

      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

      {/* Your mobile menu UI */}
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
    </>
  );
}
