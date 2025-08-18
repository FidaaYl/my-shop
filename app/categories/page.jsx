// app/categories/page.jsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { createClient } from "@supabase/supabase-js";

// ✅ Initialize Supabase client (make sure env vars are set in .env.local)
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    async function fetchCategories() {
      const { data, error } = await supabase.from("categories").select("*");
      if (error) {
        console.error("Error fetching categories:", error.message);
      } else {
        setCategories(data);
      }
    }

    fetchCategories();
  }, []);

  return (
    <section className="relative py-32 bg-gradient-to-br from-violet-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900 overflow-hidden">
      {/* Floating Orbs */}
      <div className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-r from-violet-400/20 to-purple-600/20 rounded-full filter blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-pink-400/15 to-rose-600/25 rounded-full filter blur-3xl animate-float-delayed"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20">
          <h1 className="text-6xl md:text-8xl font-black text-gray-900 dark:text-white mb-4 leading-tight">
            <span className="block text-transparent bg-gradient-to-r from-violet-600 via-purple-600 via-pink-600 to-rose-600 bg-clip-text animate-gradient-xy bg-[length:400%_400%]">
              Categories
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Explore our curated collection of categories and find products that
            inspire your lifestyle.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {categories.map((category) => (
            <Link
              href={`/categories/${category.id}`}
              key={category.id}
              className="group relative rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500"
            >
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                  {category.name} <FiArrowRight className="w-5 h-5" />
                </h2>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
