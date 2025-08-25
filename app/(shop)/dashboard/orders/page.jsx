// app/dashboard/orders/page.jsx
import { format } from "date-fns";
import {
  FiPackage,
  FiClock,
  FiCheck,
  FiX,
  FiTruck,
  FiEye,
} from "react-icons/fi";
import { orderService } from "@/lib/services/order.service.js";
import Link from "next/link";
import Image from "next/image"; // ✅ 1. Import the Next.js Image component
import { formatCurrency } from "@/lib/utils/formatters";
// Status configuration
const STATUS_CONFIG = {
  pending: {
    label: "Pending",
    color:
      "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400",
    icon: FiClock,
  },
  confirmed: {
    label: "Confirmed",
    color: "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400",
    icon: FiCheck,
  },
  shipped: {
    label: "Shipped",
    color:
      "bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400",
    icon: FiTruck,
  },
  delivered: {
    label: "Delivered",
    color:
      "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400",
    icon: FiCheck,
  },
  cancelled: {
    label: "Cancelled",
    color: "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400",
    icon: FiX,
  },
};

// Format price helper
function formatPrice(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount / 100);
}

export default async function OrdersPage() {
  // ✅ FIX: Now this will work with the orderService.getMyOrders() method
  const orders = await orderService.getMyOrders();

  if (!orders || orders.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
            My Orders
          </h1>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-12 text-center">
            <FiPackage className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              No orders yet
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mb-6">
              When you place your first order, it will appear here.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
            >
              Start Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
          My Orders
        </h1>

        <div className="space-y-6">
          {orders.map((order) => {
            const statusConfig =
              STATUS_CONFIG[order.status] || STATUS_CONFIG.pending;
            const StatusIcon = statusConfig.icon;

            return (
              <div
                key={order.id}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-md transition-shadow"
              >
                {/* Order Header */}
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Order #{order.id.toString().slice(0, 8)}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Placed on{" "}
                          {format(new Date(order.created_at), "MMMM dd, yyyy")}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium ${statusConfig.color}`}
                      >
                        <StatusIcon className="h-4 w-4" />
                        {statusConfig.label}
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-gray-900 dark:text-white">
                          {formatCurrency(order.total_amount)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Order Items */}
                {order.order_items && order.order_items.length > 0 && (
                  <div className="p-6">
                    <div className="space-y-3">
                      {order.order_items.slice(0, 3).map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center space-x-4"
                        >
                          {/* ✅ 2. Use a relative container for the Image */}
                          <div className="relative flex-shrink-0 h-12 w-12 bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden">
                            {item.products?.image_url ? (
                              // ✅ 3. Replace <img> with <Image> component
                              <Image
                                src={item.products.image_url}
                                alt={item.products?.name || "Product"}
                                fill // Tells the image to fill its parent div
                                sizes="48px" // Hints to the browser that the image is small (48px = 3rem)
                                className="object-cover"
                              />
                            ) : (
                              <div className="h-full w-full flex items-center justify-center">
                                <FiPackage className="h-6 w-6 text-gray-400" />
                              </div>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                              {item.products?.name || "Product"}
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              Qty: {item.quantity} ×{" "}
                              {formatCurrency(item.price)}
                            </p>
                          </div>
                        </div>
                      ))}

                      {order.order_items.length > 3 && (
                        <p className="text-sm text-gray-500 dark:text-gray-400 text-center pt-2">
                          +{order.order_items.length - 3} more items
                        </p>
                      )}
                    </div>

                    {/* View Details Button */}
                    <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
                      <Link
                        href={`/dashboard/orders/${order.id}`}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 hover:bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400 dark:hover:bg-blue-900/30 rounded-lg transition-colors text-sm font-medium"
                      >
                        <FiEye className="h-4 w-4" />
                        View Order Details
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
