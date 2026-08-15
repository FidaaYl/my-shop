// lib/services/wishlist.service.js
import { createClient } from '@/lib/utils/supabase/client'; // Use client for these actions

class WishlistService {
  /**
   * Fetches all wishlist items for a given user.
   */
  async getWishlist(userId) {
    const supabase = createClient();
    if (!userId) return [];
    
    const { data, error } = await supabase
      .from('wishlist_items')
      .select('*, products (*)') // Also fetch the full product details
      .eq('user_id', userId);

    if (error) {
      console.error('Error fetching wishlist:', error);
      return [];
    }
    return data;
  }

  /**
   * Adds a product to the user's wishlist.
   */
  async addToWishlist(userId, productId) {
    const supabase = createClient();
    if (!userId || !productId) return { error: { message: 'User and Product ID are required.' } };
    
    const { data, error } = await supabase
      .from('wishlist_items')
      .insert({ user_id: userId, product_id: productId })
      .select()
      .single();

    if (error) {
      console.error('Error adding to wishlist:', error);
      return { error };
    }
    return { data };
  }

  /**
   * Removes a product from the user's wishlist.
   */
  async removeFromWishlist(userId, productId) {
    const supabase = createClient();
    if (!userId || !productId) return { error: { message: 'User and Product ID are required.' } };

    const { error } = await supabase
      .from('wishlist_items')
      .delete()
      .eq('user_id', userId)
      .eq('product_id', productId);
    
    if (error) {
      console.error('Error removing from wishlist:', error);
      return { error };
    }
    return { success: true };
  }
}

export const wishlistService = new WishlistService();