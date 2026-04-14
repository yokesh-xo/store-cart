import { Link } from "react-router-dom";
import CartItem from "../components/CartItem";
import { useCart } from "../context/CartContext";
import { ShoppingCart as CartIcon } from "lucide-react";

/**
 * CartPage – lists all cart items, shows per-item totals, sub-total,
 * 10% discount, and final price.
 */
export default function CartPage() {
  const { cartItems, subTotal, discount, totalPrice } = useCart();

  if (cartItems.length === 0) {
    return (
      <main className="max-w-3xl mx-auto px-4 py-20 flex flex-col items-center gap-6 text-center">
        <CartIcon size={80} className="text-indigo-200" />
        <h2 className="text-2xl font-bold text-gray-700">Your cart is empty</h2>
        <p className="text-gray-400">
          Looks like you haven't added anything yet.
        </p>
        <Link
          to="/"
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
        >
          Browse Products
        </Link>
      </main>
    );
  }

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
        <Link
          to="/"
          className="text-sm text-indigo-600 hover:text-indigo-800 font-medium transition-colors"
        >
          ← Continue Shopping
        </Link>
      </div>

      {/* Cart items list */}
      <div className="flex flex-col gap-4 mb-8">
        {cartItems.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>

      {/* Order summary */}
      <div className="bg-white rounded-2xl shadow p-6 max-w-sm ml-auto">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h2>

        <div className="space-y-3 text-sm text-gray-600">
          <div className="flex justify-between">
            <span>Sub-total</span>
            <span className="font-medium text-gray-800">
              ${subTotal.toFixed(2)}
            </span>
          </div>

          <div className="flex justify-between text-green-600">
            <span>Discount (10%)</span>
            <span className="font-medium">-${discount.toFixed(2)}</span>
          </div>

          <hr className="border-gray-200" />

          <div className="flex justify-between text-base font-bold text-gray-900">
            <span>Total</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
        </div>

        <button className="mt-6 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition-colors">
          Proceed to Checkout
        </button>

        <p className="mt-3 text-center text-xs text-gray-400">
          You save{" "}
          <span className="text-green-600 font-semibold">
            ${discount.toFixed(2)}
          </span>{" "}
          on this order!
        </p>
      </div>
    </main>
  );
}
