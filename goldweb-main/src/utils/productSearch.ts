import type { Product, ProductCategorySlug } from '@/types/product.types';

const CATEGORY_ALIASES: Record<string, ProductCategorySlug> = {
  bong: 'earrings',
  'bong tai': 'earrings',
  day: 'necklaces',
  'day chuyen': 'necklaces',
  lac: 'bracelets',
  'lac tay': 'bracelets',
  mat: 'pendants',
  'mat day': 'pendants',
  'mat day chuyen': 'pendants',
  nhan: 'rings',
  vong: 'bangles',
  'vong tay': 'bangles',
  'san pham khac': 'others',
};

export function normalizeSearchText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('vi')
    .replace(/\s+/g, ' ')
    .trim();
}

export function getCategoryForSearch(value: string): ProductCategorySlug | undefined {
  return CATEGORY_ALIASES[normalizeSearchText(value)];
}

export function matchesProductSearch(product: Product, keyword: string): boolean {
  const query = normalizeSearchText(keyword);
  if (!query) return true;

  const category = getCategoryForSearch(query);
  if (category && product.category === category) return true;

  return (
    normalizeSearchText(product.title).includes(query) ||
    normalizeSearchText(product.code ?? '').includes(query)
  );
}
