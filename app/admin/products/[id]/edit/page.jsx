// app/admin/products/[id]/edit/page.jsx
import ProductForm from "@/components/admin/ProductForm";
import { createClient } from "@/lib/utils/supabase/server";
import { notFound, redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { Suspense } from "react";
import { FiEdit3, FiArrowLeft } from "react-icons/fi";
import Link from "next/link";

// Loading component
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

async function EditProductForm({ productId }) {
  const supabase = createClient();

  try {
    // Fetch product and categories in parallel
    const [productResult, categoriesResult] = await Promise.all([
      supabase.from("products").select("*").eq("id", productId).single(),
      supabase.from("categories").select("id, name").order("name"),
    ]);

    if (productResult.error) {
      console.error("Error fetching product:", productResult.error);
      if (productResult.error.code === "PGRST116") {
        notFound();
      }
      throw new Error("Failed to load product data");
    }

    if (categoriesResult.error) {
      console.error("Error fetching categories:", categoriesResult.error);
      throw new Error("Failed to load categories");
    }

    const product = productResult.data;
    const categories = categoriesResult.data;

    // Server Action for updating product
    async function updateProductAction(formData) {
      "use server";

      try {
        const supabase = createClient();

        // Validate required fields
        if (!formData.name || !formData.price || !formData.category_id) {
          return {
            success: false,
            error: { message: "Please fill in all required fields." },
          };
        }

        // Remove id from formData to avoid issues
        const { id: formProductId, ...productData } = formData;

        // Ensure price is a number
        productData.price = parseFloat(productData.price);

        const { data, error } = await supabase
          .from("products")
          .update(productData)
          .eq("id", formProductId || productId)
          .select()
          .single();

        if (error) {
          console.error("Supabase error updating product:", error);
          return {
            success: false,
            error: { message: "Failed to update product. Please try again." },
          };
        }

        // Revalidate pages and redirect
        revalidatePath("/admin/products");
        revalidatePath(`/admin/products/${formProductId || productId}/edit`);
        redirect("/admin/products");
      } catch (error) {
        console.error("Unexpected error:", error);
        return {
          success: false,
          error: { message: "An unexpected error occurred." },
        };
      }
    }

    return (
      <ProductForm
        action={updateProductAction}
        initialData={product}
        categories={categories || []}
      />
    );
  } catch (error) {
    return (
      <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6">
        <h3 className="text-red-800 dark:text-red-400 font-semibold mb-2">
          Error Loading Product
        </h3>
        <p className="text-red-600 dark:text-red-300">
          {error.message || "Failed to load the product. Please try again."}
        </p>
        <Link
          href="/admin/products"
          className="inline-flex items-center gap-2 mt-4 text-sm text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-200"
        >
          <FiArrowLeft className="h-4 w-4" />
          Back to Products
        </Link>
      </div>
    );
  }
}

// ✅ FIX: Helper function to validate product ID (supports both UUID and integer)
function isValidProductId(id) {
  // Check if it's a valid UUID
  const uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

  // Check if it's a valid positive integer
  const integerRegex = /^\d+$/;

  return uuidRegex.test(id) || integerRegex.test(id);
}

export default async function EditProductPage({ params }) {
  const productId = params.id;

  // ✅ FIX: Updated validation to support both UUID and integer IDs
  if (!isValidProductId(productId)) {
    console.log(`Invalid product ID format: ${productId}`);
    notFound();
  }

  // ✅ FIX: Convert to number if it's an integer string (for database queries)
  const processedProductId = /^\d+$/.test(productId)
    ? parseInt(productId, 10)
    : productId;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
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
          <div className="p-2 bg-amber-100 dark:bg-amber-900/30 rounded-lg">
            <FiEdit3 className="h-6 w-6 text-amber-600 dark:text-amber-400" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Edit Product
            </h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">
              Update product information and settings
            </p>
          </div>
        </div>
      </div>

      {/* Form Container */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 lg:p-8">
        <Suspense fallback={<EditFormSkeleton />}>
          <EditProductForm productId={processedProductId} />
        </Suspense>
      </div>
    </div>
  );
}
