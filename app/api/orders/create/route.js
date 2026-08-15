// app/api/orders/create/route.js

import { createClient } from '@/lib/utils/supabase/server';
import { NextResponse } from 'next/server';

// This function handles POST requests sent to /api/orders/create
export async function POST(request) {
  // Use the server-side Supabase client, which can securely access cookies
  const supabase = createClient();

  // 1. Get the current user from their session cookie.
  const { data: { user } } = await supabase.auth.getUser();

  // SECURITY CHECK: If no user is logged in, deny the request.
  if (!user) {
    return NextResponse.json(
      { success: false, error: { message: 'Authentication required. Please log in.' } },
      { status: 401 } // 401 Unauthorized
    );
  }

  // 2. Safely parse the data sent from the checkout form.
  let requestData;
  try {
    requestData = await request.json();
  } catch (error) {
    return NextResponse.json(
      { success: false, error: { message: 'Invalid request data.' } },
      { status: 400 } // 400 Bad Request
    );
  }
  
  const { cartItems, shippingAddress, totalAmount } = requestData;

  // 3. Validate that all required data is present.
  if (!cartItems || cartItems.length === 0 || !shippingAddress || !totalAmount) {
    return NextResponse.json(
      { success: false, error: { message: 'Missing required order information.' } },
      { status: 400 }
    );
  }

  try {
    // 4. Create the main entry in the 'orders' table.
    const { data: orderData, error: orderError } = await supabase
      .from('orders')
      .insert({
        user_id: user.id, // Securely use the user ID from the server session
        total_amount: totalAmount,
        status: 'pending', // A new order always starts as 'pending'
        shipping_address: shippingAddress,
      })
      .select('id') // We need the new order's ID to link the items
      .single();

    if (orderError) {
      console.error('Supabase error creating order:', orderError);
      // The RLS policy we created might be causing this if it's incorrect
      throw new Error('Could not save order details. Check RLS policies.');
    }

    const orderId = orderData.id;

    // 5. Prepare the individual items for the 'order_items' table.
    const orderItemsToInsert = cartItems.map(item => ({
      order_id: orderId,
      product_id: item.id,
      quantity: item.quantity,
      price: item.price, // Store the price at the time of purchase
    }));

    // 6. Insert all items into the database in a single operation.
    const { error: itemsError } = await supabase
      .from('order_items')
      .insert(orderItemsToInsert);

    if (itemsError) {
      console.error('Supabase error inserting order items:', itemsError);
      // In a production app, you might want to delete the order we just created to prevent orphans.
      throw new Error('Could not save the items for the order.');
    }

    // 7. If everything was successful, return a success message.
    return NextResponse.json({ success: true, orderId: orderId });

  } catch (error) {
    return NextResponse.json(
      { success: false, error: { message: error.message || 'An internal server error occurred.' } },
      { status: 500 }
    );
  }
}