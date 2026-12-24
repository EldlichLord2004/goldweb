import { useEffect, useState } from 'react';
import { productService } from '@/services/productService';
import type { Product, ProductCategorySlug } from '@/types/product.types';

export function useProducts(category?: ProductCategorySlug) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    productService
      .getProducts(category)
      .then((data) => {
        if (active) setProducts(data);
      })
      .catch((err: unknown) => {
        if (active) setError(err instanceof Error ? err.message : 'Unable to load products');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [category]);

  return { products, loading, error };
}