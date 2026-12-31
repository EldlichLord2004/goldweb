import { useEffect, useState } from 'react';
import { CONTAINER_WRAP } from '@/components/layout/Header';
import { PRODUCT_CATEGORIES } from '@/data/products.mock';
import { productService } from '@/services/productService';
import type { Product, ProductCategorySlug } from '@/types/product.types';
import { matchesProductSearch, normalizeSearchText } from '@/utils/productSearch';

const PAGE_SIZE = 16;

const VALID_CATEGORIES = new Set<ProductCategorySlug>(
  PRODUCT_CATEGORIES.map((item) => item.slug),
);

function getInitialCategory(): ProductCategorySlug | 'all' {
  const param = new URLSearchParams(window.location.search).get('category');
  if (param && VALID_CATEGORIES.has(param as ProductCategorySlug)) {
    return param as ProductCategorySlug;
  }
  return 'all';
}

function CatalogCard({ product, highlighted }: { product: Product; highlighted: boolean }) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [product.imageUrl]);

  // Nếu title có kèm "(mã)" ở cuối thì tách gọn để hiển thị dòng Mã sản phẩm riêng ở dưới
  const displayName =
    product.code && product.title.endsWith(`(${product.code})`)
      ? product.title.slice(0, -`(${product.code})`.length).trim()
      : product.title;

  return (
    <article
      id={`product-${product.id}`}
      className={`overflow-hidden rounded-xl border bg-white shadow-[0_4px_16px_#342a160d] transition duration-200 hover:-translate-y-1 hover:shadow-[0_12px_28px_#342a1618] ${
        highlighted
          ? 'ring-4 ring-[#d4af37] ring-offset-4 border-[#d4af37]'
          : 'border-[#e5dfd3]'
      }`}
    >
      {product.imageUrl && !imgError ? (
        <img
          src={product.imageUrl}
          alt={displayName}
          loading="lazy"
          onError={() => setImgError(true)}
          className="aspect-[4/3] w-full bg-[#f7f5f0] object-contain"
        />
      ) : (
        <div className="grid aspect-[4/3] place-items-center bg-[#fff8df] text-sm text-muted">
          Chưa có ảnh sản phẩm
        </div>
      )}

      <div className="p-3 sm:p-4">
        <div className="flex items-start justify-between gap-2">
          <h2 className="line-clamp-2 min-h-10 text-sm leading-5 font-semibold text-ink sm:text-base">
            {displayName}
          </h2>
          {product.goldPurity && (
            <span className="shrink-0 rounded bg-[#faf5e6] px-1.5 py-0.5 text-xs font-medium text-[#795700]">
              {product.goldPurity}
            </span>
          )}
        </div>
        {product.code && (
          <p className="mt-2 text-xs text-muted sm:text-sm">
            Mã sản phẩm: <span className="font-medium text-ink">{product.code}</span>
          </p>
        )}
      </div>
    </article>
  );
}

