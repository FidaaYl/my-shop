// app/admin/users/page.jsx
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { FiUsers, FiUserX } from "react-icons/fi";
import { format } from "date-fns";
import RoleManager from "@/components/admin/RoleManager"; // ✅ Import our new component

async function getAllUsers() {
  const cookieStore = await cookies();
  const supabaseAdmin = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch (error) {
            console.warn("Cookie setAll failed:", error.message);
          }
        },
      },
    }
  );

  const {
    data: { users },
    error,
  } = await supabaseAdmin.auth.admin.listUsers();
  if (error) {
    console.error("Error fetching auth users:", error);
    return [];
  }
  return users;
}

// ✅ THIS IS THE SERVER ACTION
async function updateRoleAction(userId, newRole) {
  "use server";

  const cookieStore = await cookies();
  const supabaseAdmin = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch (error) {
            console.warn("Cookie setAll failed:", error.message);
          }
        },
      },
    }
  );

  // Update the user's metadata in the auth schema
  const { error: metaError } = await supabaseAdmin.auth.admin.updateUserById(
    userId,
    { user_metadata: { role: newRole } }
  );

  if (metaError) {
    console.error("Error updating user metadata:", metaError);
    return { error: "Failed to update user role in authentication system." };
  }

  // Also update the role in our public 'profiles' table for consistency
  const { error: profileError } = await supabaseAdmin
    .from("profiles")
    .update({ role: newRole })
    .eq("id", userId);

  if (profileError) {
    console.error("Error updating profiles table:", profileError);
    // Even if this fails, the auth role was updated, so we don't return a hard error
  }

  revalidatePath("/admin/users"); // Refresh the data on the page
}

export default async function AdminUsersPage() {
  const users = await getAllUsers();

  // ✅ FIXED: Get the current admin's ID to prevent them from changing their own role
  const cookieStore = await cookies();
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch (error) {
            console.warn("Cookie setAll failed:", error.message);
          }
        },
      },
    }
  );

  const {
    data: { user: currentAdmin },
  } = await supabase.auth.getUser();

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <FiUsers className="h-8 w-8 text-blue-500" />
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Manage Users
        </h1>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-700/50">
            <tr>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                User
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Role
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Last Sign In
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Joined
              </th>
              <th scope="col" className="relative px-6 py-3">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {users.map((user) => (
              <tr
                key={user.id}
                className="hover:bg-gray-50 dark:hover:bg-gray-700/30"
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900 dark:text-white">
                    {user.email}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {user.user_metadata?.first_name}{" "}
                    {user.user_metadata?.last_name}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  {/* ✅ Replace the static span with our interactive RoleManager */}
                  {/* Prevent admins from accidentally locking themselves out */}
                  {user.id === currentAdmin?.id ? (
                    <span className="font-semibold text-gray-500 italic">
                      You
                    </span>
                  ) : (
                    <RoleManager
                      user={user}
                      updateRoleAction={updateRoleAction}
                    />
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                  {user.last_sign_in_at
                    ? format(new Date(user.last_sign_in_at), "MMM dd, yyyy")
                    : "Never"}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                  {user.created_at
                    ? format(new Date(user.created_at), "MMM dd, yyyy")
                    : "N/A"}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button
                    title="Ban User"
                    className="text-red-600 hover:text-red-900 disabled:opacity-50"
                    disabled={user.id === currentAdmin?.id}
                  >
                    <FiUserX />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
