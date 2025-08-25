// app/(shop)/categories/[id]/page.jsx

import TiltProductCard from "@/components/product/TiltProductCard";
import { notFound } from "next/navigation";
import { categoryService } from "@/lib/services/category.service"; // Use our new service

export default async function CategoryDetailPage({ params }) {
  const awaitedParams = await params;
  const { id: categoryId } = awaitedParams;

  // Fetch category details and its products concurrently for better performance
  // ✅ FIX: Use the correct variable name `categoryId` instead of `id`.
  const [category, products] = await Promise.all([
    categoryService.getCategoryById(categoryId),
    categoryService.getProductsByCategoryId(categoryId),
  ]);

  // If the category itself doesn't exist, show a 404 page
  if (!category) {
    notFound();
  }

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
        {products && products.length > 0 ? (
          products.map((product, index) => (
            <div
              key={product.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <TiltProductCard product={product} />
            </div>
          ))
        ) : (
          <p className="col-span-full text-center text-gray-600 dark:text-gray-400">
            There are no products in this category yet.
          </p>
        )}
      </div>
    </section>
  );
}
