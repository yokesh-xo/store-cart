import { Link, useLocation } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";

/**
 * Navbar – persistent top navigation with a cart icon badge.
 */
export default function Navbar() {
  const { cartCount } = useCart();
  const { pathname } = useLocation();

  return (
    <nav className="sticky top-0 z-50 bg-indigo-600 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        {/* Brand */}
        <Link
          to="/"
          className="text-white text-2xl font-bold tracking-wide hover:text-indigo-200 transition-colors"
        >
          ShopEasy
        </Link>

        {/* Nav links */}
        <div className="flex items-center gap-6">
          <Link
            to="/"
            className={`text-sm font-medium transition-colors ${
              pathname === "/"
                ? "text-white underline underline-offset-4"
                : "text-indigo-200 hover:text-white"
            }`}
          >
            Products
          </Link>

          {/* Cart icon with item count badge */}
          <Link
            to="/cart"
            className="relative flex items-center gap-1 text-indigo-200 hover:text-white transition-colors"
            aria-label="Cart"
          >
            <ShoppingCart size={22} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
            <span className="text-sm font-medium ml-1 hidden sm:inline">
              Cart
            </span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
