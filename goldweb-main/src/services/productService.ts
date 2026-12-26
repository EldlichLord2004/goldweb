import { MOCK_DEALS, MOCK_PRODUCTS } from '@/data/products.mock';
import type { Product, ProductCategorySlug } from '@/types/product.types';
// import { apiRequest } from './apiClient';

const USE_MOCK = !import.meta.env.VITE_API_BASE_URL;

export const productService = {
  async getProducts(category?: ProductCategorySlug): Promise<Product[]> {
    if (USE_MOCK) {
      return category
        ? MOCK_PRODUCTS.filter((item) => item.category === category)
        : MOCK_PRODUCTS;
    }
    // Khi có backend chỉ cần bật dòng dưới:
    // const query = category ? `?category=${category}` : '';
    // return apiRequest<Product[]>(`/api/products${query}`);
    return [];
  },

  async getDiscountedDeals(): Promise<Product[]> {
    if (USE_MOCK) return MOCK_DEALS;
    // return apiRequest<Product[]>('/api/products/deals');
    return [];
  },

  async searchProducts(keyword: string): Promise<Product[]> {
    const q = keyword.trim().toLowerCase();
    if (!q) return [];
    if (USE_MOCK) {
      return [...MOCK_DEALS, ...MOCK_PRODUCTS].filter((p) =>
        p.title.toLowerCase().includes(q),
      );
    }
    // return apiRequest<Product[]>(`/api/products/search?q=${encodeURIComponent(q)}`);
    return [];
  },
};