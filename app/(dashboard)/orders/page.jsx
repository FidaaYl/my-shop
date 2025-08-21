// app/(dashboard)/orders/page.jsx

import { orderService } from "@/lib/services/order.service";
import { formatPrice } from "@/lib/utils/formatters";
import { format } from "date-fns";
import Image from "next/image";

export default async function OrdersPage() {
  const orders = await orderService.getMyOrders();

  return (
    <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        My Order History
      </h1>

      {orders.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">
            You haven't placed any orders yet.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order.id}
              className="border border-gray-200 dark:border-gray-700 rounded-lg p-4"
            >
              {/* Order Header */}
              <div className="flex justify-between items-center mb-4 pb-4 border-b border-gray-200 dark:border-gray-700">
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                    Order ID: #{order.id.slice(0, 8)}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Date: {format(new Date(order.created_at), "MMMM d, yyyy")}
                  </p>
                </div>
                <div>
                  <p className="font-bold text-lg text-gray-900 dark:text-white">
                    {formatPrice(order.total_amount)}
                  </p>
                  <span className="text-xs font-semibold px-2 py-1 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                    {order.status}
                  </span>
                </div>
              </div>

              {/* Order Items */}
              <div className="space-y-4">
                {order.order_items.map((item, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="w-16 h-16 relative flex-shrink-0">
                      <Image
                        src={item.products.image_url || "/placeholder.png"}
                        alt={item.products.name}
                        fill
                        className="rounded-md object-cover"
                      />
                    </div>
                    <div className="flex-grow">
                      <p className="font-semibold text-gray-800 dark:text-gray-200">
                        {item.products.name}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Qty: {item.quantity}
                      </p>
                    </div>
                    <p className="font-medium text-gray-700 dark:text-gray-300">
                      {formatPrice(item.price)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
