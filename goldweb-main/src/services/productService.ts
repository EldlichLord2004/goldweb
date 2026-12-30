import { MOCK_DEALS, MOCK_PRODUCTS } from '@/data/products.mock';
import type { Product, ProductCategorySlug } from '@/types/product.types';
import { matchesProductSearch } from '@/utils/productSearch';

const GAS_URL = import.meta.env.VITE_CAREER_WEBHOOK_URL;
const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;

interface SheetProductRow {
  sttChung: string;
  maChung: string;
  tenChung: string;
  sttRieng: string;
  maRieng: string;
  loaiSp: string;
  chatLieu: string;
  tuoiVang: string;
  hinhAnh: string;
}

const CATEGORY_MAP: Record<string, ProductCategorySlug> = {
  'bông': 'earrings',
  'bông tai': 'earrings',
  'dây': 'necklaces',
  'dây chuyền': 'necklaces',
  'lắc': 'bracelets',
  'lắc tay': 'bracelets',
  'mặt': 'pendants',
  'mặt dây': 'pendants',
  'mặt dây chuyền': 'pendants',
  'nhẫn': 'rings',
  'vòng': 'bangles',
  'vòng tay': 'bangles',
  'sản phẩm khác': 'others',
};

let cachedProducts: Product[] | null = null;
let cacheTime = 0;
const CACHE_TTL_MS = 30_000;

// function buildCloudinaryUrl(row: SheetProductRow): string | undefined {
//   if (row.hinhAnh) return row.hinhAnh;
//   if (CLOUD_NAME && row.sttRieng) {
//     return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/f_auto,q_auto/products/${encodeURIComponent(row.sttRieng)}.jpg`;
//   }
//   return undefined;
// }
function buildCloudinaryUrl(row: SheetProductRow): string | undefined {
  // 1. Nếu cột J (Hình ảnh sản phẩm) trên Sheet có dán sẵn link thì ưu tiên dùng luôn
  if (row.hinhAnh) return row.hinhAnh;

  if (!CLOUD_NAME) return undefined;

  // 2. Chọn cột dùng để map với tên ảnh trên Cloudinary:
  //    - Nếu tên ảnh trên Cloudinary là 1, 2, ..., 31 -> dùng row.sttRieng
  //    - Nếu tên ảnh trên Cloudinary là 4c076, 9p10... -> đổi thành row.maRieng
  const imageKey = row.sttRieng;
  if (!imageKey) return undefined;

  // Khớp với Public ID: products/31 (không cần ghi .jpg cũng tự chạy, có f_auto tự tối ưu định dạng)
  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/f_auto,q_auto/products/${encodeURIComponent(imageKey)}`;
}

function mapSheetRowToProduct(row: SheetProductRow, index: number): Product {
  const category = CATEGORY_MAP[row.loaiSp.toLowerCase()] ?? 'others';
  const baseName = row.tenChung || row.loaiSp || 'Trang sức';
  const purity = (['24K', '18K', '14K', '10K'].includes(row.tuoiVang)
    ? row.tuoiVang
    : undefined) as Product['goldPurity'];

  return {
    id: `sp-${row.sttRieng || index}`,
    slug: `sp-${row.sttRieng || index}`,
    title: row.maRieng ? `${baseName} (${row.maRieng})` : `${baseName} #${row.sttRieng}`,
    code: row.maRieng, // Thêm dòng này
    category,
    price: 0,
    rating: 4.9,
    imageUrl: buildCloudinaryUrl(row),
    goldPurity: purity,
    inStock: true,
    description: [row.chatLieu, row.tuoiVang, row.maRieng ? `Mã: ${row.maRieng}` : '']
      .filter(Boolean)
      .join(' · '),
  };
}

async function fetchAllProducts(): Promise<Product[]> {
  if (!GAS_URL) return MOCK_PRODUCTS;

  if (cachedProducts && Date.now() - cacheTime < CACHE_TTL_MS) {
    return cachedProducts;
  }

  const separator = GAS_URL.includes('?') ? '&' : '?';
  const response = await fetch(`${GAS_URL}${separator}type=products&t=${Date.now()}`);
  if (!response.ok) {
    throw new Error('Không thể tải danh sách sản phẩm từ Google Sheet.');
  }

  const result = (await response.json()) as {
    ok: boolean;
    products?: SheetProductRow[];
    error?: string;
  };

  if (!result.ok) {
    throw new Error(result.error || 'Lỗi đọc dữ liệu sản phẩm.');
  }

  const mapped = (result.products ?? []).map(mapSheetRowToProduct);
  cachedProducts = mapped.length > 0 ? mapped : MOCK_PRODUCTS;
  cacheTime = Date.now();
  return cachedProducts;
}

export const productService = {
  async getProducts(category?: ProductCategorySlug): Promise<Product[]> {
    const all = await fetchAllProducts();
    return category ? all.filter((item) => item.category === category) : all;
  },

  async getDiscountedDeals(): Promise<Product[]> {
    return MOCK_DEALS;
  },

  async searchProducts(keyword: string): Promise<Product[]> {
    if (!keyword.trim()) return [];
    const all = await fetchAllProducts();
    return [...MOCK_DEALS, ...all].filter((product) => matchesProductSearch(product, keyword));
  },
};