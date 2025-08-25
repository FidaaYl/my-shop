// app/admin/products/new/page.jsx
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { storageService } from "@/lib/services/storage.service";
import ProductForm from "@/components/admin/ProductForm";
import Link from "next/link";
import { FiPackage, FiArrowLeft } from "react-icons/fi";
import { Suspense } from "react";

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

async function createProductAction(formData) {
  "use server";

  const cookieStore = await cookies();
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch (error) {
            console.warn("Cookie setAll failed:", error.message);
          }
        },
      },
    }
  );

  try {
    const rawData = {
      name: formData.get("name"),
      description: formData.get("description"),
      price: parseFloat(formData.get("price")),
      image_url: formData.get("image_url"),
      category_id: parseInt(formData.get("category_id")),
      status: formData.get("status"),
    };

    // Validate required fields
    if (!rawData.name || !rawData.price || !rawData.category_id) {
      const errorMessage = "Name, price, and category are required.";
      console.error(errorMessage);
      // ✅ FIX: Return an error object instead of throwing
      return { error: errorMessage };
    }

    console.log("Inserting product:", rawData);

    const { data, error } = await supabase
      .from("products")
      .insert([rawData])
      .select();

    if (error) {
      console.error("Supabase insert error:", error);
      // ✅ FIX: Return a user-friendly error object
      return { error: `Failed to create product: ${error.message}` };
    }

    console.log("Product created successfully:", data);
  } catch (err) {
    // This now only catches unexpected errors like parsing failures
    console.error("Unexpected error in createProductAction:", err);
    return { error: "An unexpected server error occurred." };
  }

  // ✅ FIX: Redirect and revalidate *after* the try...catch block
  // This prevents the 'NEXT_REDIRECT' error from being caught.
  revalidatePath("/admin/products");
  redirect("/admin/products");
}
async function NewProductForm() {
  try {
    const cookieStore = await cookies();
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
      {
        cookies: {
          getAll() {
            return cookieStore.getAll();
          },
          setAll(cookiesToSet) {
            try {
              cookiesToSet.forEach(({ name, value, options }) =>
                cookieStore.set(name, value, options)
              );
            } catch (error) {
              console.warn("Cookie setAll failed:", error.message);
            }
          },
        },
      }
    );

    const { data: categories } = await supabase
      .from("categories")
      .select("id, name");

    return (
      <ProductForm action={createProductAction} categories={categories || []} />
    );
  } catch (error) {
    console.error("Error loading form:", error);
    return (
      <div className="text-red-500">
        Error loading form. Please refresh the page.
      </div>
    );
  }
}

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
          <NewProductForm />
        </Suspense>
      </div>
    </div>
  );
}
