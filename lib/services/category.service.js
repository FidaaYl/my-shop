// lib/services/category.service.js
import { supabase } from '@/lib/config/database';

class CategoryService {
  /**
   * Fetches all categories from the database.
   */
  async getAllCategories() {
    const { data, error } = await supabase.from('categories').select('*');
    if (error) {
      console.error('Service Error: getAllCategories', error);
      throw new Error('Could not fetch categories.');
    }
    return data;
  }

  /**
   * Fetches a single category by its unique ID.
   */
  async getCategoryById(id) {
    if (!id) return null;
    const { data, error } = await supabase.from('categories').select('*').eq('id', id).single();
    if (error) {
      // It's normal for a category not to be found, so we don't throw.
      return null;
    }
    return data;
  }

  /**
   * Fetches all products that belong to a specific category ID.
   */
  async getProductsByCategoryId(categoryId) {
    if (!categoryId) return [];
    const { data, error } = await supabase.from('products').select('*').eq('category_id', categoryId);
    if (error) {
      console.error('Service Error: getProductsByCategoryId', error);
      throw new Error('Could not fetch products for this category.');
    }
    return data;
  }
}

export const categoryService = new CategoryService();