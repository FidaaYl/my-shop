// lib/services/product.service.js
import { supabase } from '@/lib/config/database'; // Import our new central client

class ProductService {
  async getAllProducts() {
    const { data, error } = await supabase.from('products').select('*');
    if (error) throw new Error(error.message);
    return data;
  }

  async getProductById(id) {
    if (!id) return null;
    const { data, error } = await supabase.from('products').select('*').eq('id', id).single();
    if (error) {
      // It's okay if it's not found, so we don't throw an error, just return null.
      console.warn(`Could not find product with ID ${id}: ${error.message}`);
      return null;
    }
    return data;
  }
  
  async getFeaturedProducts(limit = 8) {
    const { data, error } = await supabase.from('products').select('*').limit(limit);
    if (error) throw new Error(error.message);
    return data;
  }
}

export const productService = new ProductService();