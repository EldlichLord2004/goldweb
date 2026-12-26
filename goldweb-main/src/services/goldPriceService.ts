import { MOCK_GOLD_PRICES } from '@/data/goldPrices.mock';
import type { GoldPriceQuote } from '@/types/goldPrice.types';
// import { apiRequest } from './apiClient';

const USE_MOCK = !import.meta.env.VITE_API_BASE_URL;

export const goldPriceService = {
  async getTodayPrices(): Promise<GoldPriceQuote[]> {
    if (USE_MOCK) {
      return MOCK_GOLD_PRICES;
    }
    // return apiRequest<GoldPriceQuote[]>('/api/gold-prices/today');
    return [];
  },
};