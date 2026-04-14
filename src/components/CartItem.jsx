import { Trash2, Plus, Minus } from "lucide-react";
import { useCart } from "../context/CartContext";

/**
 * CartItem – a single row in the cart page.
 * Allows quantity increment/decrement and removal.
 */
export default function CartItem({ item }) {
  const { increaseQuantity, decreaseQuantity, removeFromCart } = useCart();

  const itemTotal = item.price * item.quantity;

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 bg-white rounded-2xl shadow p-4">
      {/* Product image */}
      <div className="flex-shrink-0 flex items-center justify-center bg-gray-50 rounded-xl w-24 h-24 p-2">
        <img
          src={item.image}
          alt={item.title}
          className="h-full w-auto object-contain mix-blend-multiply"
        />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-gray-800 line-clamp-2">
          {item.title}
        </p>
        <p className="text-xs text-gray-400 mt-0.5 capitalize">
          {item.category}
        </p>
        <p className="text-sm text-indigo-600 font-medium mt-1">
          ${item.price.toFixed(2)} each
        </p>
      </div>

      {/* Quantity controls */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => decreaseQuantity(item.id)}
          className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors"
          aria-label="Decrease quantity"
        >
          <Minus size={14} />
        </button>

        <span className="w-8 text-center font-bold text-gray-800">
          {item.quantity}
        </span>

        <button
          onClick={() => increaseQuantity(item.id)}
          className="w-8 h-8 flex items-center justify-center rounded-full bg-indigo-100 hover:bg-indigo-200 text-indigo-700 transition-colors"
          aria-label="Increase quantity"
        >
          <Plus size={14} />
        </button>
      </div>

      {/* Item total */}
      <div className="w-24 text-right">
        <p className="text-base font-bold text-gray-900">
          ${itemTotal.toFixed(2)}
        </p>
      </div>

      {/* Remove button */}
      <button
        onClick={() => removeFromCart(item.id)}
        className="flex items-center gap-1 text-red-500 hover:text-red-700 text-xs font-semibold transition-colors"
        aria-label="Remove from cart"
      >
        <Trash2 size={16} />
        Remove
      </button>
    </div>
  );
}
