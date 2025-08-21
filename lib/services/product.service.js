// lib/services/product.service.js

import { supabase } from '@/lib/config/database';

// --- Define all your service's data-fetching functions here ---

async function getAllProducts({ query, categoryId } = {}) {
  try {
    let supabaseQuery = supabase.from('products').select(`*, categories ( name )`);

    if (query) {
      supabaseQuery = supabaseQuery.or(`name.ilike.%${query}%,description.ilike.%${query}%`);
    }
    if (categoryId) {
      supabaseQuery = supabaseQuery.eq('category_id', categoryId);
    }
    
    const { data, error } = await supabaseQuery.order('created_at', { ascending: false });
    if (error) throw error;
    
    return data;
  } catch (error) {
    console.error('Service Error: getAllProducts', error.message);
    return [];
  }
}

async function getProductById(id) {
  if (!id) return { success: false, error: 'Product ID is required.', product: null };
  try {
    const { data, error } = await supabase.from('products').select('*').eq('id', id).single();
    if (error) throw error;
    return { success: true, product: data, error: null };
  } catch (error) {
    return { success: false, error: error.message, product: null };
  }
}

// ✅ This function was missing from the export in the previous version.
async function getFeaturedProducts(limit = 8) {
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(limit);
      
    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Service Error: getFeaturedProducts', error.message);
    return [];
  }
}


// --- Export a single service object containing all the functions ---
export const productService = {
  getAllProducts,
  getProductById,
  getFeaturedProducts, // ✅ Now it is correctly included in the export.
};