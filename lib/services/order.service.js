// lib/services/order.service.js
import { createClient } from "@/lib/utils/supabase/server"; // ✅ Correct import

class OrderService {
  // ❌ REMOVED: The constructor is no longer needed as we initialize in each method.
  // constructor() {
  //   this.supabase = createClient();
  // }

  async getMyOrders() {
    try {
      // ✅ FIX: Initialize the server client here. It's async.
      const supabase = await createClient();
      
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      
      if (userError || !user) {
        throw new Error('User not authenticated');
      }

      const { data: orders, error } = await supabase
        .from('orders')
        .select(`*, order_items(*, products(*))`)
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return orders || [];
    } catch (error) {
      console.error('Error fetching user orders:', error);
      // Re-throwing the error to be handled by the page component
      throw error;
    }
  }

  async getOrderById(orderId) {
    try {
      // ✅ FIX: Initialize the server client here.
      const supabase = await createClient();
      
      const { data: order, error } = await supabase
        .from('orders')
        .select(`*, order_items(*, products(*))`)
        .eq('id', orderId)
        .single();

      if (error) throw error;
      return order;
    } catch (error) {
      console.error(`Error fetching order ${orderId}:`, error);
      return null;
    }
  }

  async createOrder(orderData) {
    try {
      // ✅ FIX: Initialize the server client here.
      const supabase = await createClient();
      
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      
      if (userError || !user) {
        throw new Error('User not authenticated');
      }

      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert({
          user_id: user.id,
          status: 'pending',
          total_amount: orderData.total_amount,
          shipping_address: orderData.shipping_address,
          billing_address: orderData.billing_address,
        })
        .select()
        .single();

      if (orderError) throw orderError;

      if (orderData.items && orderData.items.length > 0) {
        const orderItems = orderData.items.map(item => ({
          order_id: order.id,
          product_id: item.product_id,
          quantity: item.quantity,
          price: item.price,
        }));
        const { error: itemsError } = await supabase
          .from('order_items')
          .insert(orderItems);
        if (itemsError) throw itemsError;
      }
      return order;
    } catch (error) {
      console.error('Error creating order:', error);
      throw error;
    }
  }

  async updateOrderStatus(orderId, status) {
    try {
      // ✅ FIX: Initialize the server client here.
      const supabase = await createClient();
      
      const { data, error } = await supabase
        .from('orders')
        .update({ status })
        .eq('id', orderId)
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error(`Error updating order status for ${orderId}:`, error);
      throw error;
    }
  }

  async getAllOrders() {
    try {
      // ✅ FIX: Initialize the server client here.
      const supabase = await createClient();
      
      const { data: orders, error } = await supabase
        .from('orders')
        .select(`*, profiles(email), order_items(*, products(name))`)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return orders || [];
    } catch (error) {
      console.error('Error fetching all orders:', error);
      return [];
    }
  }
}

export const orderService = new OrderService();