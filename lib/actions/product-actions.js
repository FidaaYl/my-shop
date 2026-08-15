// lib/actions/product-actions.js

"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/utils/supabase/server";
import { productFormSchema } from "@/lib/validations/product.schemas";

// This single action handles both creating and updating products.
export async function addOrUpdateProductAction(formData) {
  const supabase = await createClient();

  // 1. Extract and validate form data using Zod
  const rawFormData = Object.fromEntries(formData.entries());

  const validatedFields = productFormSchema.safeParse({
    id: rawFormData.id || undefined,
    name: rawFormData.name,
    description: rawFormData.description,
    price: rawFormData.price,
    image_url: rawFormData.image_url,
    category_id: rawFormData.category_id,
    status: rawFormData.status,
    discount: rawFormData.discount,
    // Convert checkbox 'on'/'off' values to booleans for validation
    is_bestseller: rawFormData.is_bestseller === "true",
    is_trending: rawFormData.is_trending === "true",
  });

  if (!validatedFields.success) {
    console.error(
      "Validation Error:",
      validatedFields.error.flatten().fieldErrors
    );
    return {
      error: "Invalid data provided. Please check the form and try again.",
    };
  }

  const { id, ...productData } = validatedFields.data;

  try {
    let error;
    // 2. Check if we are editing (id exists) or creating
    if (id) {
      // --- UPDATE LOGIC ---
      const { error: updateError } = await supabase
        .from("products")
        .update(productData)
        .eq("id", id);
      error = updateError;
    } else {
      // --- CREATE LOGIC ---
      const { error: insertError } = await supabase
        .from("products")
        .insert(productData);
      error = insertError;
    }

    if (error) {
      console.error("Supabase Error:", error.message);
      return { error: `Database error: ${error.message}` };
    }
  } catch (e) {
    return { error: "An unexpected server error occurred." };
  }

  // 3. Revalidate paths to show updated data and redirect
  revalidatePath("/admin/products");
  revalidatePath("/products");
  redirect("/admin/products");
}
