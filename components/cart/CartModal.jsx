// components/cart/CartModal.jsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/contexts/CartContext";
import { formatCurrency } from "@/lib/utils/formatters";
import { FiX, FiShoppingCart, FiMinus, FiPlus, FiTrash2 } from "react-icons/fi";
import { Button } from "@/components/common/Button";

export default function CartModal({ isOpen, onClose }) {
  const { cartItems, cartTotal, cartCount, removeFromCart, updateQuantity } =
    useCart();

  if (!isOpen) {
    return null;
  }

  const handleQuantityChange = (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    updateQuantity(itemId, newQuantity);
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
        onClick={onClose}
      />

      {/* Modal */}
      <div
        className="absolute top-full right-0 mt-3 w-screen max-w-md transform px-4 sm:px-0 z-50 transition-all duration-300 ease-in-out"
        style={{
          opacity: isOpen ? 1 : 0,
          transform: isOpen ? "scale(1)" : "scale(0.95)",
          transformOrigin: "top right",
        }}
      >
        <div className="rounded-3xl shadow-2xl ring-1 ring-black/5 overflow-hidden bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl">
                <FiShoppingCart className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Shopping Cart
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {cartCount} {cartCount === 1 ? "item" : "items"}
                </p>
              </div>
            </div>
            <button
              type="button"
              className="p-2 text-gray-400 hover:text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-xl transition-colors"
              onClick={onClose}
            >
              <span className="sr-only">Close panel</span>
              <FiX className="h-5 w-5" />
            </button>
          </div>

          <div className="p-6">
            {cartItems.length > 0 ? (
              <>
                {/* Cart Items */}
                <div className="space-y-4 max-h-80 overflow-y-auto pr-2 -mr-2">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="group flex gap-4 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-2xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                    >
                      {/* Product Image */}
                      <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-700">
                        <Image
                          src={item.image_url || "/placeholder.png"}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      </div>

                      {/* Product Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="text-sm font-medium text-gray-900 dark:text-white truncate pr-2">
                            <Link
                              href={`/products/${item.id}`}
                              onClick={onClose}
                              className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                            >
                              {item.name}
                            </Link>
                          </h4>
                          <p className="text-sm font-semibold text-gray-900 dark:text-white">
                            {formatCurrency(item.price * item.quantity)}
                          </p>
                        </div>

                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
                          {formatCurrency(item.price)} each
                        </p>

                        {/* Quantity Controls */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() =>
                                handleQuantityChange(item.id, item.quantity - 1)
                              }
                              className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-white dark:hover:bg-gray-700 rounded-lg transition-colors"
                            >
                              <FiMinus className="h-3 w-3" />
                            </button>
                            <span className="w-8 text-center text-sm font-medium text-gray-900 dark:text-white">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                handleQuantityChange(item.id, item.quantity + 1)
                              }
                              className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-white dark:hover:bg-gray-700 rounded-lg transition-colors"
                            >
                              <FiPlus className="h-3 w-3" />
                            </button>
                          </div>

                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                          >
                            <FiTrash2 className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footer */}
                <div className="mt-6 pt-6 border-t border-gray-100 dark:border-gray-800">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-base font-medium text-gray-900 dark:text-white">
                      Subtotal
                    </span>
                    <span className="text-lg font-bold text-gray-900 dark:text-white">
                      {formatCurrency(cartTotal)}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <Link href="/checkout" onClick={onClose}>
                      <Button className="w-full mb-4 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-medium transition-colors">
                        Checkout
                      </Button>
                    </Link>
                    <Link href="/products" onClick={onClose}>
                      <Button
                        variant="outline"
                        className="w-full py-3 rounded-xl font-medium border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                      >
                        Continue Shopping
                      </Button>
                    </Link>
                  </div>
                </div>
              </>
            ) : (
              /* Empty State */
              <div className="text-center py-12">
                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-2xl inline-block mb-4">
                  <FiShoppingCart className="h-8 w-8 text-gray-400 mx-auto" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                  Your cart is empty
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
                  Discover amazing products in our store
                </p>
                <Link href="/products" onClick={onClose}>
                  <Button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-medium transition-colors">
                    Start Shopping
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
