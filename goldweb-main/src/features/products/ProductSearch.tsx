import { useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/common/Icon';
import { productService } from '@/services/productService';
import type { Product } from '@/types/product.types';

type RouteMatch = {
  label: string;
  href: string;
  keywords: string[];
};

const ROUTE_MATCHES: RouteMatch[] = [
  {
    label: 'Tin tức',
    href: '/#news',
    keywords: ['tin tuc', 'gia vang hom nay', 'gia vang', 'vang hom nay', 'gia'],
  },
  {
    label: 'Liên hệ',
    href: '/contact',
    keywords: ['lien he', 'dia chi', 'hotline', 'so dien thoai', 'so'],
  },
  {
    label: 'Tuyển dụng',
    href: '/careers',
    keywords: [
      'tuyen dung',
      'cong viec',
      'nganh nghe',
      'co hoi viec lam',
      'viec lam',
      'viec',
    ],
  },
];

function normalizeText(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('vi')
    .replace(/\s+/g, ' ')
    .trim();
}

function includesKeyword(query: string, keyword: string) {
  const normalizedKeyword = normalizeText(keyword);
  return query === normalizedKeyword || query.includes(normalizedKeyword);
}

export function ProductSearch({ onSelectProduct }: { onSelectProduct: (product: Product) => void }) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [matches, setMatches] = useState<Product[]>([]);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let active = true;
    if (!query.trim()) {
      setMatches([]);
      return;
    }
    productService.searchProducts(query).then((results) => {
      if (active) setMatches(results);
    });
    return () => {
      active = false;
    };
  }, [query]);

  const normalizedQuery = normalizeText(query);
  const routeMatches = ROUTE_MATCHES.filter((route) =>
    route.keywords.some((keyword) => includesKeyword(normalizedQuery, keyword)),
  );
  const showResults = open && normalizedQuery.length > 0;

  return (
    <form
      role="search"
      className="relative min-w-0 flex-1 md:w-52 lg:w-64"
      onSubmit={(event) => {
        event.preventDefault();
        if (routeMatches.length === 1) {
          window.location.assign(routeMatches[0].href);
          return;
        }
        if (normalizedQuery && matches.length === 1) {
          window.location.assign(`/products?product=${encodeURIComponent(matches[0].id)}`);
          setOpen(false);
          return;
        }
        setOpen(true);
        searchRef.current?.focus();
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && showResults) {
          event.preventDefault();
          searchRef.current?.focus();
          setOpen(false);
        }
      }}
    >
      <label className="sr-only" htmlFor="query">
        Tìm kiếm sản phẩm và danh mục
      </label>
      <div className="flex items-center gap-1 rounded-md border border-[#a79959] bg-[#202a28] pl-3">
        <input
          id="query"
          ref={searchRef}
          type="search"
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          placeholder="Tìm sản phẩm hoặc danh mục…"
          aria-controls="product-search-results"
          className="min-h-11 min-w-0 flex-1 rounded-sm bg-transparent text-sm text-white placeholder:text-[#d9ded9]"
        />
        <button
          type="submit"
          aria-label="Tìm kiếm"
          className="grid size-11 shrink-0 place-items-center rounded-md text-gold hover:bg-[#394038]"
        >
          <Icon name="search" />
        </button>
      </div>

      <div
        id="product-search-results"
        hidden={!showResults}
        className="absolute inset-x-0 top-full z-10 mt-2 max-h-64 overflow-auto rounded-lg border border-[#eeeae4] bg-white p-2 text-ink shadow-xl"
      >
        <p role="status" className="px-2 py-2 text-sm text-muted">
          {routeMatches.length > 0 && 'Kết quả danh mục'}
        </p>
        {routeMatches.map((route) => (
          <a
            key={route.href}
            href={route.href}
            className="flex min-h-11 w-full items-center rounded px-2 text-left text-sm font-medium hover:bg-[#f4efe1]"
            onClick={() => setOpen(false)}
          >
            {route.label}
          </a>
        ))}
        {matches.map((product) => (
          <button
            key={product.id}
            type="button"
            className="flex min-h-11 w-full items-center justify-between gap-2 rounded px-2 text-left text-sm hover:bg-[#f4efe1]"
            onClick={() => {
              setOpen(false);
              window.location.assign(`/products?product=${encodeURIComponent(product.id)}`);
            }}
          >
            <span className="truncate">{product.title}</span>
          </button>
        ))}
      </div>
    </form>
  );
}