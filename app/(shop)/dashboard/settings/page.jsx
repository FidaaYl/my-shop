// app/(dashboard)/settings/page.jsx
import { createClient } from "@/lib/utils/supabase/server";
import { redirect } from "next/navigation";
import ChangePasswordForm from "@/components/auth/ChangePasswordForm";
import ProfileForm from "@/components/auth/ProfileForm";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import {
  FiSettings,
  FiUser,
  FiLock,
  FiTrash2,
  FiBell,
  FiShield,
  FiEye,
  FiMoon,
  FiSun,
} from "react-icons/fi";

export default async function SettingsPage() {
  const cookieStore = await cookies();
  const supabase = await createClient(cookieStore);

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  async function updateUserAction(formData) {
    "use server";
    const cookieStore = cookies();
    const supabaseAdmin = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.SUPABASE_SERVICE_ROLE_KEY,
      { cookies: { get: (name) => cookieStore.get(name)?.value } }
    );
    const { error } = await supabaseAdmin.auth.admin.updateUserById(user.id, {
      user_metadata: {
        first_name: formData.firstName,
        last_name: formData.lastName,
      },
    });
    if (error) return { error: "Failed to update profile." };
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl">
              <FiSettings className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                Account Settings
              </h1>
              <p className="text-gray-500 dark:text-gray-400">
                Manage your account preferences and security settings
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {/* Profile Information Section */}
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl border border-gray-200/50 dark:border-gray-700/50 overflow-hidden">
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6">
              <div className="flex items-center gap-3">
                <FiUser className="w-5 h-5 text-white" />
                <div>
                  <h2 className="text-xl font-semibold text-white">
                    Profile Information
                  </h2>
                  <p className="text-blue-100 text-sm">
                    Update your personal details and contact information
                  </p>
                </div>
              </div>
            </div>
            <div className="p-8">
              <ProfileForm user={user} updateUserAction={updateUserAction} />
            </div>
          </div>

          {/* Security Section */}
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl border border-gray-200/50 dark:border-gray-700/50 overflow-hidden">
            <div className="bg-gradient-to-r from-green-500 to-teal-600 p-6">
              <div className="flex items-center gap-3">
                <FiLock className="w-5 h-5 text-white" />
                <div>
                  <h2 className="text-xl font-semibold text-white">
                    Security & Password
                  </h2>
                  <p className="text-green-100 text-sm">
                    Manage your password and security preferences
                  </p>
                </div>
              </div>
            </div>
            <div className="p-8">
              <ChangePasswordForm />
            </div>
          </div>

          {/* Privacy & Notifications */}
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl border border-gray-200/50 dark:border-gray-700/50 overflow-hidden">
            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-6">
              <div className="flex items-center gap-3">
                <FiBell className="w-5 h-5 text-white" />
                <div>
                  <h2 className="text-xl font-semibold text-white">
                    Privacy & Notifications
                  </h2>
                  <p className="text-indigo-100 text-sm">
                    Control your privacy settings and notification preferences
                  </p>
                </div>
              </div>
            </div>
            <div className="p-8">
              <div className="space-y-6">
                {/* Notification Settings */}
                <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/30 rounded-2xl">
                  <div className="flex items-center gap-3">
                    <FiBell className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-white">
                        Email Notifications
                      </h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Receive updates about orders and promotions
                      </p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      defaultChecked
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                {/* Privacy Settings */}
                <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/30 rounded-2xl">
                  <div className="flex items-center gap-3">
                    <FiEye className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-white">
                        Profile Visibility
                      </h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Make your profile visible to other users
                      </p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Danger Zone */}
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl border-2 border-red-200 dark:border-red-800 overflow-hidden">
            <div className="bg-gradient-to-r from-red-500 to-pink-600 p-6">
              <div className="flex items-center gap-3">
                <FiTrash2 className="w-5 h-5 text-white" />
                <div>
                  <h2 className="text-xl font-semibold text-white">
                    Danger Zone
                  </h2>
                  <p className="text-red-100 text-sm">
                    These actions are permanent and cannot be undone
                  </p>
                </div>
              </div>
            </div>
            <div className="p-8">
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl p-6">
                <h4 className="font-semibold text-red-800 dark:text-red-400 mb-2">
                  Delete Account
                </h4>
                <p className="text-red-600 dark:text-red-400 text-sm mb-4">
                  Once you delete your account, there is no going back. Please
                  be certain.
                </p>
                <button className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-medium rounded-xl transition-colors duration-200 disabled:opacity-50">
                  Delete My Account
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
