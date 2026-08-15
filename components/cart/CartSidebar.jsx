// components/cart/CartSidebar.jsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/contexts/CartContext";
import { formatCurrency } from "@/lib/utils/formatters";
import { FiX, FiTrash2, FiShoppingCart, FiMinus, FiPlus } from "react-icons/fi";

export default function CartSidebar({ isOpen, onClose }) {
  const { cartItems, cartTotal, cartCount, removeFromCart, updateQuantity } =
    useCart();

  if (!isOpen) return null;

  const handleQuantityChange = (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    updateQuantity(itemId, newQuantity);
  };

  return (
    <div
      className="relative z-50"
      aria-labelledby="slide-over-title"
      role="dialog"
      aria-modal="true"
    >
      {/* Background backdrop */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-500 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
      />

      <div className="fixed inset-0 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div
            className={`pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10 transform transition ease-in-out duration-500 sm:duration-700 ${
              isOpen ? "translate-x-0" : "translate-x-full"
            }`}
          >
            <div className="pointer-events-auto w-screen max-w-md">
              <div className="flex h-full flex-col overflow-y-scroll bg-white dark:bg-gray-900 shadow-2xl">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-gray-800">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl">
                      <FiShoppingCart className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                    </div>
                    <div>
                      <h2
                        className="text-lg font-semibold text-gray-900 dark:text-white"
                        id="slide-over-title"
                      >
                        Shopping Cart
                      </h2>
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

                {/* Cart Items */}
                <div className="flex-1 overflow-y-auto p-6">
                  {cartItems.length > 0 ? (
                    <div className="space-y-4">
                      {cartItems.map((item) => (
                        <div
                          key={item.id}
                          className="group flex gap-4 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-2xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                        >
                          {/* Product Image */}
                          <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-700">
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
                              <h3 className="text-sm font-medium text-gray-900 dark:text-white truncate pr-2">
                                <Link
                                  href={`/products/${item.id}`}
                                  onClick={onClose}
                                  className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                                >
                                  {item.name}
                                </Link>
                              </h3>
                              <p className="text-sm font-semibold text-gray-900 dark:text-white whitespace-nowrap">
                                {formatCurrency(item.price * item.quantity)}
                              </p>
                            </div>

                            <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
                              {formatCurrency(item.price)} each
                            </p>

                            {/* Quantity Controls */}
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2 bg-white dark:bg-gray-700 rounded-lg p-1">
                                <button
                                  onClick={() =>
                                    handleQuantityChange(
                                      item.id,
                                      item.quantity - 1
                                    )
                                  }
                                  className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-50 dark:hover:bg-gray-600 rounded-md transition-colors"
                                >
                                  <FiMinus className="h-3 w-3" />
                                </button>
                                <span className="w-8 text-center text-sm font-medium text-gray-900 dark:text-white">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() =>
                                    handleQuantityChange(
                                      item.id,
                                      item.quantity + 1
                                    )
                                  }
                                  className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-50 dark:hover:bg-gray-600 rounded-md transition-colors"
                                >
                                  <FiPlus className="h-3 w-3" />
                                </button>
                              </div>

                              <button
                                onClick={() => removeFromCart(item.id)}
                                className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                              >
                                <FiTrash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    /* Empty State */
                    <div className="text-center py-16">
                      <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-2xl inline-block mb-6">
                        <FiShoppingCart className="h-12 w-12 text-gray-400 mx-auto" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                        Your cart is empty
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">
                        Add items to your cart to see them here.
                      </p>
                      <Link
                        href="/products"
                        onClick={onClose}
                        className="inline-flex items-center rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 transition-colors"
                      >
                        Start Shopping
                      </Link>
                    </div>
                  )}
                </div>

                {/* Footer / Checkout section */}
                {cartItems.length > 0 && (
                  <div className="border-t border-gray-100 dark:border-gray-800 p-6 bg-gray-50 dark:bg-gray-800/50">
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-base font-medium text-gray-900 dark:text-white">
                          Subtotal
                        </span>
                        <span className="text-lg font-bold text-gray-900 dark:text-white">
                          {formatCurrency(cartTotal)}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Shipping and taxes calculated at checkout.
                      </p>
                      <div className="space-y-3">
                        <Link
                          href="/checkout"
                          onClick={onClose}
                          className="flex items-center justify-center rounded-xl border border-transparent bg-indigo-600 px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-indigo-700 transition-colors w-full"
                        >
                          Checkout
                        </Link>
                        <Link
                          href="/products"
                          onClick={onClose}
                          className="flex items-center justify-center rounded-xl border border-gray-200 dark:border-gray-700 px-6 py-3 text-base font-medium text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors w-full"
                        >
                          Continue Shopping
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
