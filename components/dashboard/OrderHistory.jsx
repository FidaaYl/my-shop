// components/dashboard/OrderHistory.jsx
"use client";

import Link from "next/link";
import { Badge } from "@/components/common/Badge"; // Use our existing Badge component
import { formatPrice, formatDate } from "@/lib/utils/formatters";

const getStatusVariant = (status) => {
  switch (status?.toLowerCase()) {
    case "processing":
      return "info";
    case "shipped":
      return "success";
    case "delivered":
      return "success";
    case "cancelled":
      return "destructive";
    default:
      return "secondary";
  }
};

export default function OrderHistory({ orders }) {
  if (!orders || orders.length === 0) {
    return (
      <div className="text-center bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white">
          No Orders Found
        </h3>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          You haven't placed any orders yet.
        </p>
        <div className="mt-6">
          <Link
            href="/products"
            className="inline-flex items-center rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500"
          >
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
        My Order History
      </h1>
      {orders.map((order) => (
        <div
          key={order.id}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden"
        >
          <div className="p-4 bg-gray-50 dark:bg-gray-700/50 flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 dark:border-gray-700">
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                ORDER PLACED
              </p>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {formatDate(order.created_at)}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">TOTAL</p>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {formatCurrency(order.total)}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                ORDER #
              </p>
              <p className="text-sm font-mono text-gray-900 dark:text-white">
                {order.id.split("-")[0]}
              </p>
            </div>
            <Badge
              variant={getStatusVariant(order.status)}
              className="capitalize"
            >
              {order.status || "Pending"}
            </Badge>
          </div>
          <div className="p-4">
            {order.order_items.map((item, index) => (
              <div key={index} className="flex items-center gap-4 py-2">
                <img
                  src={item.products.image_url || "/placeholder.png"}
                  alt={item.products.name}
                  className="h-16 w-16 rounded-md object-cover"
                />
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {item.products.name}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Qty: {item.quantity}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
