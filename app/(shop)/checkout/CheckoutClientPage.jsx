// app/(shop)/checkout/CheckoutClientPage.jsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/contexts/CartContext";
import { formatCurrency } from "@/lib/utils/formatters";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Input } from "@/components/common/Input";
import { Button } from "@/components/common/Button";
import {
  FiMinus,
  FiPlus,
  FiTrash2,
  FiArrowLeft,
  FiCreditCard,
  FiTruck,
  FiShield,
  FiShoppingCart,
  FiLock,
  FiCheckCircle,
  FiGift,
  FiUser,
  FiMail,
} from "react-icons/fi";

const shippingSchema = z.object({
  email: z.string().email({ message: "A valid email is required" }),
  firstName: z.string().min(2, { message: "First name is required" }),
  lastName: z.string().min(2, { message: "Last name is required" }),
  address: z.string().min(5, { message: "A valid address is required" }),
  city: z.string().min(2, { message: "A valid city is required" }),
  zipCode: z.string().min(4, { message: "A valid ZIP code is required" }),
});

export default function CheckoutClientPage({ user }) {
  const {
    cartItems,
    cartTotal,
    cartCount,
    removeFromCart,
    updateQuantity,
    clearCart,
  } = useCart();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(shippingSchema),
    defaultValues: {
      email: user?.email || "",
      firstName: user?.user_metadata?.first_name || "",
      lastName: user?.user_metadata?.last_name || "",
      address: "",
      city: "",
      zipCode: "",
    },
  });

  const handleQuantityChange = (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    updateQuantity(itemId, newQuantity);
  };

  const shipping = cartItems.length > 0 ? 9.99 : 0;
  const tax = cartTotal * 0.08;
  const finalTotal = cartTotal + shipping + tax;

  const handleCheckout = async (formData) => {
    const toastId = toast.loading("Processing your order...");
    const response = await fetch("/api/orders/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        cartItems,
        shippingAddress: formData,
        totalAmount: finalTotal,
      }),
    });
    const result = await response.json();
    if (result.success) {
      toast.success("Your order has been placed successfully!", {
        id: toastId,
      });
      clearCart();
      router.push("/dashboard/orders");
    } else {
      toast.error(
        result.error?.message || "There was a problem placing your order.",
        { id: toastId }
      );
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 py-12">
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl border border-gray-200/50 dark:border-gray-700/50 p-12 text-center">
            <div className="w-24 h-24 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
              <FiShoppingCart className="w-10 h-10 text-blue-600 dark:text-blue-400" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Your cart is empty
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mb-8">
              Looks like you haven't added anything to your cart yet. Let's fix
              that!
            </p>
            <Link href="/products">
              <Button>Continue Shopping</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors mb-6"
          >
            <FiArrowLeft className="w-4 h-4" />
            Continue Shopping
          </Link>

          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl">
              <FiCreditCard className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                Secure Checkout
              </h1>
              <p className="text-gray-500 dark:text-gray-400">
                {cartCount} {cartCount === 1 ? "item" : "items"} ready for
                purchase
              </p>
            </div>
          </div>

          {/* Security badges */}
          <div className="flex items-center gap-6 text-sm text-gray-500 dark:text-gray-400">
            <div className="flex items-center gap-2">
              <FiShield className="w-4 h-4 text-green-500" />
              <span>SSL Encrypted</span>
            </div>
            <div className="flex items-center gap-2">
              <FiLock className="w-4 h-4 text-green-500" />
              <span>Secure Payment</span>
            </div>
            <div className="flex items-center gap-2">
              <FiTruck className="w-4 h-4 text-green-500" />
              <span>Fast Shipping</span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit(handleCheckout)}>
          <div className="grid grid-cols-1 xl:grid-cols-5 gap-12">
            {/* Order Summary - Left Side */}
            <div className="xl:col-span-3 order-2 xl:order-1">
              <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl border border-gray-200/50 dark:border-gray-700/50 overflow-hidden">
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6">
                  <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                    <FiShoppingCart className="w-5 h-5" />
                    Order Summary
                  </h2>
                </div>

                <div className="p-6">
                  <div className="space-y-4 mb-8">
                    {cartItems.map((item, index) => (
                      <div key={item.id} className="group">
                        <div className="flex gap-4 p-4 bg-gray-50 dark:bg-gray-700/30 rounded-2xl">
                          <div className="relative h-20 w-20 flex-shrink-0 rounded-xl overflow-hidden bg-white dark:bg-gray-600">
                            <Image
                              src={item.image_url || "/placeholder.png"}
                              alt={item.name}
                              fill
                              className="object-cover"
                            />
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-start mb-2">
                              <h3 className="font-medium text-gray-900 dark:text-white truncate pr-2">
                                {item.name}
                              </h3>
                              <p className="font-semibold text-gray-900 dark:text-white whitespace-nowrap">
                                {formatCurrency(item.price * item.quantity)}
                              </p>
                            </div>

                            <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                              {formatCurrency(item.price)} each
                            </p>

                            <div className="flex items-center justify-between">
                              {/* Quantity Controls */}
                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleQuantityChange(
                                      item.id,
                                      item.quantity - 1
                                    )
                                  }
                                  className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-600 dark:text-gray-400 transition-colors"
                                  disabled={item.quantity <= 1}
                                >
                                  <FiMinus className="w-4 h-4" />
                                </button>
                                <span className="w-12 h-10 flex items-center justify-center bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg font-medium text-gray-900 dark:text-white">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleQuantityChange(
                                      item.id,
                                      item.quantity + 1
                                    )
                                  }
                                  className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-600 dark:text-gray-400 transition-colors"
                                >
                                  <FiPlus className="w-4 h-4" />
                                </button>
                              </div>

                              {/* Remove Button */}
                              <button
                                type="button"
                                onClick={() => removeFromCart(item.id)}
                                className="p-2 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 text-red-600 dark:text-red-400 transition-colors"
                              >
                                <FiTrash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                        {index < cartItems.length - 1 && (
                          <div className="h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-700 to-transparent mt-4" />
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Pricing Breakdown */}
                  <div className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700/50 dark:to-gray-600/50 rounded-2xl p-6 space-y-4">
                    <div className="flex justify-between text-gray-600 dark:text-gray-400">
                      <span>Subtotal ({cartCount} items)</span>
                      <span>{formatCurrency(cartTotal)}</span>
                    </div>
                    <div className="flex justify-between text-gray-600 dark:text-gray-400">
                      <div className="flex items-center gap-2">
                        <FiTruck className="w-4 h-4" />
                        <span>Shipping</span>
                      </div>
                      <span>{formatCurrency(shipping)}</span>
                    </div>
                    <div className="flex justify-between text-gray-600 dark:text-gray-400">
                      <span>Tax (8%)</span>
                      <span>{formatCurrency(tax)}</span>
                    </div>
                    <div className="h-px bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-600 to-transparent" />
                    <div className="flex justify-between text-xl font-bold text-gray-900 dark:text-white">
                      <span>Total</span>
                      <span className="text-green-600 dark:text-green-400">
                        {formatCurrency(finalTotal)}
                      </span>
                    </div>
                  </div>

                  {/* Promo Code Section */}
                  <div className="mt-6 p-4 bg-gradient-to-r from-orange-50 to-yellow-50 dark:from-orange-900/20 dark:to-yellow-900/20 rounded-2xl border border-orange-200 dark:border-orange-800">
                    <div className="flex items-center gap-2 mb-2">
                      <FiGift className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                      <span className="font-medium text-orange-800 dark:text-orange-300">
                        Have a promo code?
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Enter code here"
                        className="flex-1 px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      />
                      <button className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white text-sm font-medium rounded-lg transition-colors">
                        Apply
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Form - Right Side */}
            <div className="xl:col-span-2 order-1 xl:order-2">
              <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl border border-gray-200/50 dark:border-gray-700/50 overflow-hidden sticky top-8">
                <div className="bg-gradient-to-r from-green-500 to-teal-600 p-6">
                  <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                    <FiLock className="w-5 h-5" />
                    Shipping & Payment
                  </h2>
                </div>
                <div className="p-6 space-y-6">
                  <Input
                    label="Email Address"
                    type="email"
                    placeholder="your@email.com"
                    icon={FiMail}
                    {...register("email")}
                    error={errors.email}
                  />
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                      <FiTruck className="w-5 h-5" />
                      Shipping Address
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      <Input
                        label="First Name"
                        type="text"
                        icon={FiUser}
                        {...register("firstName")}
                        error={errors.firstName}
                      />
                      <Input
                        label="Last Name"
                        type="text"
                        icon={FiUser}
                        {...register("lastName")}
                        error={errors.lastName}
                      />
                    </div>
                    <Input
                      label="Street Address"
                      type="text"
                      placeholder="123 Main Street"
                      {...register("address")}
                      error={errors.address}
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <Input
                        label="City"
                        type="text"
                        placeholder="New York"
                        {...register("city")}
                        error={errors.city}
                      />
                      <Input
                        label="ZIP Code"
                        type="text"
                        placeholder="10001"
                        {...register("zipCode")}
                        error={errors.zipCode}
                      />
                    </div>
                  </div>
                  <div className="pt-4">
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 ..."
                    >
                      {isSubmitting ? (
                        <div className="flex items-center justify-center gap-3">
                          <div className="w-5 h-5 border-2 ... animate-spin" />
                          <span>Processing...</span>
                        </div>
                      ) : (
                        <div className="flex items-center justify-center gap-3">
                          <FiLock className="w-5 h-5" />
                          <span>
                            Complete Order • {formatCurrency(finalTotal)}
                          </span>
                        </div>
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
