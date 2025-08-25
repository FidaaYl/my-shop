// components/cart/CartSummary.jsx
"use client";

import { useCart } from "@/contexts/CartContext";
import { formatCurrency } from "@/lib/utils/formatters";

export default function CartSummary({
  showShipping = false,
  showTax = false,
  className = "",
  shipping = 9.99,
  taxRate = 0.08,
}) {
  const { cartTotal } = useCart();

  const tax = showTax ? cartTotal * taxRate : 0;
  const finalTotal = cartTotal + (showShipping ? shipping : 0) + tax;

  return (
    <div className={`space-y-3 ${className}`}>
      <div className="flex justify-between text-sm">
        <span className="text-gray-600 dark:text-gray-400">Subtotal</span>
        <span className="text-gray-900 dark:text-white">
          {formatCurrency(cartTotal)}
        </span>
      </div>

      {showShipping && (
        <div className="flex justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400">Shipping</span>
          <span className="text-gray-900 dark:text-white">
            {formatCurrency(shipping)}
          </span>
        </div>
      )}

      {showTax && (
        <div className="flex justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400">Tax</span>
          <span className="text-gray-900 dark:text-white">
            {formatCurrency(tax)}
          </span>
        </div>
      )}

      {(showShipping || showTax) && (
        <div className="flex justify-between text-lg font-semibold pt-3 border-t border-gray-200 dark:border-gray-700">
          <span className="text-gray-900 dark:text-white">Total</span>
          <span className="text-gray-900 dark:text-white">
            {formatCurrency(finalTotal)}
          </span>
        </div>
      )}
    </div>
  );
}
