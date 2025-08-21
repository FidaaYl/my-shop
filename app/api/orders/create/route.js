// app/api/orders/create/route.js

import { createClient } from '@/utils/supabase/server';
import { NextResponse } from 'next/server';

// This function is the API route handler. It's named POST because our form uses the POST method.
export async function POST(request) {
  const supabase = createClient();

  // 1. Check if the user is authenticated
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json(
      { success: false, error: { message: 'Authentication required.' } },
      { status: 401 }
    );
  }

  // 2. Parse the incoming request body
  const { cartItems, shippingAddress, totalAmount } = await request.json();

  // 3. Basic validation
  if (!cartItems || cartItems.length === 0 || !shippingAddress || !totalAmount) {
    return NextResponse.json(
      { success: false, error: { message: 'Missing required order information.' } },
      { status: 400 }
    );
  }

  try {
    // 4. Create the main order entry in the 'orders' table
    const { data: orderData, error: orderError } = await supabase
      .from('orders')
      .insert({
        user_id: user.id,
        total_amount: totalAmount,
        status: 'pending', // Default status for a new order
        shipping_address: shippingAddress,
      })
      .select('id') // Important: We need the ID of the new order to link the items
      .single();

    if (orderError) {
      console.error('Supabase order creation error:', orderError);
      throw new Error('Could not create the order.');
    }

    const orderId = orderData.id;

    // 5. Prepare the order items to be inserted
    // We map over the cart items to create a new array that matches our 'order_items' table structure
    const orderItemsToInsert = cartItems.map(item => ({
      order_id: orderId,
      product_id: item.id,
      quantity: item.quantity,
      price: item.price, // Store the price at the time of purchase
    }));

    // 6. Insert all order items into the 'order_items' table in a single batch
    const { error: itemsError } = await supabase
      .from('order_items')
      .insert(orderItemsToInsert);

    if (itemsError) {
      console.error('Supabase order items insertion error:', itemsError);
      // In a real app, you would also delete the created order here to prevent orphaned orders
      throw new Error('Could not save order items.');
    }

    // 7. Success!
    return NextResponse.json({ success: true, orderId: orderId });

  } catch (error) {
    console.error('General error creating order:', error);
    return NextResponse.json(
      { success: false, error: { message: error.message || 'An internal server error occurred.' } },
      { status: 500 }
    );
  }
}