// components/admin/DeleteProductButton.jsx
"use client";

import { FiTrash2 } from "react-icons/fi";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useTransition } from "react";

export default function DeleteProductButton({ productId, deleteAction }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    if (
      window.confirm(
        "Are you absolutely sure you want to delete this product? This action cannot be undone."
      )
    ) {
      startTransition(async () => {
        const result = await deleteAction(productId);

        if (result.success) {
          toast.success("Product has been deleted.");
          router.refresh(); // Refresh the page to show the updated product list
        } else {
          toast.error(result.error?.message || "Failed to delete product.");
        }
      });
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={isPending}
      className="text-red-600 hover:text-red-900 dark:hover:text-red-400 transition-colors disabled:opacity-50"
      title="Delete Product"
    >
      <FiTrash2 />
    </button>
  );
}
