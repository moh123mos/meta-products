import { useState, useCallback } from "react";
import { Package, Sparkles } from "lucide-react";

import { useProducts } from "./hooks/useProducts";
import { useFilter } from "./hooks/useFilter";
import { SearchBar } from "./components/SearchBar/SearchBar";
import { CategoryFilter } from "./components/CategoryFilter/CategoryFilter";
import { ProductCard } from "./components/ProductCard/ProductCard";
import { LoadingSpinner } from "./components/LoadingSpinner/LoadingSpinner";
import { ErrorMessage } from "./components/ErrorMessage/ErrorMessage";
import { EmptyState } from "./components/EmptyState/EmptyState";
import { ToastContainer, triggerToast } from "./components/Toast/Toast";
import type { Product } from "./types/product";

function App() {
  const { products, categories, loading, error, refetch } = useProducts();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProducts = useFilter(products, searchQuery, activeCategory);

  const handleAddToCart = useCallback((product: Product) => {
    triggerToast(product);
  }, []);

  const handleCategorySelect = useCallback((category: string) => {
    setActiveCategory(category);
  }, []);

  return (
    <div className="min-h-screen bg-surface-primary">
      {/* ── Header ── */}
      <header
        className="relative overflow-hidden border-b border-border-default"
        id="app-header"
      >
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/8 via-surface-primary to-accent-secondary/5" />

        {/* Floating orbs */}
        <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-accent-primary/5 blur-3xl" />
        <div className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full bg-accent-secondary/5 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl bg-accent-primary/15 border border-accent-primary/30
                  flex items-center justify-center"
              >
                <Package size={20} className="text-accent-primary" />
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-text-primary">
                Meta
                <span className="text-accent-primary">Products</span>
              </h1>
            </div>
            <p className="text-text-secondary text-sm sm:text-base flex items-center gap-1.5 ml-[52px]">
              <Sparkles size={14} className="text-accent-secondary" />
              Discover amazing products from every category
            </p>
          </div>
        </div>
      </header>

      {/* ── Main Content ── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Toolbar: Search + Filter */}
        <div
          className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start sm:items-center mb-8"
          id="toolbar"
        >
          <SearchBar value={searchQuery} onChange={setSearchQuery} />

          {!loading && !error && categories.length > 0 && (
            <CategoryFilter
              categories={categories}
              activeCategory={activeCategory}
              onSelect={handleCategorySelect}
            />
          )}
        </div>

        {/* Results count */}
        {!loading && !error && (
          <div className="mb-6" id="results-count">
            <span className="text-sm text-text-tertiary">
              Showing{" "}
              <span className="font-semibold text-text-secondary">
                {filteredProducts.length}
              </span>{" "}
              {filteredProducts.length === 1 ? "product" : "products"}
              {searchQuery && (
                <>
                  {" "}
                  for &quot;
                  <span className="text-accent-primary">{searchQuery}</span>
                  &quot;
                </>
              )}
            </span>
          </div>
        )}

        {/* States */}
        {loading && <LoadingSpinner />}

        {error && <ErrorMessage message={error} onRetry={refetch} />}

        {!loading && !error && filteredProducts.length === 0 && (
          <EmptyState
            searchQuery={searchQuery}
            activeCategory={activeCategory}
          />
        )}

        {/* Product Grid */}
        {!loading && !error && filteredProducts.length > 0 && (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            id="product-grid"
          >
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        )}
      </main>

      {/* ── Footer ── */}
      <footer
        className="border-t border-border-default mt-16"
        id="app-footer"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-text-tertiary">
              © {new Date().getFullYear()} MetaProducts. Built with React & Fake Store API.
            </p>
            <div className="flex items-center gap-1 text-xs text-text-tertiary">
              <span>Crafted with</span>
              <span className="text-error">♥</span>
              <span>By Muhammad Mustafa</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Toast notifications */}
      <ToastContainer />
    </div>
  );
}

export default App;
