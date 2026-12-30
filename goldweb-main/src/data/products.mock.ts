import type { Product, ProductCategorySlug } from '@/types/product.types';
import photo1 from '@/photo/1.jpg';
import photo17 from '@/photo/17.jpg';
import photo49 from '@/photo/49.jpg';
import photo122 from '@/photo/122.jpg';
import photo147 from '@/photo/147.jpg';
import photo161 from '@/photo/161.jpg';
import photo163 from '@/photo/163.jpg';
import photo178 from '@/photo/178.jpg';
import photo182 from '@/photo/182.jpg';
import photo221 from '@/photo/221.jpg';
import photo282 from '@/photo/282.jpg';
import photo303 from '@/photo/303.jpg';

export const PHOTO_URLS = [
  photo1,
  photo17,
  photo49,
  photo122,
  photo147,
  photo161,
  photo163,
  photo178,
  photo182,
  photo221,
  photo282,
  photo303,
];

export const PRODUCT_CATEGORIES: { slug: ProductCategorySlug; label: string }[] = [
  { slug: 'earrings', label: 'Bông tai' },
  { slug: 'necklaces', label: 'Dây chuyền' },
  { slug: 'bracelets', label: 'Lắc' },
  { slug: 'pendants', label: 'Mặt' },
  { slug: 'rings', label: 'Nhẫn' },
  { slug: 'bangles', label: 'Vòng' },
  { slug: 'others', label: 'Sản phẩm khác' },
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
    imageUrl: photo1,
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
    imageUrl: photo122,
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
    imageUrl: photo147,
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
    imageUrl: photo178,
    goldPurity: '24K',
    weightGram: 5.8,
    inStock: true,
    description: 'Mặt dây chuyền tròn chạm khắc thủ công kết hợp dây mảnh thanh lịch.',
  },
  {
    id: 'deal-05',
    slug: 'nhan-vang-18k-uu-dai-05',
    title: 'Nhẫn vàng 18K 05',
    category: 'rings',
    price: 7200000,
    discountPercent: 12,
    rating: 4.8,
    imageUrl: photo221,
    goldPurity: '18K',
    weightGram: 2.8,
    inStock: true,
    description: 'Nhẫn vàng 18K thiết kế thanh lịch, điểm nhấn tinh tế để đeo hằng ngày.',
  },
];

const categoryPrices: Record<ProductCategorySlug, number[]> = {
  earrings: [3150000, 2950000, 2800000, 3750000, 3300000, 3550000, 2900000, 3900000],
  necklaces: [6400000, 5950000, 6250000, 5700000, 6100000, 6800000, 5850000, 7200000],
  bracelets: [3200000, 3850000, 4100000, 3950000, 3600000, 4300000, 3450000, 4500000],
  pendants: [1450000, 1580000, 1720000, 1890000, 1650000, 1980000, 1750000, 2100000],
  rings: [2800000, 3150000, 3350000, 3600000, 3000000, 3750000, 3250000, 3900000],
  bangles: [4200000, 4550000, 4800000, 5100000, 4400000, 5250000, 4650000, 5400000],
  others: [980000, 1250000, 1600000, 2050000, 1150000, 2200000, 1350000, 2450000],
};

const categoryNames: Record<ProductCategorySlug, string> = {
  bracelets: 'Lắc vàng',
  necklaces: 'Dây chuyền vàng',
  earrings: 'Bông tai vàng',
  pendants: 'Mặt vàng',
  rings: 'Nhẫn vàng',
  bangles: 'Vòng vàng',
  others: 'Sản phẩm vàng khác',
};

const sampleRatings = [4.5, 4.7, 4.8, 4.9, 4.6, 4.8, 4.7, 4.9];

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