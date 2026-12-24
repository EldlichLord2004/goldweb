export interface GoldPriceQuote {
  id: string;
  type: string;       // VD: "Vàng 24K (9999)", "Vàng 18K (750)"
  categoryLabel: string;
  buyPrice: number;
  sellPrice: number;
  currency: 'USD' | 'VND';
  updatedAt: string;  // ISO string từ API
}