import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import type { Product } from "../types/product";

const API_BASE = "https://fakestoreapi.com";

interface UseProductsReturn {
  products: Product[];
  categories: string[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useProducts(): UseProductsReturn {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const [productsRes, categoriesRes] = await Promise.all([
        axios.get<Product[]>(`${API_BASE}/products`),
        axios.get<string[]>(`${API_BASE}/products/categories`),
      ]);

      setProducts(productsRes.data);
      setCategories(categoriesRes.data);
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(
          err.response?.status === 404
            ? "Products not found. Please try again later."
            : err.message || "Failed to fetch products."
        );
      } else {
        setError("An unexpected error occurred. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { products, categories, loading, error, refetch: fetchData };
}
