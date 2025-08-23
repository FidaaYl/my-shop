// components/layout/AdminSidebar.jsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createClient } from "@/lib/utils/supabase/client";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils/helpers";
import { FiGrid, FiBox, FiClipboard, FiUsers, FiLogOut } from "react-icons/fi";

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  // Navigation items now point to the correct '/admin/...' paths
  const navItems = [
    { href: "/admin/dashboard", label: "Dashboard", icon: FiGrid },
    { href: "/admin/products", label: "Products", icon: FiBox },
    { href: "/admin/orders", label: "Orders", icon: FiClipboard },
    { href: "/admin/users", label: "Users", icon: FiUsers },
  ];

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/"); // Redirect to homepage after sign out
    router.refresh();
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border dark:border-gray-700">
      <div className="text-center mb-6 pb-4 border-b border-gray-200 dark:border-gray-700">
        <h3 className="font-bold text-xl text-gray-900 dark:text-white">
          Admin Panel
        </h3>
      </div>
      <nav className="flex flex-col space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium transition-colors",
              // Use startsWith for better active state matching on nested routes (e.g., /admin/products/new)
              pathname.startsWith(item.href)
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
            )}
          >
            <item.icon className="h-5 w-5" />
            <span>{item.label}</span>
          </Link>
        ))}

        {/* Sign Out Button */}
        <button
          onClick={handleSignOut}
          className="flex items-center gap-3 px-4 py-3 mt-6 rounded-md text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/50 transition-colors"
        >
          <FiLogOut className="h-5 w-5" />
          <span>Sign Out</span>
        </button>
      </nav>
    </div>
  );
}
