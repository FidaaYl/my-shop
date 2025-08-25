// lib/actions/order-actions.js
import { createClient } from "@/lib/utils/supabase/server";
import { revalidatePath } from "next/cache";

export async function updateOrderStatus(orderId, newStatus) {
  "use server";
  
  try {
    const supabase = await createClient();
    
    console.log(`Updating order ${orderId} to status: ${newStatus}`);
    
    // ✅ FIX: Remove the manual 'updated_at' field.
    // The database should be configured to handle this automatically.
    const { data, error } = await supabase
      .from("orders")
      .update({ 
        status: newStatus 
        // ❌ REMOVED: updated_at: new Date().toISOString()
      })
      .eq("id", orderId)
      .select()
      .single();

    if (error) {
      console.error("Error updating order status:", error);
      // Note: If you get a "PGRST116" error here (0 rows), it's likely due to
      // Row Level Security (RLS) policies preventing the update for the current user.
      return { 
        success: false, 
        error: `Failed to update order status: ${error.message}` 
      };
    }

    console.log("Order status updated successfully:", data);
    
    revalidatePath("/admin/orders");
    revalidatePath(`/admin/orders/${orderId}`);
    
    return { 
      success: true, 
      data 
    };
  } catch (error) {
    console.error("Unexpected error updating order status:", error);
    return { 
      success: false, 
      error: "An unexpected error occurred while updating the order status." 
    };
  }
}