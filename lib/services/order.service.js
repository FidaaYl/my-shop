// lib/services/order.service.js
import { createClient } from "@/utils/supabase/client";

class OrderService {
  constructor() {
    this.supabase = createClient();
  }

  // ✅ ADD: Missing getMyOrders method
  async getMyOrders() {
    try {
      const { data: { user }, error: userError } = await this.supabase.auth.getUser();
      
      if (userError || !user) {
        throw new Error('User not authenticated');
      }

      const { data: orders, error } = await this.supabase
        .from('orders')
        .select(`
          *,
          order_items (
            id,
            quantity,
            price,
            product_id,
            products (
              id,
              name,
              image_url
            )
          )
        `)
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) {
        throw error;
      }

      return orders || [];
    } catch (error) {
      console.error('Error fetching user orders:', error);
      return [];
    }
  }

  // ✅ ADD: Get single order details
  async getOrderById(orderId) {
    try {
      const { data: order, error } = await this.supabase
        .from('orders')
        .select(`
          *,
          order_items (
            id,
            quantity,
            price,
            product_id,
            products (
              id,
              name,
              image_url,
              description
            )
          )
        `)
        .eq('id', orderId)
        .single();

      if (error) {
        throw error;
      }

      return order;
    } catch (error) {
      console.error('Error fetching order:', error);
      return null;
    }
  }

  // ✅ ADD: Create new order
  async createOrder(orderData) {
    try {
      const { data: { user }, error: userError } = await this.supabase.auth.getUser();
      
      if (userError || !user) {
        throw new Error('User not authenticated');
      }

      // Create the order
      const { data: order, error: orderError } = await this.supabase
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

      if (orderError) {
        throw orderError;
      }

      // Create order items
      if (orderData.items && orderData.items.length > 0) {
        const orderItems = orderData.items.map(item => ({
          order_id: order.id,
          product_id: item.product_id,
          quantity: item.quantity,
          price: item.price,
        }));

        const { error: itemsError } = await this.supabase
          .from('order_items')
          .insert(orderItems);

        if (itemsError) {
          throw itemsError;
        }
      }

      return order;
    } catch (error) {
      console.error('Error creating order:', error);
      throw error;
    }
  }

  // ✅ ADD: Update order status (admin only)
  async updateOrderStatus(orderId, status) {
    try {
      const { data, error } = await this.supabase
        .from('orders')
        .update({ status })
        .eq('id', orderId)
        .select()
        .single();

      if (error) {
        throw error;
      }

      return data;
    } catch (error) {
      console.error('Error updating order status:', error);
      throw error;
    }
  }

  // ✅ ADD: Get all orders (admin only)
  async getAllOrders() {
    try {
      const { data: orders, error } = await this.supabase
        .from('orders')
        .select(`
          *,
          profiles (
            email
          ),
          order_items (
            id,
            quantity,
            price,
            products (
              name
            )
          )
        `)
        .order('created_at', { ascending: false });

      if (error) {
        throw error;
      }

      return orders || [];
    } catch (error) {
      console.error('Error fetching all orders:', error);
      return [];
    }
  }
}

export const orderService = new OrderService();