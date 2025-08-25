// lib/services/product.service.js

// 1. IMPORT the correct server-side client creator.
import { createClient } from "@/lib/utils/supabase/server";

// --- Define all your service's data-fetching functions here ---
// These functions are designed to be called from Server Components.

async function getAllProducts({ query, categoryId } = {}) {
  // 2. CREATE a new server client instance inside each function.
  // This is required because server clients need access to the request's cookies.
  const supabase = await createClient();

  try {
    let supabaseQuery = supabase
      .from("products")
      .select(`*, categories ( name )`);

    if (query) {
      supabaseQuery = supabaseQuery.or(
        `name.ilike.%${query}%,description.ilike.%${query}%`
      );
    }
    if (categoryId) {
      supabaseQuery = supabaseQuery.eq("category_id", categoryId);
    }

    const { data, error } = await supabaseQuery.order("created_at", {
      ascending: false,
    });
    if (error) throw error;

    return data;
  } catch (error) {
    console.error("Service Error: getAllProducts", error.message);
    return [];
  }
}

async function getProductById(id) {
  const supabase = await createClient();

  if (!id)
    return { success: false, error: "Product ID is required.", product: null };
  try {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("id", id)
      .single();
    if (error) throw error;
    return { success: true, product: data, error: null };
  } catch (error) {
    return { success: false, error: error.message, product: null };
  }
}

async function getFeaturedProducts(limit = 8) {
  // This function is now fixed.
  const supabase = await createClient();

  try {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(limit);

    if (error) throw error;
    return data;
  } catch (error) {
    console.error("Service Error: getFeaturedProducts", error.message);
    return [];
  }
}

// --- Export a single service object containing all the functions ---
export const productService = {
  getAllProducts,
  getProductById,
  getFeaturedProducts,
};
