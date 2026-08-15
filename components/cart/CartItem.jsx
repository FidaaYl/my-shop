/**
 * CartItem Component - Shopping cart item display
 */

import { useCart } from "../hooks/useCart";
import { formatCurrency } from "../lib/utils/formatters";
import Button from "./ui/Button";

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity < 1) return;
    updateQuantity(item.id, newQuantity);
  };

  const handleRemove = () => {
    removeFromCart(item.id);
  };

  return (
    <div className="flex items-center space-x-4 py-4 border-b border-gray-200">
      {/* Image */}
      <div className="w-16 h-16 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">
            No Image
          </div>
        )}
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <h3 className="text-sm font-medium text-gray-900 truncate">
          {item.name}
        </h3>
        <p className="text-sm text-gray-600">
          {formatCurrency(item.price)} each
        </p>
      </div>

      {/* Quantity Controls */}
      <div className="flex items-center space-x-2">
        <Button
          size="sm"
          variant="outline"
          onClick={() => handleQuantityChange(item.quantity - 1)}
        >
          -
        </Button>
        <span className="w-8 text-center text-sm">{item.quantity}</span>
        <Button
          size="sm"
          variant="outline"
          onClick={() => handleQuantityChange(item.quantity + 1)}
        >
          +
        </Button>
      </div>

      {/* Total & Remove */}
      <div className="text-right">
        <p className="text-sm font-medium text-gray-900">
          {formatCurrency(item.price * item.quantity)}
        </p>
        <Button
          size="sm"
          variant="ghost"
          onClick={handleRemove}
          className="text-red-600 hover:text-red-700 mt-1"
        >
          Remove
        </Button>
      </div>
    </div>
  );
};

export default CartItem;
