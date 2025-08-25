// app/(dashboard)/account/page.jsx
import { createClient } from "@/lib/utils/supabase/server";
import ProfileForm from "@/components/auth/ProfileForm";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { FiUser, FiMail, FiCalendar, FiShield, FiEdit3 } from "react-icons/fi";
import { format } from "date-fns";

export default async function AccountPage() {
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
      {
        cookies: {
          get: (name) => cookieStore.get(name)?.value,
        },
      }
    );

    const { data, error } = await supabaseAdmin.auth.admin.updateUserById(
      user.id,
      {
        user_metadata: {
          first_name: formData.firstName,
          last_name: formData.lastName,
        },
      }
    );

    if (error) {
      return { error: "Failed to update profile. Please try again." };
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header Section */}
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl">
              <FiUser className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                My Account
              </h1>
              <p className="text-gray-500 dark:text-gray-400">
                Manage your personal information and account details
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Overview Card */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-xl border border-gray-200/50 dark:border-gray-700/50">
              <div className="text-center mb-8">
                <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white">
                    {user?.user_metadata?.first_name?.[0] ||
                      user?.email?.[0]?.toUpperCase() ||
                      "U"}
                  </span>
                </div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {user?.user_metadata?.first_name}{" "}
                  {user?.user_metadata?.last_name}
                  {!user?.user_metadata?.first_name && "Account Holder"}
                </h2>
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  {user?.email}
                </p>
              </div>

              {/* Account Stats */}
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                  <FiMail className="w-4 h-4 text-gray-500" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Email Status
                    </p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {user?.email_confirmed_at ? "Verified" : "Unverified"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                  <FiCalendar className="w-4 h-4 text-gray-500" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Member Since
                    </p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {format(new Date(user?.created_at), "MMM yyyy")}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                  <FiShield className="w-4 h-4 text-gray-500" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Account Type
                    </p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      Standard
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Edit Profile Form */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl border border-gray-200/50 dark:border-gray-700/50 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6">
                <div className="flex items-center gap-3">
                  <FiEdit3 className="w-5 h-5 text-white" />
                  <h2 className="text-xl font-semibold text-white">
                    Edit Profile
                  </h2>
                </div>
                <p className="text-blue-100 mt-1">
                  Update your personal information below
                </p>
              </div>

              <div className="p-8">
                <ProfileForm user={user} updateUserAction={updateUserAction} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
