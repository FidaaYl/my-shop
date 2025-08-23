// components/layout/DashboardSidebar.jsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createClient } from "@/lib/utils/supabase/client";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils/helpers";
import {
  FiUser,
  FiShoppingBag,
  FiSettings,
  FiLogOut,
  FiHeart,
  FiShield,
} from "react-icons/fi"; // ✅ Add FiShield for Admin

export default function DashboardSidebar({ user }) {
  const pathname = usePathname();
  const router = useRouter();

  // ✅ Check if the user is an admin
  const isAdmin = user?.user_metadata?.role === "admin";

  const navItems = [
    { href: "/dashboard/account", label: "My Account", icon: FiUser },
    { href: "/dashboard/orders", label: "My Orders", icon: FiShoppingBag },
    { href: "/dashboard/wishlist", label: "Wishlist", icon: FiHeart },
    { href: "/dashboard/settings", label: "Settings", icon: FiSettings },
  ];

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
      <div className="text-center mb-6">
        <h3 className="font-bold text-lg text-gray-900 dark:text-white">
          {user.user_metadata?.first_name || "Welcome"}
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">{user.email}</p>
      </div>
      <nav className="flex flex-col space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium transition-colors",
              pathname === item.href
                ? "bg-indigo-600 text-white"
                : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
            )}
          >
            <item.icon className="h-5 w-5" />
            <span>{item.label}</span>
          </Link>
        ))}

        {/* ✅ Conditionally render the Admin Panel link */}
        {isAdmin && (
          <div className="pt-4 mt-4 border-t border-gray-200 dark:border-gray-700">
            <Link
              href="/admin/dashboard"
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium transition-colors",
                pathname.startsWith("/admin")
                  ? "bg-green-600 text-white"
                  : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
              )}
            >
              <FiShield className="h-5 w-5" />
              <span>Admin Panel</span>
            </Link>
          </div>
        )}

        <button
          onClick={handleSignOut}
          className="flex items-center gap-3 px-4 py-3 mt-4 rounded-md text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/50"
        >
          <FiLogOut className="h-5 w-5" />
          <span>Sign Out</span>
        </button>
      </nav>
    </div>
  );
}
