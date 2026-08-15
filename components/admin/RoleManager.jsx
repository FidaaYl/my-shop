// components/admin/RoleManager.jsx
"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/common/Button";
import { FiSave } from "react-icons/fi";

export default function RoleManager({ user, updateRoleAction }) {
  // ⭐️ FIX: Read the role from the secure `app_metadata` field.
  const originalRole = user.app_metadata?.role || "customer";

  // State to hold the selected role in the dropdown
  const [selectedRole, setSelectedRole] = useState(originalRole);
  const [isPending, startTransition] = useTransition();

  const handleSave = () => {
    startTransition(async () => {
      const result = await updateRoleAction(user.id, selectedRole);

      if (result?.error) {
        toast.error(result.error);
        // If the update fails, revert the dropdown to the original role
        setSelectedRole(originalRole);
      } else {
        toast.success(`User role updated to ${selectedRole}.`);
      }
    });
  };

  // ⭐️ FIX: Compare against the original role from `app_metadata`.
  const hasChanged = selectedRole !== originalRole;

  return (
    <div className="flex items-center gap-2">
      <select
        value={selectedRole}
        onChange={(e) => setSelectedRole(e.target.value)}
        className="block w-full rounded-md border-gray-300 py-1 pl-3 pr-8 text-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
        aria-label={`Current role: ${originalRole}`}
      >
        <option value="customer">Customer</option>
        <option value="admin">Admin</option>
      </select>
      <Button
        size="sm"
        onClick={handleSave}
        disabled={!hasChanged || isPending}
        loading={isPending}
        title="Save role change"
      >
        <FiSave className="h-4 w-4" />
      </Button>
    </div>
  );
}
