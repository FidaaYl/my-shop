// app/(shop)/products/page.jsx

import Link from "next/link";
import TiltProductCard from "@/components/product/TiltProductCard";
import ProductFilters from "@/components/product/ProductFilters";
import { productService } from "@/lib/services/product.service.js";
import { categoryService } from "@/lib/services/category.service.js";
import NavbarSearch from "@/components/layout/NavbarSearch"; // Assuming this is where you want the search

export default async function ProductsPage({ searchParams }) {
  // ✅ FIX: Extract search params here before passing to the service
  const awaitedSearchParams = await searchParams;
  const query = awaitedSearchParams.query || "";
  const categoryId = awaitedSearchParams.categoryId || "";

  const [categories, products] = await Promise.all([
    categoryService.getAllCategories(),
    productService.getAllProducts({ query, categoryId }), // Pass clean variables
  ]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-black text-gray-900 dark:text-white mb-12 text-center">
          All Products
        </h1>

        {/* Keeping your original UI request: NO search bar here, filters only */}
        <div className="mb-12 flex justify-center">
          <ProductFilters categories={categories} />
        </div>

        {products && products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product, index) => (
              <div
                key={product.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <TiltProductCard product={product} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 text-gray-600 dark:text-gray-400">
            <h3 className="text-xl font-bold mb-2">No Products Found</h3>
            <p>
              Try adjusting your filters to see everything we have to offer.
            </p>
          </div>
        )}

        <div className="text-center mt-16">
          <Link
            href="/"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 text-white font-bold rounded-3xl"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
