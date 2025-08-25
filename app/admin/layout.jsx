// app/admin/layout.jsx

import AdminSidebar from "@/components/layout/AdminSidebar"; // Assuming this is your admin sidebar

export default function AdminLayout({ children }) {
  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 p-8 bg-gray-100 dark:bg-gray-900">
        {children}
      </main>
    </div>
  );
}
