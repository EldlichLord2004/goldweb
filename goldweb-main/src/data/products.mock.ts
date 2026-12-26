import type { Product, ProductCategorySlug } from '@/types/product.types';

export const PRODUCT_CATEGORIES: { slug: ProductCategorySlug; label: string }[] = [
  { slug: 'bracelets', label: 'Vòng tay' },
  { slug: 'necklaces', label: 'Dây chuyền' },
  { slug: 'earrings', label: 'Bông tai' },
];

export const CARD_TONES = [
  'bg-[#ebe7de]',
  'bg-[#e6e1d7]',
  'bg-[#eeeae1]',
  'bg-[#e4e0d8]',
];

export const MOCK_DEALS: Product[] = [
  {
    id: 'deal-01',
    slug: 'vong-tay-vang-uu-dai-01',
    title: 'Vòng tay vàng 18K 01',
    category: 'bracelets',
    price: 4250000,
    discountPercent: 21,
    rating: 4.8,
    goldPurity: '18K',
    weightGram: 3.5,
    inStock: true,
    description: 'Vòng tay vàng 18K chế tác tinh xảo, bề mặt đánh bóng sang trọng.',
  },
  {
    id: 'deal-02',
    slug: 'day-chuyen-vang-uu-dai-02',
    title: 'Dây chuyền mảnh 18K 02',
    category: 'necklaces',
    price: 5600000,
    discountPercent: 8,
    rating: 4.7,
    goldPurity: '18K',
    weightGram: 4.2,
    inStock: true,
    description: 'Dây chuyền mắt xích mảnh nhẹ nhàng, dễ phối nhiều tầng hằng ngày.',
  },
  {
    id: 'deal-03',
    slug: 'bong-tai-vang-uu-dai-03',
    title: 'Bông tai khoen tròn 24K 03',
    category: 'earrings',
    price: 6150000,
    discountPercent: 9,
    rating: 4.5,
    goldPurity: '24K',
    weightGram: 3.1,
    inStock: true,
    description: 'Bông tai khoen tròn tối giản, chuẩn vàng 24K giữ giá bền vững.',
  },
  {
    id: 'deal-04',
    slug: 'mat-day-chuyen-24k-04',
    title: 'Dây chuyền mặt tròn 24K 04',
    category: 'necklaces',
    price: 8900000,
    discountPercent: 8,
    rating: 4.9,
    goldPurity: '24K',
    weightGram: 5.8,
    inStock: true,
    description: 'Mặt dây chuyền tròn chạm khắc thủ công kết hợp dây mảnh thanh lịch.',
  },
];

const categoryPrices: Record<ProductCategorySlug, number[]> = {
  bracelets: [3200000, 3850000, 4100000, 3950000],
  necklaces: [6400000, 5950000, 6250000, 5700000],
  earrings: [3150000, 2950000, 2800000, 3750000],
};

const categoryNames: Record<ProductCategorySlug, string> = {
  bracelets: 'Vòng tay vàng',
  necklaces: 'Dây chuyền vàng',
  earrings: 'Bông tai vàng',
};

const sampleRatings = [4.5, 4.7, 4.8, 4.9];

export const MOCK_PRODUCTS: Product[] = PRODUCT_CATEGORIES.flatMap(({ slug }) =>
  categoryPrices[slug].map((price, idx) => {
    const num = String(idx + 1).padStart(2, '0');
    const name = categoryNames[slug];
    return {
      id: `${slug}-${num}`,
      slug: `${slug}-${num}`,
      title: `${name} ${num}`,
      category: slug,
      price,
      rating: sampleRatings[idx % sampleRatings.length],
      goldPurity: idx % 2 === 0 ? '18K' : '24K',
      weightGram: Number((2.4 + idx * 0.6).toFixed(1)),
      inStock: true,
      description: `Thiết kế ${name.toLowerCase()} chế tác tinh tế, phù hợp đeo hằng ngày hoặc làm quà tặng.`,
    };
  }),
);