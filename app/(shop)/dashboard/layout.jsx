// app/(shop)/dashboard/layout.jsx

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext"; // Import our centralized auth hook
import {
  FiUser,
  FiShoppingBag,
  FiHeart,
  FiSettings,
  FiShield,
} from "react-icons/fi";

// The regular nav items for all users
const navItems = [
  { href: "/dashboard/account", label: "My Account", icon: FiUser },
  { href: "/dashboard/orders", label: "My Orders", icon: FiShoppingBag },
  { href: "/dashboard/wishlist", label: "Wishlist", icon: FiHeart },
  { href: "/dashboard/settings", label: "Settings", icon: FiSettings },
];

export default function DashboardLayout({ children }) {
  const pathname = usePathname();
  // Get isAdmin status and loading state directly from our central context
  const { isAdmin, loading } = useAuth();
  console.log("🔵 DashboardLayout: Rendering. Received:", { isAdmin, loading });

  // Show a loading skeleton while the AuthProvider is determining the user's status.
  // This prevents flickering and ensures we have the correct role before rendering.
  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 animate-pulse">
        <div className="flex flex-col md:flex-row gap-8">
          <aside className="w-full md:w-1/4 lg:w-1/5">
            <div className="p-4 rounded-lg bg-gray-200 dark:bg-slate-800 h-64"></div>
          </aside>
          <main className="w-full md:w-3/4 lg:w-4/5">
            <div className="p-4 rounded-lg bg-gray-200 dark:bg-slate-800 h-96"></div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        <aside className="w-full md:w-1/4 lg:w-1/5">
          <div className="p-4 rounded-lg bg-white dark:bg-slate-900 shadow-md">
            <h2 className="text-xl font-bold mb-4">Dashboard</h2>
            <nav className="flex flex-col space-y-2">
              {/* Regular user navigation */}
              {navItems.map((item) => {
                const isActive = pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`flex items-center space-x-3 p-3 rounded-md text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? "bg-violet-600 text-white shadow-sm"
                        : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                    }`}
                  >
                    <item.icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}

              {/* Conditional Admin Link - now clean and reliable */}
              {isAdmin && (
                <>
                  <div className="pt-2 mt-2 border-t border-slate-200 dark:border-slate-700"></div>
                  <Link
                    href="/admin/dashboard"
                    className={`flex items-center space-x-3 p-3 rounded-md text-sm font-medium transition-colors duration-200 ${
                      pathname.startsWith("/admin")
                        ? "bg-amber-500 text-white shadow-sm"
                        : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                    }`}
                  >
                    <FiShield className="h-5 w-5" />
                    <span>Admin Panel</span>
                  </Link>
                </>
              )}
            </nav>
          </div>
        </aside>
        <main className="w-full md:w-3/4 lg:w-4/5">{children}</main>
      </div>
    </div>
  );
}
