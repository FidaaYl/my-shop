// components/layout/NavbarActions.jsx
"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import {
  FiSun,
  FiMoon,
  FiShoppingCart,
  FiMenu,
  FiX,
  FiUser,
  FiLogOut, // <-- Added for the logout button
} from "react-icons/fi";
import { useEffect, useState, useRef } from "react";
import { useCart } from "@/contexts/CartContext";
import CartModal from "../cart/CartModal";
import { createClient } from "@/lib/utils/supabase/client";
import { useRouter } from "next/navigation";

export function NavbarActions() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { cartCount } = useCart();
  const cartRef = useRef(null);
  const router = useRouter();

  // --- AUTH LOGIC ---
  const [user, setUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true); // <-- Added for better loading state
  const supabase = createClient();

  useEffect(() => {
    setMounted(true); // Handles theme mounting

    // --- REFINED AUTH EFFECT ---
    const checkUserSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      setUser(session?.user ?? null);
      setLoadingUser(false);
    };

    checkUserSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription?.unsubscribe();
  }, [supabase.auth]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (cartRef.current && !cartRef.current.contains(event.target)) {
        setIsCartOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [cartRef]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setIsMenuOpen(false); // Close mobile menu on logout
    router.push("/"); // Navigate home
    router.refresh(); // Force a server-side refresh to clear user state everywhere
  };

  // Renders a placeholder for all actions until theme and user are loaded
  if (!mounted || loadingUser) {
    return (
      <div className="flex items-center space-x-2 animate-pulse">
        <div className="w-[44px] h-[44px] p-3 rounded-xl bg-gray-200 dark:bg-gray-800"></div>
        <div className="w-[44px] h-[44px] p-3 rounded-xl bg-gray-200 dark:bg-gray-800"></div>
        <div className="hidden sm:block w-[100px] h-[44px] rounded-xl bg-gray-200 dark:bg-gray-800"></div>
        <div className="lg:hidden w-[44px] h-[44px] p-3 rounded-xl bg-gray-200 dark:bg-gray-800"></div>
      </div>
    );
  }

  return (
    <div className="relative" ref={cartRef}>
      <div className="flex items-center space-x-2">
        {/* --- Theme and Cart Buttons (Unchanged) --- */}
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
          onClick={() => setIsCartOpen((prev) => !prev)}
          className="relative p-3 rounded-xl bg-gray-100/80 dark:bg-gray-800/80 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-300 group"
        >
          <FiShoppingCart className="w-5 h-5 text-gray-700 dark:text-gray-300 group-hover:text-purple-600" />
          {cartCount > 0 && (
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-xs font-bold rounded-full flex items-center justify-center shadow-lg">
              {cartCount}
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-purple-600 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity blur-lg"></div>
        </button>

        {/* --- ⭐️ UPDATED AUTH SECTION ⭐️ --- */}
        <div className="hidden sm:flex items-center gap-2">
          {user ? (
            // User is LOGGED IN
            <>
              <Link
                href="/dashboard/account"
                className="p-3 rounded-xl bg-gray-100/80 dark:bg-gray-800/80 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                title="My Account"
              >
                <FiUser className="w-5 h-5" />
              </Link>
              <button
                onClick={handleSignOut}
                className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-xl text-red-600 dark:text-red-400 bg-red-100/80 dark:bg-red-900/50 hover:bg-red-200/80 dark:hover:bg-red-900 transition-colors"
                title="Sign Out"
              >
                <FiLogOut className="w-5 h-5" />
              </button>
            </>
          ) : (
            // User is LOGGED OUT
            <>
              <Link href="/login">
                <button className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700/50">
                  Sign In
                </button>
              </Link>
              <Link href="/register">
                <button className="px-4 py-2 text-sm font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 shadow-sm">
                  Sign Up
                </button>
              </Link>
            </>
          )}
        </div>

        {/* --- Mobile Menu Button (Unchanged) --- */}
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

      {/* --- Mobile Menu Content (Unchanged) --- */}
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
                className="group flex items-center py-4 px-4 rounded-2xl text-lg font-medium text-gray-700 dark:text-gray-300"
              >
                Home
              </Link>
              <Link
                href="/products"
                onClick={() => setIsMenuOpen(false)}
                className="group flex items-center py-4 px-4 rounded-2xl text-lg font-medium text-gray-700 dark:text-gray-300"
              >
                Products
              </Link>
              <Link
                href="/categories"
                onClick={() => setIsMenuOpen(false)}
                className="group flex items-center py-4 px-4 rounded-2xl text-lg font-medium text-gray-700 dark:text-gray-300"
              >
                Categories
              </Link>
              <Link
                href="/about"
                onClick={() => setIsMenuOpen(false)}
                className="group flex items-center py-4 px-4 rounded-2xl text-lg font-medium text-gray-700 dark:text-gray-300"
              >
                About
              </Link>
            </nav>
            <div className="mt-12 space-y-4 border-t border-gray-200 dark:border-gray-700 pt-6">
              {user ? (
                <div className="space-y-4">
                  <Link
                    href="/dashboard/account"
                    onClick={() => setIsMenuOpen(false)}
                    className="w-full text-left py-4 px-4 font-semibold rounded-2xl bg-gray-100 dark:bg-gray-800"
                  >
                    My Account
                  </Link>
                  <button
                    onClick={handleSignOut}
                    className="w-full text-left py-4 px-4 font-semibold rounded-2xl bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300"
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <>
                  <Link href="/login" onClick={() => setIsMenuOpen(false)}>
                    <button className="w-full py-4 bg-gradient-to-r from-violet-600 to-purple-600 text-white font-semibold rounded-2xl">
                      Sign In
                    </button>
                  </Link>
                  <Link href="/register" onClick={() => setIsMenuOpen(false)}>
                    <button className="w-full py-4 border-2 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-semibold rounded-2xl">
                      Create Account
                    </button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
