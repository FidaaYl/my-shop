// lib/services/category.service.js

// 1. IMPORT the correct server-side client creator.
import { createClient } from "@/lib/utils/supabase/server";

class CategoryService {
  /**
   * Fetches all categories from the database.
   * Designed to be called from Server Components.
   */
  async getAllCategories() {
    // 2. CREATE a new server client instance inside the function.
    const supabase = await createClient();

    try {
      const { data, error } = await supabase.from("categories").select("*");
      if (error) {
        throw error;
      }
      return data;
    } catch (error) {
      console.error("Service Error: getAllCategories", error.message);
      // Return empty array on failure so the page doesn't crash
      return [];
    }
  }

  /**
   * Fetches a single category by its unique ID.
   * Designed to be called from Server Components.
   */
  async getCategoryById(id) {
    if (!id) return null;
    const supabase = await createClient();

    try {
      const { data, error } = await supabase
        .from("categories")
        .select("*")
        .eq("id", id)
        .single();
      if (error) {
        // It's normal for a category not to be found, so we don't throw.
        return null;
      }
      return data;
    } catch (error) {
      console.error("Service Error: getCategoryById", error.message);
      return null;
    }
  }

  /**
   * Fetches all products that belong to a specific category ID.
   * Designed to be called from Server Components.
   */
  async getProductsByCategoryId(categoryId) {
    if (!categoryId) return [];
    const supabase = await createClient();

    try {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("category_id", categoryId);
      if (error) {
        throw error;
      }
      return data;
    } catch (error) {
      console.error("Service Error: getProductsByCategoryId", error.message);
      return [];
    }
  }
}

// Export a single instance of the service
export const categoryService = new CategoryService();
