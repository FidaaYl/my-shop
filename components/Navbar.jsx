// components/Navbar.jsx
"use client";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => setMounted(true), []);

  return (
    <header className="sticky top-4 z-50 mx-auto max-w-5xl">
      <nav className="mx-4 rounded-lg bg-white/70 backdrop-blur-lg dark:bg-gray-800/70 shadow-lg ring-1 ring-black/5">
        <div className="flex h-16 items-center justify-between px-6">
          <Link
            href="/"
            className="text-xl font-bold text-gray-900 dark:text-white"
          >
            AURA
          </Link>
          <div className="hidden md:flex items-center space-x-6 text-sm font-medium text-gray-700 dark:text-gray-300">
            <Link href="#products" className="transition hover:text-indigo-500">
              Products
            </Link>
            <Link
              href="#categories"
              className="transition hover:text-indigo-500"
            >
              Categories
            </Link>
          </div>
          <div className="flex items-center">
            {mounted && (
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="p-2 rounded-full transition-colors hover:bg-gray-200 dark:hover:bg-gray-700"
              >
                {theme === "light" ? "🌙" : "☀️"}
              </button>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
