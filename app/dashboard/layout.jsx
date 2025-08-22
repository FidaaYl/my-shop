// app/(dashboard)/layout.jsx

import { redirect } from "next/navigation";
import { createClient } from "@/lib/utils/supabase/server"; // We use the server client here!
import DashboardSidebar from "@/components/layout/DashboardSidebar";

export default async function DashboardLayout({ children }) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // If no user is logged in, redirect to the login page
  if (!user) {
    redirect("/login");
  }

  return (
    <div className="container mx-auto my-8">
      <div className="flex flex-col md:flex-row gap-8">
        <aside className="md:w-1/4">
          {/* We will create this sidebar navigation component next */}
          <DashboardSidebar user={user} />
        </aside>
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
