import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { CONTAINER_WRAP } from '@/components/layout/Header';
import { CARD_TONES, PRODUCT_CATEGORIES } from '@/data/products.mock';
import { useProducts } from '@/hooks/useProducts';
import type { ProductCategorySlug } from '@/types/product.types';
import { ProductCard } from './ProductCard';

interface ProductCategoriesProps {
  activeCategory: ProductCategorySlug;
  onChangeCategory: (category: ProductCategorySlug) => void;
}

const PAGE_SIZE = 4;

export function ProductCategories({
  activeCategory,
  onChangeCategory,
}: ProductCategoriesProps) {
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [pageIndex, setPageIndex] = useState(0);
  const directionRef = useRef<1 | -1>(1);
  const { products, loading, error } = useProducts(activeCategory);
  const pageCount = Math.max(1, Math.ceil(products.length / PAGE_SIZE));

  useEffect(() => {
    setPageIndex(0);
    directionRef.current = 1;
  }, [activeCategory]);

  useEffect(() => {
    if (pageCount < 2) return;
    const timer = window.setInterval(() => {
      setPageIndex((current) => {
        const next = current + directionRef.current;
        if (next >= pageCount) {
          directionRef.current = -1;
          return pageCount - 2;
        }
        if (next < 0) {
          directionRef.current = 1;
          return 1;
        }
        return next;
      });
    }, 4000);
    return () => window.clearInterval(timer);
  }, [pageCount]);

  const movePage = (direction: 1 | -1) => {
    if (pageCount < 2) return;
    directionRef.current = direction;
    setPageIndex((current) => (current + direction + pageCount) % pageCount);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const nextIndex =
      event.key === 'ArrowRight'
        ? (index + 1) % PRODUCT_CATEGORIES.length
        : event.key === 'ArrowLeft'
          ? (index - 1 + PRODUCT_CATEGORIES.length) % PRODUCT_CATEGORIES.length
          : event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? PRODUCT_CATEGORIES.length - 1
              : null;
    if (nextIndex === null) return;
    event.preventDefault();
    onChangeCategory(PRODUCT_CATEGORIES[nextIndex].slug);
    tabRefs.current[nextIndex]?.focus();
  };

  const visibleProducts = products.slice(
    pageIndex * PAGE_SIZE,
    pageIndex * PAGE_SIZE + PAGE_SIZE,
  );

  return (
    <section
      id="products"
      className={`${CONTAINER_WRAP} flex h-full flex-col justify-center py-4`}
      aria-label="Sản phẩm theo danh mục"
    >
      <SectionHeading title="Danh mục sản phẩm" />

      <div
        role="tablist"
        aria-label="Loại trang sức"
        className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7"
      >
        {PRODUCT_CATEGORIES.map(({ slug, label }, index) => {
          const selected = activeCategory === slug;
          return (
            <button
              key={slug}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => onChangeCategory(slug)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={`min-h-11 rounded-md border px-2 text-sm font-medium transition ${
                selected
                  ? 'border-gold bg-gold'
                  : 'border-[#bcb2a1] bg-white hover:border-[#a67100] hover:bg-[#faf5e6]'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {loading ? (
        <p className="py-8 text-center text-sm text-muted">Đang tải danh sách sản phẩm...</p>
      ) : error ? (
        <p role="alert" className="py-8 text-center text-sm text-[#8f281b]">
          {error}
        </p>
      ) : (
        <div className="relative mt-6">
          <div
            key={`${activeCategory}-${pageIndex}`}
            className="product-page-enter grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5"
          >
            {visibleProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                toneClass={CARD_TONES[index % CARD_TONES.length]}
              />
            ))}
          </div>
          {pageCount > 1 && (
            <>
              <button
                type="button"
                aria-label="Trang sản phẩm trước"
                onClick={() => movePage(-1)}
                className="absolute top-1/2 left-0 z-10 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[#d7cfbf] bg-white text-lg shadow-lg hover:bg-gold"
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Trang sản phẩm tiếp theo"
                onClick={() => movePage(1)}
                className="absolute top-1/2 right-0 z-10 grid size-11 translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[#d7cfbf] bg-white text-lg shadow-lg hover:bg-gold"
              >
                →
              </button>
            </>
          )}
        </div>
      )}
    </section>
  );
}
