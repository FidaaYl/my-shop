"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import Link from "next/link";
import TiltProductCard from "@/components/TiltProductCard";

// ✅ Initialize Supabase client (make sure env vars are set in .env.local)
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export default function CategoryDetailPage() {
  const { id } = useParams(); // category id from the URL
  const [category, setCategory] = useState(null);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function fetchCategoryAndProducts() {
      // fetch category
      const { data: catData } = await supabase
        .from("categories")
        .select("*")
        .eq("id", id)
        .single();

      setCategory(catData);

      // fetch products belonging to this category
      const { data: prodData, error } = await supabase
        .from("products")
        .select("*")
        .eq("category_id", id);

      if (error) {
        console.error("Error fetching products:", error.message);
      } else {
        setProducts(prodData);
      }
    }

    if (id) fetchCategoryAndProducts();
  }, [id]);

  if (!category) return <p className="text-center py-10">Loading...</p>;

  return (
    <section className="py-20 px-6">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-gray-900 dark:text-white mb-4">
          {category.name}
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Explore our {category.name} collection
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
        {products.map((product, index) => (
          <div
                             key={product.id}
                             className="animate-fade-in-up"
                             style={{ animationDelay: `${index * 0.15}s` }}
                           >
                             <TiltProductCard product={product} />
                           </div>
        ))}
      </div>
    </section>
  );
}
