// app/admin/products/[id]/edit/page.jsx
import ProductForm from "@/components/admin/ProductForm";
import { createClient } from "@/lib/utils/supabase/server";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { FiEdit3, FiArrowLeft } from "react-icons/fi";
import Link from "next/link";
// --- 1. IMPORT THE CENTRAL SERVER ACTION ---
import { addOrUpdateProductAction } from "@/lib/actions/product-actions";

function EditFormSkeleton() {
  return (
    <div className="animate-pulse space-y-6">
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/3"></div>
      <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded"></div>
      <div className="h-32 bg-gray-200 dark:bg-gray-700 rounded"></div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded"></div>
        <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded"></div>
      </div>
    </div>
  );
}

// --- This component now ONLY fetches data ---
async function EditProductFormLoader({ productId }) {
  const supabase = await createClient();

  const { data: product, error: productError } = await supabase
    .from("products")
    .select("*")
    .eq("id", productId)
    .single();

  if (productError) {
    console.error("Failed to fetch product for editing:", productError.message);
    notFound();
  }

  const { data: categories, error: categoriesError } = await supabase
    .from("categories")
    .select("id, name")
    .order("name");

  if (categoriesError) {
    console.error(
      "Failed to fetch categories for form:",
      categoriesError.message
    );
    // Render an error state or throw, depending on desired behavior
    throw new Error("Failed to load categories");
  }

  return (
    <ProductForm
      // --- 2. PASS THE ACTION TO THE FORM ---
      action={addOrUpdateProductAction}
      initialData={product}
      categories={categories || []}
    />
  );
}

// --- Main Page Component (Simplified) ---
export default async function EditProductPage({ params }) {
  const { id: productId } = params;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-4">
          <FiEdit3 className="h-8 w-8 text-amber-500" />
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Edit Product
          </h1>
        </div>
        <Link
          href="/admin/products"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
        >
          <FiArrowLeft className="h-4 w-4" />
          Back to Products
        </Link>
      </div>
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 lg:p-8">
        <Suspense fallback={<EditFormSkeleton />}>
          <EditProductFormLoader productId={productId} />
        </Suspense>
      </div>
    </div>
  );
}
