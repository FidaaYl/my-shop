// app/(admin)/dashboard/page.jsx

import Link from "next/link";
import { FiUsers, FiBox, FiClipboard } from "react-icons/fi";

export default function AdminDashboardPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
        Admin Dashboard
      </h1>
      <p className="mb-8 text-gray-600 dark:text-gray-400">
        Welcome to the control panel. From here you can manage products, orders,
        and users.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Placeholder cards for other admin sections */}
        <Link
          href="/admin/products"
          className="block p-6 bg-gray-50 dark:bg-gray-700 rounded-lg hover:shadow-lg transition-shadow"
        >
          <FiBox className="h-8 w-8 text-indigo-500 mb-4" />
          <h3 className="font-semibold text-lg">Manage Products</h3>
          <p className="text-sm text-gray-500">
            Add, edit, and remove products.
          </p>
        </Link>
        <Link
          href="/admin/orders"
          className="block p-6 bg-gray-50 dark:bg-gray-700 rounded-lg hover:shadow-lg transition-shadow"
        >
          <FiClipboard className="h-8 w-8 text-green-500 mb-4" />
          <h3 className="font-semibold text-lg">View Orders</h3>
          <p className="text-sm text-gray-500">
            Review and manage customer orders.
          </p>
        </Link>
        <Link
          href="/admin/users"
          className="block p-6 bg-gray-50 dark:bg-gray-700 rounded-lg hover:shadow-lg transition-shadow"
        >
          <FiUsers className="h-8 w-8 text-blue-500 mb-4" />
          <h3 className="font-semibold text-lg">Manage Users</h3>
          <p className="text-sm text-gray-500">
            View and manage user accounts.
          </p>
        </Link>
      </div>
    </div>
  );
}
