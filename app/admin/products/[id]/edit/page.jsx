// app/admin/products/[id]/edit/page.jsx
import ProductForm from "@/components/admin/ProductForm";
import { createClient } from "@/lib/utils/supabase/server";
import { notFound, redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { Suspense } from "react";
import { FiEdit3, FiArrowLeft } from "react-icons/fi";
import Link from "next/link";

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
  const supabase = await createClient();

  try {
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

    async function updateProductAction(formData) {
      "use server";

      const supabase = await createClient();
      const formProductId = formData.get("id")?.toString().trim() || productId;

      try {
        const name = formData.get("name")?.toString().trim();
        const description =
          formData.get("description")?.toString().trim() || "";
        const price = formData.get("price")?.toString().trim();
        const image_url = formData.get("image_url")?.toString().trim() || "";
        const status = formData.get("status")?.toString().trim() || "draft";
        const category_id = formData.get("category_id")?.toString().trim();

        const missingFields = [];
        if (!name) missingFields.push("name");
        if (!price) missingFields.push("price");
        if (!category_id) missingFields.push("category_id");

        if (missingFields.length > 0) {
          throw new Error(
            `Missing required fields: ${missingFields.join(", ")}`
          );
        }

        const parsedPrice = parseFloat(price);
        if (isNaN(parsedPrice) || parsedPrice < 0) {
          throw new Error("Please enter a valid price (0 or greater).");
        }

        let parsedCategoryId = /^\d+$/.test(category_id)
          ? parseInt(category_id, 10)
          : category_id;

        // ✅ FIX: Remove `updated_at`. The database should handle this automatically.
        const updateData = {
          name,
          description,
          price: parsedPrice,
          image_url,
          status,
          category_id: parsedCategoryId,
          // ❌ REMOVED: updated_at: new Date().toISOString(),
        };

        console.log("Update data:", updateData);
        console.log("Updating product ID:", formProductId);

        const { data, error } = await supabase
          .from("products")
          .update(updateData)
          .eq("id", formProductId)
          .select()
          .single();

        if (error) {
          console.error("Supabase error updating product:", error);
          throw new Error(`Failed to update product: ${error.message}`);
        }

        console.log("Product updated successfully:", data);
      } catch (error) {
        console.error("Error in updateProductAction:", error);
        // Let the form handle displaying the error message
        return { error: error.message || "An unexpected error occurred." };
      }

      // ✅ FIX: Redirect and revalidate *after* the try...catch block
      revalidatePath("/admin/products");
      revalidatePath(`/admin/products/${formProductId}/edit`);
      redirect("/admin/products");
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

function isValidProductId(id) {
  const uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  const integerRegex = /^\d+$/;
  return uuidRegex.test(id) || integerRegex.test(id);
}

export default async function EditProductPage({ params }) {
  const { id: productId } = await params;

  if (!isValidProductId(productId)) {
    console.log(`Invalid product ID format: ${productId}`);
    notFound();
  }

  const processedProductId = /^\d+$/.test(productId)
    ? parseInt(productId, 10)
    : productId;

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
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 lg:p-8">
        <Suspense fallback={<EditFormSkeleton />}>
          <EditProductForm productId={processedProductId} />
        </Suspense>
      </div>
    </div>
  );
}
