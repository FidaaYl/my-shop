// app/(shop)/products/page.jsx
import Link from "next/link";
import { productService } from "@/lib/services/product.service"; // Use the new service
import TiltProductCard from "@/components/product/TiltProductCard";

export default async function ProductsPage() {
  const products = await productService.getAllProducts();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-black text-gray-900 dark:text-white mb-12 text-center">
          All Products
        </h1>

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
            No products found.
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
