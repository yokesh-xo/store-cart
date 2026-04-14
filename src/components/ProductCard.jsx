import { ShoppingCart, Trash2, Star } from "lucide-react";
import { useCart } from "../context/CartContext";

/**
 * ProductCard – displays a single product from the Fake Store API.
 * Toggles between "Add to Cart" and "Remove from Cart" based on cart state.
 */
export default function ProductCard({ product }) {
  const { addToCart, removeFromCart, isInCart } = useCart();
  const inCart = isInCart(product.id);

  return (
    <div className="bg-white rounded-2xl shadow hover:shadow-lg transition-shadow flex flex-col overflow-hidden">
      {/* Product image */}
      <div className="flex items-center justify-center bg-gray-50 h-52 p-4">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-auto object-contain mix-blend-multiply"
          loading="lazy"
        />
      </div>

      {/* Details */}
      <div className="flex flex-col flex-1 p-4 gap-2">
        {/* Category badge */}
        <span className="text-xs text-indigo-600 font-semibold uppercase tracking-wide bg-indigo-50 px-2 py-0.5 rounded-full w-fit">
          {product.category}
        </span>

        {/* Title */}
        <h2
          className="text-sm font-semibold text-gray-800 leading-snug line-clamp-2"
          title={product.title}
        >
          {product.title}
        </h2>

        {/* Description */}
        <p className="text-xs text-gray-500 line-clamp-2 flex-1">
          {product.description}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1 text-amber-400">
          <Star size={14} fill="currentColor" />
          <span className="text-xs font-medium text-gray-600">
            {product.rating.rate}
            <span className="text-gray-400 font-normal">
              {" "}
              ({product.rating.count})
            </span>
          </span>
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between mt-2">
          <span className="text-lg font-bold text-gray-900">
            ${product.price.toFixed(2)}
          </span>

          {inCart ? (
            <button
              onClick={() => removeFromCart(product.id)}
              className="flex items-center gap-1 bg-red-500 hover:bg-red-600 text-white text-xs font-semibold px-3 py-2 rounded-lg transition-colors"
            >
              <Trash2 size={14} />
              Remove
            </button>
          ) : (
            <button
              onClick={() => addToCart(product)}
              className="flex items-center gap-1 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold px-3 py-2 rounded-lg transition-colors"
            >
              <ShoppingCart size={14} />
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
