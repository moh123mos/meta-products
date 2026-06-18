import { useMemo } from "react";
import type { Product } from "../types/product";

export function useFilter(
  products: Product[],
  searchQuery: string,
  activeCategory: string
): Product[] {
  return useMemo(() => {
    let filtered = products;

    if (activeCategory && activeCategory !== "all") {
      filtered = filtered.filter(
        (product) => product.category === activeCategory
      );
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(
        (product) =>
          product.title.toLowerCase().includes(query) ||
          product.description.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [products, searchQuery, activeCategory]);
}
