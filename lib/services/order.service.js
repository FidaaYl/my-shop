// lib/services/order.service.js

class OrderService {
  async getAllOrders(supabase) {
    if (!supabase || typeof supabase.from !== 'function') {
        console.error("OrderService Error: Invalid Supabase client provided.");
        return [];
    }
    
    const { data: orders, error } = await supabase
      .from('orders')
      .select(`id, created_at, total_amount, status, profiles(email)`) // We can now safely join
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Service Error: getAllOrders', error.message);
      return [];
    }
    return orders;
  }
}

export const orderService = new OrderService();