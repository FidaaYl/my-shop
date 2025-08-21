// app/(admin)/layout.jsx

import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import AdminSidebar from "@/components/layout/AdminSidebar"; // <-- The import

export default async function AdminLayout({ children }) {
  const supabase = createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // 1. First, check if a user is logged in at all.
  if (!user) {
    // If not, redirect them to the login page.
    redirect("/login");
  }

  // 2. Next, check if the user has the 'admin' role.
  // The role is stored in user_metadata.
  if (user.user_metadata?.role !== "admin") {
    // If they are not an admin, show a "not found" page.
    // This is better for security than showing an "access denied" page,
    // as it doesn't reveal that a protected admin area exists.
    redirect("/not-found");
  }

  // 3. If both checks pass, render the layout with the requested page.
  return (
    <div className="container mx-auto my-8">
      <div className="flex flex-col md:flex-row gap-8">
        <aside className="md:w-1/4">
          <AdminSidebar />
        </aside>
        <main className="flex-1 bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md">
          {children}
        </main>
      </div>
    </div>
  );
}
