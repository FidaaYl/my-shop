// components/cart/CartSidebar.jsx
"use client";

import Link from "next/link";
import { useCart } from "@/contexts/CartContext";
import { formatPrice } from "@/lib/utils/formatters"; // Make sure you have this utility
import { FiX, FiTrash2, FiShoppingCart } from "react-icons/fi";

export default function CartSidebar({ isOpen, onClose }) {
  const { cartItems, cartTotal, cartCount, removeFromCart, updateQuantity } =
    useCart();

  // Prevents the component from rendering on the server
  if (!isOpen) return null;

  return (
    <div
      className="relative z-50"
      aria-labelledby="slide-over-title"
      role="dialog"
      aria-modal="true"
    >
      {/* Background backdrop, animated */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-500 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
      ></div>

      <div className="fixed inset-0 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div
            className={`pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10 transform transition ease-in-out duration-500 sm:duration-700 ${
              isOpen ? "translate-x-0" : "translate-x-full"
            }`}
          >
            <div className="pointer-events-auto w-screen max-w-md">
              <div className="flex h-full flex-col overflow-y-scroll bg-white dark:bg-gray-900 shadow-xl border-l border-gray-200 dark:border-gray-800">
                <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <h2
                      className="text-lg font-medium text-gray-900 dark:text-white"
                      id="slide-over-title"
                    >
                      Shopping Cart
                    </h2>
                    <div className="ml-3 flex h-7 items-center">
                      <button
                        type="button"
                        className="relative -m-2 p-2 text-gray-400 hover:text-gray-500"
                        onClick={onClose}
                      >
                        <span className="sr-only">Close panel</span>
                        <FiX className="h-6 w-6" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* Cart Items List */}
                  <div className="mt-8">
                    <div className="flow-root">
                      {cartItems.length > 0 ? (
                        <ul
                          role="list"
                          className="-my-6 divide-y divide-gray-200 dark:divide-gray-700"
                        >
                          {cartItems.map((item) => (
                            <li key={item.id} className="flex py-6">
                              <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border border-gray-200 dark:border-gray-700">
                                <img
                                  src={item.image_url || "/placeholder.png"}
                                  alt={item.name}
                                  className="h-full w-full object-cover object-center"
                                />
                              </div>
                              <div className="ml-4 flex flex-1 flex-col">
                                <div>
                                  <div className="flex justify-between text-base font-medium text-gray-900 dark:text-white">
                                    <h3>
                                      <Link
                                        href={`/products/${item.id}`}
                                        onClick={onClose}
                                      >
                                        {item.name}
                                      </Link>
                                    </h3>
                                    <p className="ml-4">
                                      {formatPrice(item.price * item.quantity)}
                                    </p>
                                  </div>
                                </div>
                                <div className="flex flex-1 items-end justify-between text-sm">
                                  <div className="flex items-center border border-gray-200 dark:border-gray-700 rounded-md">
                                    <button
                                      onClick={() =>
                                        updateQuantity(
                                          item.id,
                                          item.quantity - 1
                                        )
                                      }
                                      className="px-2 py-1 text-gray-500 dark:text-gray-400"
                                    >
                                      -
                                    </button>
                                    <span className="px-3 py-1">
                                      {item.quantity}
                                    </span>
                                    <button
                                      onClick={() =>
                                        updateQuantity(
                                          item.id,
                                          item.quantity + 1
                                        )
                                      }
                                      className="px-2 py-1 text-gray-500 dark:text-gray-400"
                                    >
                                      +
                                    </button>
                                  </div>
                                  <div className="flex">
                                    <button
                                      type="button"
                                      onClick={() => removeFromCart(item.id)}
                                      className="font-medium text-red-600 hover:text-red-500 flex items-center gap-1"
                                    >
                                      <FiTrash2 size={14} /> Remove
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <div className="text-center py-16">
                          <FiShoppingCart className="mx-auto h-12 w-12 text-gray-400" />
                          <h3 className="mt-2 text-sm font-semibold text-gray-900 dark:text-white">
                            Your cart is empty
                          </h3>
                          <p className="mt-1 text-sm text-gray-500">
                            Add items to your cart to see them here.
                          </p>
                          <div className="mt-6">
                            <Link
                              href="/products"
                              onClick={onClose}
                              className="inline-flex items-center rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500"
                            >
                              Continue Shopping
                            </Link>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Footer / Checkout section */}
                {cartItems.length > 0 && (
                  <div className="border-t border-gray-200 dark:border-gray-700 px-4 py-6 sm:px-6">
                    <div className="flex justify-between text-base font-medium text-gray-900 dark:text-white">
                      <p>Subtotal</p>
                      <p>{formatPrice(cartTotal)}</p>
                    </div>
                    <p className="mt-0.5 text-sm text-gray-500">
                      Shipping and taxes calculated at checkout.
                    </p>
                    <div className="mt-6">
                      <Link
                        href="/checkout"
                        onClick={onClose}
                        className="flex items-center justify-center rounded-md border border-transparent bg-indigo-600 px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-indigo-700"
                      >
                        Checkout
                      </Link>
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
