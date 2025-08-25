// components/layout/AdminSidebar.jsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createClient } from "@/lib/utils/supabase/client";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils/helpers";
import {
  FiGrid,
  FiBox,
  FiClipboard,
  FiUsers,
  FiLogOut,
  FiArrowLeftCircle, // <-- 1. IMPORT THE NEW ICON
} from "react-icons/fi";

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const navItems = [
    { href: "/admin/dashboard", label: "Dashboard", icon: FiGrid },
    { href: "/admin/products", label: "Products", icon: FiBox },
    { href: "/admin/orders", label: "Orders", icon: FiClipboard },
    { href: "/admin/users", label: "Users", icon: FiUsers },
  ];

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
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
              pathname.startsWith(item.href)
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
            )}
          >
            <item.icon className="h-5 w-5" />
            <span>{item.label}</span>
          </Link>
        ))}

        {/* --- ⭐️ ADDED SECTION FOR SECONDARY ACTIONS ⭐️ --- */}
        <div className="pt-4 mt-4 border-t border-gray-200 dark:border-gray-700">
          <Link
            href="/" // This links to your homepage
            className="flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <FiArrowLeftCircle className="h-5 w-5" />
            <span>Back to Shop</span>
          </Link>

          <button
            onClick={handleSignOut}
            className="flex items-center w-full gap-3 px-4 py-3 mt-2 rounded-md text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/50 transition-colors"
          >
            <FiLogOut className="h-5 w-5" />
            <span>Sign Out</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
