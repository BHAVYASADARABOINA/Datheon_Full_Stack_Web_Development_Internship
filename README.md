# ShopSphere — Modern E-Commerce Web Application

ShopSphere is a responsive, modern e-commerce storefront built with React, TypeScript, Tailwind CSS, and live product catalog integration via [FakeStoreAPI](https://fakestoreapi.com/). Designed as a clean, production-grade retail experience, it features real-time category filtering, search, sorting, persistent shopping cart management, accurate tax/shipping calculations, and a validated simulated checkout workflow.

---

## Features

- **Dynamic Product Catalog**: Live product and category fetching from FakeStoreAPI with loading skeletons, error handling, and a one-click retry mechanism.
- **Combined Filtering, Search & Sorting**: Filter by department (`All Products`, `Electronics`, `Jewelry`, `Men's Clothing`, `Women's Clothing`), search by product name, and sort by Featured, Price (Low to High / High to Low), Rating, or Alphabetical order.
- **Product Details Modal**: Interactive product view showing full-resolution imagery, ratings, review count, full description, quantity selector, and direct Add to Cart support.
- **Persistent Slide-Out Shopping Bag**:
  - Prevents duplicate items by incrementing quantities.
  - Supports quantity increment/decrement (clamped to a minimum of `1`), individual item removal, and clearing the bag.
  - Persists cart contents across page reloads via `localStorage`.
  - Updates the navbar badge count automatically.
- **Real-Time Financial Calculations**:
  - **Subtotal**: Sum of `price × quantity`.
  - **Estimated Tax**: `8%` of subtotal.
  - **Shipping**: Free for orders above `$100.00`; otherwise `$10.00`.
  - **Grand Total**: `Subtotal + Tax + Shipping`, formatted consistently in USD.
- **Simulated Checkout & Order Confirmation**:
  - Validated shipping form (Full Name, Email, Phone, Street Address, City, Postal Code).
  - Prevents checkout when the bag is empty.
  - Generates a unique order ID, displays a complete order confirmation summary, and clears the cart upon completion (no real payment card details collected).
- **Responsive Design & Accessibility**: Mobile drawer navigation, toast notifications, smooth scrolling, back-to-top button, newsletter subscription validation, and keyboard-accessible modals.

---

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS v4 (`Plus Jakarta Sans`, `DM Sans`, `JetBrains Mono`)
- **State Management**: React Context API (`CartContext`) + Custom Hooks (`useProducts`)
- **Persistence**: Browser `localStorage`
- **Icons**: Lucide React
- **External API**: FakeStoreAPI

---

## API Endpoints

- **All Products**: `https://fakestoreapi.com/products`
- **Product Categories**: `https://fakestoreapi.com/products/categories`

---

## Project Structure

```text
src/
├── assets/
│   └── images/               # Curated editorial hero & category visuals
├── components/
│   ├── BackToTop.tsx         # Floating scroll-to-top button
│   ├── CartDrawer.tsx        # Slide-out shopping bag drawer
│   ├── CategoryFilter.tsx    # Category tabs, search input, and sort controls
│   ├── CheckoutModal.tsx     # Validated simulated checkout form & summary
│   ├── Footer.tsx            # Department links & newsletter subscription
│   ├── Hero.tsx              # Storefront hero banner & featured categories
│   ├── Navbar.tsx            # Sticky header with search, links, and cart badge
│   ├── OrderConfirmation.tsx # Post-checkout order receipt modal
│   ├── ProductCard.tsx       # Individual product card with ratings & actions
│   ├── ProductDetails.tsx    # Product quick-view / detail modal
│   ├── ProductGrid.tsx       # Responsive grid with skeletons, error & empty states
│   └── Toast.tsx             # Toast alert notifications
├── context/
│   └── CartContext.tsx       # Centralized cart state, localStorage sync & toasts
├── hooks/
│   └── useProducts.ts        # FakeStoreAPI data fetching hook
├── pages/
│   └── Home.tsx              # Main storefront page orchestration
├── types/
│   └── index.ts              # Shared TypeScript interfaces
├── utils/
│   └── cartUtils.ts          # USD formatting, tax/shipping math & helpers
├── App.tsx                   # Root application provider wrapper
├── index.css                 # Global Tailwind theme & typography setup
└── main.tsx                  # React DOM entry point
```

---

## Local Installation & Running

1. Install project dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```
