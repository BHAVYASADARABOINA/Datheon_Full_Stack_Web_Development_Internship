import { useCallback, useEffect, useState } from 'react';
import type { Product } from '../types';

const PRODUCTS_ENDPOINT = 'https://fakestoreapi.com/products';
const CATEGORIES_ENDPOINT = 'https://fakestoreapi.com/products/categories';

const FALLBACK_CATEGORIES = [
  'electronics',
  'jewelery',
  "men's clothing",
  "women's clothing",
];

interface UseProductsResult {
  products: Product[];
  categories: string[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useProducts(): UseProductsResult {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>(FALLBACK_CATEGORIES);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [fetchTrigger, setFetchTrigger] = useState<number>(0);

  const refetch = useCallback(() => {
    setFetchTrigger((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function loadCatalog() {
      setLoading(true);
      setError(null);

      try {
        const [productsRes, categoriesRes] = await Promise.all([
          fetch(PRODUCTS_ENDPOINT, { signal: controller.signal }),
          fetch(CATEGORIES_ENDPOINT, { signal: controller.signal }),
        ]);

        if (!productsRes.ok) {
          throw new Error(
            `Unable to reach the product catalog (HTTP ${productsRes.status}).`
          );
        }

        const productsData: Product[] = await productsRes.json();

        if (!Array.isArray(productsData) || productsData.length === 0) {
          throw new Error('The product catalog returned an empty response.');
        }

        setProducts(productsData);

        if (categoriesRes.ok) {
          const categoriesData: string[] = await categoriesRes.json();
          if (Array.isArray(categoriesData) && categoriesData.length > 0) {
            setCategories(categoriesData);
          }
        }
      } catch (err) {
        if ((err as Error).name === 'AbortError') return;
        const message =
          err instanceof Error
            ? err.message
            : 'Something went wrong while loading products.';
        setError(message);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadCatalog();

    return () => {
      controller.abort();
    };
  }, [fetchTrigger]);

  return {
    products,
    categories,
    loading,
    error,
    refetch,
  };
}
