# ShopEasy – Add to Cart App

A full-featured shopping cart application built with **ReactJS**, **React Router**, and **Tailwind CSS**, powered by the [Fake Store API](https://fakestoreapi.com/).

---

## Features

| Feature | Details |
|---|---|
| Product listing | Fetches all 20 products from the Fake Store API |
| Search & filter | Real-time search bar + category filter pills |
| Add / Remove | Toggle "Add to Cart" / "Remove from Cart" per product |
| Cart page | Lists items with per-item total prices |
| Quantity control | Increase / Decrease per cart item; item removed at 0 |
| Order summary | Sub-total → 10 % discount → Final price |
| Routing | `/` (Products) and `/cart` (Cart) via React Router |
| Responsive | Mobile-first grid layout using Tailwind CSS |

---

## Tech Stack

- **ReactJS** (Vite scaffold)
- **React Router v6** (`react-router-dom`)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React** (icons)
- **Fake Store API** – `https://fakestoreapi.com/products`

---

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx        # Sticky nav with cart badge
│   ├── ProductCard.jsx   # Single product tile
│   └── CartItem.jsx      # Single cart row with qty controls
├── context/
│   └── CartContext.jsx   # Global cart state via React Context
├── pages/
│   ├── ProductsPage.jsx  # Home page – product grid
│   └── CartPage.jsx      # Cart page – items + order summary
├── App.jsx               # Router setup + CartProvider
├── main.jsx              # Entry point
└── index.css             # Tailwind import
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open http://localhost:5173 in your browser.

---

## How It Works

1. **CartContext** holds the cart array in React state and exposes helpers (`addToCart`, `removeFromCart`, `increaseQuantity`, `decreaseQuantity`, `isInCart`).
2. **ProductsPage** fetches products on mount (with `AbortController` cleanup), and filters by search / category client-side.
3. **ProductCard** checks `isInCart` to decide which button to show.
4. **CartPage** maps over `cartItems` and renders `CartItem` rows plus an Order Summary panel that recalculates on every state change.
5. A **10 % discount** is applied to the sub-total and displayed as savings.