export function ProductCatalog() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [activeCategory, setActiveCategory] = useState<ProductCategorySlug | 'all'>(getInitialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [pageIndex, setPageIndex] = useState(0);
  const highlightedProductId = new URLSearchParams(window.location.search).get('product');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');

    productService
      .getProducts()
      .then((data) => {
        if (active) setProducts(data);
      })
      .catch((err: unknown) => {
        if (active) {
          setError(err instanceof Error ? err.message : 'Không thể tải danh sách sản phẩm.');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const query = normalizeSearchText(searchQuery);

  const filteredProducts = products.filter((product) => {
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
    const matchesQuery = matchesProductSearch(product, query);
    return matchesCategory && matchesQuery;
  });

  const pageCount = Math.ceil(filteredProducts.length / PAGE_SIZE);
  const visibleProducts = filteredProducts.slice(
    pageIndex * PAGE_SIZE,
    (pageIndex + 1) * PAGE_SIZE,
  );

  useEffect(() => {
    if (!highlightedProductId || loading) return;
    const product = products.find((item) => item.id === highlightedProductId);
    if (!product) return;

    setActiveCategory('all');
    setSearchQuery('');
    const index = products.findIndex((item) => item.id === highlightedProductId);
    setPageIndex(Math.floor(index / PAGE_SIZE));

    window.setTimeout(() => {
      document.getElementById(`product-${highlightedProductId}`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }, 100);
  }, [highlightedProductId, loading, products]);

  return (
    <section className={`${CONTAINER_WRAP} py-8 pb-6 sm:py-12 sm:pb-8`} aria-label="Danh sách sản phẩm">
      <div className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 text-xs font-semibold tracking-[0.22em] text-[#8b6700] uppercase">
            Kim Thành 1
          </p>
          <h1 className="font-serif text-3xl font-semibold text-ink sm:text-4xl">Sản phẩm</h1>
          <p className="mt-2 text-sm text-muted">
            Khám phá các mẫu trang sức trong bộ sưu tập của chúng tôi.
          </p>
        </div>

        <div className="w-full sm:max-w-xs">
          <label className="block">
            <span className="sr-only">Tìm theo tên hoặc mã sản phẩm</span>
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => {
                setSearchQuery(event.target.value);
                setPageIndex(0);
              }}
              placeholder="Tìm tên hoặc mã sản phẩm..."
              className="min-h-11 w-full rounded-md border border-[#d7cfbf] bg-white px-4 text-sm text-ink placeholder:text-muted focus:border-[#a67100] focus:outline-none"
            />
          </label>
          <p className="mt-2 text-right text-xs text-muted">
            Không tìm thấy sản phẩm đang cần?{' '}
            <a
              href="/contact"
              className="font-semibold text-[#8b6700] underline underline-offset-2 hover:text-ink"
            >
              Liên hệ chúng tôi
            </a>
          </p>
        </div>
      </div>

      <div
        role="group"
        aria-label="Lọc theo loại trang sức"
        className="mb-6 flex gap-2 overflow-x-auto pb-2"
      >
        {[{ slug: 'all' as const, label: 'Tất cả' }, ...PRODUCT_CATEGORIES].map(
          ({ slug, label }) => {
            const selected = activeCategory === slug;
            return (
              <button
                key={slug}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setActiveCategory(slug);
                  setPageIndex(0);
                }}
                className={`min-h-10 shrink-0 rounded-full border px-4 text-sm font-medium transition ${
                  selected
                    ? 'border-[#a86f00] bg-[#a86f00] text-[#fffaf0]'
                    : 'border-[#d7cfbf] bg-white text-ink hover:border-[#a67100] hover:bg-[#faf5e6]'
                }`}
              >
                {label}
              </button>
            );
          },
        )}
      </div>

      <p className="mb-4 text-sm text-muted" aria-live="polite">
        {loading ? 'Đang tải sản phẩm...' : `${filteredProducts.length} sản phẩm`}
      </p>

      {loading ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <div key={n} className="h-56 animate-pulse rounded-xl border border-[#e5dfd3] bg-white" />
          ))}
        </div>
      ) : error ? (
        <p role="alert" className="rounded-lg border border-[#e8c6c2] bg-white py-8 text-center text-sm text-[#8f281b]">
          {error}
        </p>
      ) : visibleProducts.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
          {visibleProducts.map((product) => (
            <CatalogCard
              key={product.id}
              product={product}
              highlighted={product.id === highlightedProductId}
            />
          ))}
        </div>
      ) : (
        <p className="rounded-lg border border-dashed border-[#d7cfbf] py-12 text-center text-sm text-muted">
          Không tìm thấy sản phẩm phù hợp.
        </p>
      )}

      {pageCount > 1 && (
        <nav
          aria-label="Phân trang sản phẩm"
          className="mt-8 flex items-center justify-center gap-4"
        >
          <button
            type="button"
            disabled={pageIndex === 0}
            onClick={() => setPageIndex((current) => current - 1)}
            className="min-h-10 rounded-md border border-[#d7cfbf] px-4 text-sm font-medium text-ink enabled:hover:bg-[#faf5e6] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Trước
          </button>
          <span className="text-sm text-muted">
            Trang {pageIndex + 1} / {pageCount}
          </span>
          <button
            type="button"
            disabled={pageIndex === pageCount - 1}
            onClick={() => setPageIndex((current) => current + 1)}
            className="min-h-10 rounded-md border border-[#d7cfbf] px-4 text-sm font-medium text-ink enabled:hover:bg-[#faf5e6] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Tiếp
          </button>
        </nav>
      )}

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="mx-auto mt-6 block min-h-11 items-center justify-center gap-2 rounded-full border border-[#d7cfbf] bg-white px-5 text-sm font-medium whitespace-nowrap text-ink transition hover:border-[#a67100] hover:bg-[#faf5e6]"
        aria-label="Quay về đầu trang"
      >
        <span aria-hidden="true">↑</span>
        Quay về đầu trang
      </button>
    </section>
  );
}