// app/(dashboard)/account/page.jsx
import { createClient } from "@/utils/supabase/server";

export default async function AccountPage() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        My Account Information
      </h1>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-500 dark:text-gray-400">
            First Name
          </label>
          <div className="mt-1 p-3 bg-gray-100 dark:bg-gray-700 rounded-md">
            {user.user_metadata.first_name || "Not set"}
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-500 dark:text-gray-400">
            Last Name
          </label>
          <div className="mt-1 p-3 bg-gray-100 dark:bg-gray-700 rounded-md">
            {user.user_metadata.last_name || "Not set"}
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-500 dark:text-gray-400">
            Email Address
          </label>
          <div className="mt-1 p-3 bg-gray-100 dark:bg-gray-700 rounded-md">
            {user.email}
          </div>
        </div>
        {/* We can add an 'Edit Profile' button here later */}
      </div>
    </div>
  );
}
