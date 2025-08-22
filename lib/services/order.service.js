// lib/services/order.service.js
import { createClient } from '@/utils/supabase/server';
import { cookies } from 'next/headers';

class OrderService {
  /**
   * Fetches all orders for the currently authenticated user.
   * This is a server-side only function.
   */
  async getMyOrders() {
    const cookieStore = await cookies();
    const supabase = await createClient(cookieStore);

    // Get the current user session on the server
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      console.log('No user session found. Cannot fetch orders.');
      return []; // Return empty array if no user is logged in
    }

    // Fetch orders that belong to the current user
    const { data: orders, error } = await supabase
      .from('orders') // Assuming you have an 'orders' table
      .select(`
        id,
        created_at,
        total_amount,
        status,
        order_items (
          quantity,
          price,
          products ( name, image_url )
        )
      `)
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Service Error: getMyOrders', error.message);
      // Don't throw an error to the user, just return empty so the page can render
      return [];
    }
    
    return orders;
  }
}

export const orderService = new OrderService();