export type ProductCategorySlug =
  | 'earrings'
  | 'necklaces'
  | 'bracelets'
  | 'pendants'
  | 'rings'
  | 'bangles'
  | 'others';

export interface Product {
  id: string;
  slug: string;
  title: string;
  code?: string; // Thêm dòng này
  category: ProductCategorySlug;
  price: number;
  discountPercent?: number;
  rating: number;
  imageUrl?: string;
  goldPurity?: '24K' | '18K' | '14K' | '10K';
  weightGram?: number;
  inStock: boolean;
  description?: string;
}

export interface ShowcaseItem {
  id: string;
  name: string;
  imageKey: 'gold-cuff' | 'pendant-necklace' | 'gold-hoops';
  category: ProductCategorySlug;
  description: string;
  features: string;
  startingPrice: number;
}