// app/admin/orders/[id]/page.jsx
import Link from "next/link";
import { format } from "date-fns";
import { notFound } from "next/navigation";
import {
  FiArrowLeft,
  FiUser,
  FiCalendar,
  FiCreditCard,
  FiMapPin,
} from "react-icons/fi";
import { createClient } from "@/lib/utils/supabase/server"; // ✅ FIXED: Correct import path
import UpdateOrderStatus from "@/components/admin/UpdateOrderStatus";
import { updateOrderStatus } from "@/lib/actions/order-actions";
import { formatCurrency } from "@/lib/utils/formatters"; // <-- ⭐️ THE FIX IS HERE

// Status configuration
const STATUS_CONFIG = {
  pending: {
    label: "Pending",
    color:
      "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400",
  },
  confirmed: {
    label: "Confirmed",
    color: "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400",
  },
  shipped: {
    label: "Shipped",
    color:
      "bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400",
  },
  delivered: {
    label: "Delivered",
    color:
      "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400",
  },
  cancelled: {
    label: "Cancelled",
    color: "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400",
  },
};

// Format price helper
function formatPrice(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount / 100);
}

// Order detail content component
async function OrderDetailContent({ orderId }) {
  try {
    // ✅ FIXED: Properly await the createClient function
    const supabase = await createClient();

    const { data: order, error } = await supabase
      .from("orders")
      .select(
        `
        *,
        profiles(email),
        order_items(
          *,
          products(*)
        )
      `
      )
      .eq("id", orderId)
      .single();

    if (error) {
      console.error("Error loading order:", error);
      if (error.code === "PGRST116") {
        notFound();
      }
      return (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="text-center text-red-500">
            <p>Error loading order: {error.message}</p>
          </div>
        </div>
      );
    }

    if (!order) {
      notFound();
    }

    const statusConfig = STATUS_CONFIG[order.status] || STATUS_CONFIG.pending;

    // Create a bound action for this specific order
    async function updateStatusAction(newStatus) {
      "use server";
      return await updateOrderStatus(order.id, newStatus);
    }

    return (
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/admin/orders"
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
            >
              <FiArrowLeft className="h-5 w-5" />
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                Order #{order.id.toString().slice(0, 8)}
              </h1>
              <p className="text-gray-500 dark:text-gray-400 mt-1">
                Placed on{" "}
                {format(
                  new Date(order.created_at),
                  "MMMM dd, yyyy 'at' h:mm a"
                )}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <UpdateOrderStatus
              currentStatus={order.status}
              action={updateStatusAction}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Order Items */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Order Items
              </h2>

              <div className="space-y-4">
                {order.order_items?.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 p-4 border border-gray-200 dark:border-gray-700 rounded-lg"
                  >
                    <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                      {item.products?.image_url ? (
                        <img
                          src={item.products.image_url}
                          alt={item.products.name}
                          className="w-full h-full object-cover rounded-lg"
                        />
                      ) : (
                        <div className="text-gray-400 text-xs">No Image</div>
                      )}
                    </div>

                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900 dark:text-white">
                        {item.products?.name || "Product not found"}
                      </h3>
                      <p className="text-gray-500 dark:text-gray-400 text-sm">
                        Quantity: {item.quantity}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {formatCurrency(item.price * item.quantity)}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {formatCurrency(item.price)} each
                      </p>
                    </div>
                  </div>
                )) || (
                  <p className="text-gray-500 dark:text-gray-400">
                    No items found
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="space-y-6">
            {/* Customer Info */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <FiUser className="h-5 w-5" />
                Customer
              </h3>
              <div className="space-y-2">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Email
                </p>
                <p className="font-medium text-gray-900 dark:text-white">
                  {order.profiles?.email || "N/A"}
                </p>
              </div>
            </div>

            {/* Shipping Address */}
            {order.shipping_address && (
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <FiMapPin className="h-5 w-5" />
                  Shipping Address
                </h3>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  <p>{order.shipping_address.name}</p>
                  <p>{order.shipping_address.street}</p>
                  <p>
                    {order.shipping_address.city},{" "}
                    {order.shipping_address.state} {order.shipping_address.zip}
                  </p>
                  <p>{order.shipping_address.country}</p>
                </div>
              </div>
            )}

            {/* Order Summary */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <FiCreditCard className="h-5 w-5" />
                Order Summary
              </h3>

              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">
                    Subtotal
                  </span>
                  <span className="text-gray-900 dark:text-white">
                    {formatCurrency(
                      order.total_amount - (order.shipping_cost || 0)
                    )}
                  </span>
                </div>

                {order.shipping_cost && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">
                      Shipping
                    </span>
                    <span className="text-gray-900 dark:text-white">
                      {formatCurrency(order.shipping_cost)}
                    </span>
                  </div>
                )}

                <div className="border-t border-gray-200 dark:border-gray-700 pt-3">
                  <div className="flex justify-between font-semibold text-lg">
                    <span className="text-gray-900 dark:text-white">Total</span>
                    <span className="text-gray-900 dark:text-white">
                      {formatCurrency(order.total_amount)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Order Details */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <FiCalendar className="h-5 w-5" />
                Order Details
              </h3>

              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-gray-600 dark:text-gray-400">
                    Order ID:{" "}
                  </span>
                  <span className="font-mono text-gray-900 dark:text-white">
                    {order.id}
                  </span>
                </div>
                <div>
                  <span className="text-gray-600 dark:text-gray-400">
                    Created:{" "}
                  </span>
                  <span className="text-gray-900 dark:text-white">
                    {format(
                      new Date(order.created_at),
                      "MMM dd, yyyy 'at' h:mm a"
                    )}
                  </span>
                </div>
                {order.updated_at && order.updated_at !== order.created_at && (
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">
                      Last Updated:{" "}
                    </span>
                    <span className="text-gray-900 dark:text-white">
                      {format(
                        new Date(order.updated_at),
                        "MMM dd, yyyy 'at' h:mm a"
                      )}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error("Unexpected error loading order:", error);
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <div className="text-center text-red-500">
          <p>An unexpected error occurred while loading the order.</p>
        </div>
      </div>
    );
  }
}

// ✅ MAIN FIX: Properly await params
export default async function OrderDetailPage({ params }) {
  const { id } = await params; // ✅ FIXED: Await params before destructuring

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <OrderDetailContent orderId={id} />
      </div>
    </div>
  );
}
