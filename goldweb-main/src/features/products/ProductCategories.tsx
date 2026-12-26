import { useRef } from 'react';
import type { KeyboardEvent } from 'react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { CONTAINER_WRAP } from '@/components/layout/Header';
import { CARD_TONES, PRODUCT_CATEGORIES } from '@/data/products.mock';
import { useProducts } from '@/hooks/useProducts';
import type { Product, ProductCategorySlug } from '@/types/product.types';
import { ProductCard } from './ProductCard';

interface ProductCategoriesProps {
  activeCategory: ProductCategorySlug;
  onChangeCategory: (category: ProductCategorySlug) => void;
  onOpenDetail: (product: Product) => void;
}

export function ProductCategories({
  activeCategory,
  onChangeCategory,
  onOpenDetail,
}: ProductCategoriesProps) {
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const { products, loading, error } = useProducts(activeCategory);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = PRODUCT_CATEGORIES.length;
    const nextIndex =
      event.key === 'ArrowRight'
        ? (index + 1) % count
        : event.key === 'ArrowLeft'
          ? (index - 1 + count) % count
          : event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? count - 1
              : null;

    if (nextIndex === null) return;
    event.preventDefault();
    onChangeCategory(PRODUCT_CATEGORIES[nextIndex].slug);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      id="products"
      className={`${CONTAINER_WRAP} mt-14 scroll-mt-56 sm:mt-[6.5vw] lg:scroll-mt-48`}
      aria-label="Sản phẩm theo danh mục"
    >
      <SectionHeading title="Danh mục sản phẩm" />

      <div
        role="tablist"
        aria-label="Loại trang sức"
        className="mt-4 mb-6 flex items-stretch gap-2 sm:mb-9 sm:gap-3"
      >
        {PRODUCT_CATEGORIES.map(({ slug, label }, index) => {
          const isSelected = activeCategory === slug;
          return (
            <button
              key={slug}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`category-${slug}`}
              aria-selected={isSelected}
              aria-controls={`products-${slug}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => onChangeCategory(slug)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`min-h-11 min-w-0 flex-1 rounded-md border px-2 text-sm font-medium sm:flex-none sm:px-7 sm:text-base ${
                isSelected
                  ? 'border-gold bg-gold'
                  : 'border-[#bcb2a1] bg-white hover:border-[#a67100] hover:bg-[#faf5e6]'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      <div
        id={`products-${activeCategory}`}
        role="tabpanel"
        aria-labelledby={`category-${activeCategory}`}
        tabIndex={0}
        className="rounded-md focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        {loading ? (
          <p className="py-8 text-center text-sm text-muted">Đang tải danh sách sản phẩm...</p>
        ) : error ? (
          <p role="alert" className="py-8 text-center text-sm text-[#8f281b]">
            {error}
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5 lg:gap-6">
            {products.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                toneClass={CARD_TONES[index % CARD_TONES.length]}
                onOpenDetail={onOpenDetail}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}