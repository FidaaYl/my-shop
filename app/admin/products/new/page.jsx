// app/admin/products/new/page.jsx
import { createClient } from "@/lib/utils/supabase/server";
import ProductForm from "@/components/admin/ProductForm";
import Link from "next/link";
import { FiPackage, FiArrowLeft } from "react-icons/fi";
import { Suspense } from "react";
// --- 1. IMPORT THE CENTRAL SERVER ACTION ---
import { addOrUpdateProductAction } from "@/lib/actions/product-actions";

function FormSkeleton() {
  return (
    <div className="animate-pulse space-y-6">
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4"></div>
      <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded"></div>
      <div className="h-32 bg-gray-200 dark:bg-gray-700 rounded"></div>
      <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded"></div>
    </div>
  );
}

// --- This component now ONLY fetches data ---
async function NewProductFormLoader() {
  const supabase = await createClient();
  const { data: categories, error } = await supabase
    .from("categories")
    .select("id, name");

  if (error) {
    console.error("Failed to fetch categories for form:", error.message);
    throw new Error("Failed to load categories");
  }

  return (
    <ProductForm
      // --- 2. PASS THE ACTION TO THE FORM ---
      action={addOrUpdateProductAction}
      categories={categories || []}
      initialData={null} // Explicitly pass null for a new product
    />
  );
}

// --- Main Page Component (Simplified) ---
export default function NewProductPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <Link
            href="/admin/products"
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
          >
            <FiArrowLeft className="h-4 w-4" />
            Back to Products
          </Link>
        </div>
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
            <FiPackage className="h-6 w-6 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Add New Product
            </h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">
              Create a new product for your store
            </p>
          </div>
        </div>
      </div>
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 lg:p-8">
        <Suspense fallback={<FormSkeleton />}>
          <NewProductFormLoader />
        </Suspense>
      </div>
    </div>
  );
}
