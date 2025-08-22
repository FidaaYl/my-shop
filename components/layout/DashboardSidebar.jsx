// components/layout/DashboardSidebar.jsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createClient } from "@/lib/utils/supabase/client"; // Use the client-side helper for sign out
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils/helpers";
import {
  FiUser,
  FiShoppingBag,
  FiSettings,
  FiLogOut,
  FiHeart,
} from "react-icons/fi";

export default function DashboardSidebar({ user }) {
  const pathname = usePathname();
  const router = useRouter();

  const navItems = [
    { href: "/dashboard/account", label: "My Account", icon: FiUser },
    { href: "/dashboard/orders", label: "My Orders", icon: FiShoppingBag },
    { href: "/dashboard/wishlist", label: "Wishlist", icon: FiHeart }, // ✅ Add this new line
    { href: "/dashboard/settings", label: "Settings", icon: FiSettings },
  ];

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/"); // Redirect to homepage after sign out
    router.refresh(); // Force a refresh to update the navbar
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
        <button
          onClick={handleSignOut}
          className="flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
        >
          <FiLogOut className="h-5 w-5" />
          <span>Sign Out</span>
        </button>
      </nav>
    </div>
  );
}
