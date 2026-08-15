// app/admin/products/page.jsx

import Link from "next/link";
import Image from "next/image";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/utils/supabase/server";
import { productService } from "@/lib/services/product.service";
import { formatCurrency } from "@/lib/utils/formatters";
import { FiEdit } from "react-icons/fi";
import DeleteProductButton from "@/components/admin/DeleteProductButton";
import AddProductButton from "@/components/admin/AddProductButton"; // ✅ Import the new component

// ✅ FIXED: Server Action for deleting a product
async function deleteProductAction(productId) {
  "use server";

  try {
    const supabase = await createClient(); // ✅ Added await here
    const { error } = await supabase
      .from("products")
      .delete()
      .eq("id", productId);

    if (error) {
      console.error("Database error deleting product:", error);
      return {
        success: false,
        error: { message: "Database error: Could not delete product." },
      };
    }

    revalidatePath("/admin/products");
    return { success: true };
  } catch (err) {
    console.error("Unexpected error deleting product:", err);
    return {
      success: false,
      error: { message: "Unexpected error occurred while deleting product." },
    };
  }
}

export default async function AdminProductsPage() {
  const products = await productService.getAllProducts();

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Manage Products
        </h1>
        {/* ✅ Use the new self-contained Client Component here */}
        <AddProductButton />
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-700">
            <tr>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase"
              >
                Product
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase"
              >
                Status
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase"
              >
                Price
              </th>
              <th scope="col" className="relative px-6 py-3">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
            {products.map((product) => (
              <tr key={product.id}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10 relative">
                      <Image
                        src={product.image_url || "/placeholder.png"}
                        alt={product.name}
                        fill
                        sizes="40px"
                        className="rounded-md object-cover"
                      />
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900 dark:text-white">
                        {product.name}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      product.status === "published"
                        ? "bg-green-100 text-green-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {product.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                  {formatCurrency(product.price, { compact: true })}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div className="flex items-center justify-end gap-4">
                    <Link
                      href={`/admin/products/${product.id}/edit`}
                      className="text-indigo-600 hover:text-indigo-900 dark:hover:text-indigo-400"
                      title="Edit Product"
                    >
                      <FiEdit />
                    </Link>
                    <DeleteProductButton
                      productId={product.id}
                      deleteAction={deleteProductAction}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
