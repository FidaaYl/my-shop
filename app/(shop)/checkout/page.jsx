// app/(shop)/checkout/page.jsx
"use client"; // This is a highly interactive page, so it's a Client Component.

import { useCart } from "@/contexts/CartContext";
import { formatPrice } from "@/lib/utils/formatters";
import Link from "next/link";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Input } from "@/components/common/Input"; // Or ui/Input
import { Button } from "@/components/common/Button"; // Or ui/Button
import { useRouter } from "next/navigation";

// A simple schema for shipping information right inside the page
// In a bigger app, this would be in lib/validations/order.schemas.js
const shippingSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email." }),
  firstName: z.string().min(2, { message: "First name is required." }),
  lastName: z.string().min(2, { message: "Last name is required." }),
  address: z.string().min(5, { message: "Street address is required." }),
  city: z.string().min(2, { message: "City is required." }),
  postalCode: z.string().min(4, { message: "Postal code is required." }),
});

export default function CheckoutPage() {
  const router = useRouter();
  const { cartItems, cartTotal, cartCount, clearCart } = useCart();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(shippingSchema),
  });

  // This function simulates what happens when the form is submitted
  const handleCheckout = async (data) => {
    // In a real app, this is where you would call your payment provider (e.g., Stripe).
    // For now, we'll just log the data and create an order in our database via an API route.

    console.log("Shipping Details:", data);
    console.log("Cart Items:", cartItems);

    // We will build this API route in the next step
    const response = await fetch("/api/orders/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        cartItems: cartItems,
        shippingAddress: data,
        totalAmount: cartTotal,
      }),
    });

    const result = await response.json();

    if (result.success) {
      alert(
        "Order placed successfully! Order ID: " + result.orderId.slice(0, 8)
      );
      clearCart(); // Clear the cart on successful order
      router.push("/dashboard/orders"); // Redirect to the orders page
    } else {
      alert("Error placing order: " + result.error.message);
    }
  };

  if (cartCount === 0 && !isSubmitting) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold mb-4">Your Cart is Empty</h1>
        <p className="mb-6 text-gray-600 dark:text-gray-400">
          You can't check out with an empty cart.
        </p>
        <Link href="/products">
          <Button>Go Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Checkout</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Left Side: Shipping Form */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Shipping Information</h2>
          <form onSubmit={handleSubmit(handleCheckout)} className="space-y-4">
            <Input
              id="email"
              type="email"
              label="Email"
              {...register("email")}
              error={errors.email}
            />
            <div className="flex gap-4">
              <Input
                id="firstName"
                type="text"
                label="First Name"
                {...register("firstName")}
                error={errors.firstName}
                className="flex-1"
              />
              <Input
                id="lastName"
                type="text"
                label="Last Name"
                {...register("lastName")}
                error={errors.lastName}
                className="flex-1"
              />
            </div>
            <Input
              id="address"
              type="text"
              label="Address"
              {...register("address")}
              error={errors.address}
            />
            <div className="flex gap-4">
              <Input
                id="city"
                type="text"
                label="City"
                {...register("city")}
                error={errors.city}
                className="flex-1"
              />
              <Input
                id="postalCode"
                type="text"
                label="Postal Code"
                {...register("postalCode")}
                error={errors.postalCode}
                className="flex-1"
              />
            </div>
            <Button
              type="submit"
              className="w-full mt-6"
              size="lg"
              loading={isSubmitting}
            >
              {isSubmitting
                ? "Processing Order..."
                : `Place Order - ${formatPrice(cartTotal)}`}
            </Button>
          </form>
        </div>

        {/* Right Side: Order Summary */}
        <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">
            Order Summary ({cartCount} items)
          </h2>
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div key={item.id} className="flex items-center gap-4">
                <div className="w-16 h-16 relative flex-shrink-0">
                  <Image
                    src={item.image_url || "/placeholder.png"}
                    alt={item.name}
                    fill
                    className="rounded-md object-cover border"
                  />
                </div>
                <div className="flex-grow">
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                </div>
                <p className="font-medium">
                  {formatPrice(item.price * item.quantity)}
                </p>
              </div>
            ))}
          </div>
          <div className="border-t mt-6 pt-6">
            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>{formatPrice(cartTotal)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
