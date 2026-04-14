import { createContext, useContext, useState } from "react";

const CartContext = createContext();

/**
 * CartProvider wraps the app and exposes cart state + actions to all children.
 */
export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  /**
   * Add a product to the cart.
   * If it already exists, increment the quantity by 1.
   */
  const addToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  /**
   * Remove a product from the cart entirely.
   */
  const removeFromCart = (productId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
  };

  /**
   * Increase the quantity of a cart item by 1.
   */
  const increaseQuantity = (productId) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  };

  /**
   * Decrease the quantity of a cart item by 1.
   * Removes the item if quantity reaches 0.
   */
  const decreaseQuantity = (productId) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  /**
   * Check whether a product is already in the cart.
   */
  const isInCart = (productId) =>
    cartItems.some((item) => item.id === productId);

  /** Total number of distinct items in the cart (used for badge). */
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  /** Sub-total before discount. */
  const subTotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  /** 10 % discount applied to sub-total. */
  const DISCOUNT_RATE = 0.1;
  const discount = subTotal * DISCOUNT_RATE;
  const totalPrice = subTotal - discount;

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        isInCart,
        cartCount,
        subTotal,
        discount,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

/**
 * Custom hook – call this in any component to read/modify the cart.
 */
export function useCart() {
  return useContext(CartContext);
}
