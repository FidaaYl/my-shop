// app/admin/layout.jsx

import { redirect } from "next/navigation";
import { createClient } from "@/lib/utils/supabase/server"; // ✅ FIXED: Correct import path
import AdminSidebar from "@/components/layout/AdminSidebar";

export default async function AdminLayout({ children }) {
  try {
    const supabase = await createClient();

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    // Handle auth errors
    if (authError) {
      console.error("Auth error in admin layout:", authError);
      redirect("/login");
    }

    // 1. First, check if a user is logged in at all.
    if (!user) {
      // If not, redirect them to the login page.
      redirect("/login");
    }

    // 2. Next, check if the user has the 'admin' role.
    // The role is stored in user_metadata.
    const userRole = user.user_metadata?.role;

    if (userRole !== "admin") {
      // If they are not an admin, redirect to home page
      // You can also redirect to a proper 403 page if you have one
      console.log("User role:", userRole, "- Access denied to admin area");
      redirect("/");
    }

    // 3. If both checks pass, render the layout with the requested page.
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            <aside className="lg:w-1/4">
              <AdminSidebar />
            </aside>
            <main className="flex-1">
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
                <div className="p-6 lg:p-8">{children}</div>
              </div>
            </main>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error("Error in admin layout:", error);
    redirect("/login");
  }
}
