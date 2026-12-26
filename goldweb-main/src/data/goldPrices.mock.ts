import type { GoldPriceQuote } from '@/types/goldPrice.types';

export const MOCK_GOLD_PRICES: GoldPriceQuote[] = [
  {
    id: 'quote-24k',
    type: '9999',
    categoryLabel: 'Vàng nhẫn 24K (1 chỉ)',
    buyPrice: 8250000,
    sellPrice: 8450000,
    currency: 'VND',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'quote-18k',
    type: '750',
    categoryLabel: 'Vàng trang sức 18K (1 chỉ)',
    buyPrice: 5950000,
    sellPrice: 6350000,
    currency: 'VND',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'quote-14k',
    type: '585',
    categoryLabel: 'Vàng tây 14K (1 chỉ)',
    buyPrice: 4550000,
    sellPrice: 4950000,
    currency: 'VND',
    updatedAt: new Date().toISOString(),
  },
];