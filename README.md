# Meta Products 🛍️

A modern, responsive React SPA for browsing products from the [Fake Store API](https://fakestoreapi.com/). Features real-time search, category filtering, and a premium dark-mode design.

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-6-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite)

## ✨ Features

- **Real-time Search** — Filter products instantly by name or description as you type
- **Category Filtering** — Browse products by category (Electronics, Jewelry, Men's/Women's Clothing)
- **Skeleton Loading** — Beautiful skeleton screens while data is fetching
- **Error Handling** — Graceful error states with retry functionality
- **Add to Cart Toast** — Animated toast notifications when adding products
- **Fully Responsive** — Desktop, Tablet, and Mobile optimized layouts
- **Performance Optimized** — `useMemo` for filtering, `React.memo` for cards

## 🛠️ Tools & Libraries

| Tool | Purpose |
|---|---|
| [React 19](https://react.dev/) | UI framework |
| [TypeScript 6](https://www.typescriptlang.org/) | Type safety |
| [Vite 8](https://vite.dev/) | Build tool & dev server |
| [Tailwind CSS 4](https://tailwindcss.com/) | Utility-first styling |
| [Axios](https://axios-http.com/) | HTTP client with error handling |
| [Lucide React](https://lucide.dev/) | Lightweight SVG icons |

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- pnpm (recommended) or npm

### Installation

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/meta-products.git
cd meta-products

# Install dependencies
pnpm install

# Start the dev server
pnpm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
pnpm run build
pnpm run preview
```

## 📁 Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── SearchBar/        # Search input with clear button
│   ├── CategoryFilter/   # Category tab filter
│   ├── ProductCard/      # Individual product card (memoized)
│   ├── LoadingSpinner/   # Skeleton loading state
│   ├── ErrorMessage/     # Error state with retry
│   ├── EmptyState/       # Empty results state
│   └── Toast/            # Toast notification system
├── hooks/                # Custom React hooks
│   ├── useProducts.ts    # Data fetching (products + categories)
│   └── useFilter.ts      # Search & category filtering (memoized)
├── types/                # TypeScript interfaces
│   └── product.ts        # Product type definition
├── App.tsx               # Main application component
├── main.tsx              # React entry point
└── index.css             # Tailwind + design tokens
```

## 🧠 Challenges & Solutions

### 1. Preventing Unnecessary Re-renders
**Challenge:** Filtering logic could cause the entire product list to re-render on every keystroke.
**Solution:** Used `useMemo` in the `useFilter` hook to memoize filtered results, and wrapped `ProductCard` with `React.memo` to skip re-rendering cards whose props haven't changed.

### 2. Parallel API Calls
**Challenge:** Fetching products and categories sequentially caused slower load times.
**Solution:** Used `Promise.all` to fetch both endpoints concurrently, cutting initial load time roughly in half.

### 3. Toast System Without Global State Library
**Challenge:** Needed a toast notification system that could be triggered from any component without adding Redux or Context.
**Solution:** Used a lightweight window-level callback registration pattern — the `ToastContainer` registers its `addToast` function on mount, and any component can call `triggerToast()`.

## 📄 License

MIT
