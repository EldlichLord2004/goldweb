import { useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/common/Icon';
import { productService } from '@/services/productService';
import { formatVND } from '@/utils/format';
import type { Product } from '@/types/product.types';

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

  const showResults = open && query.trim().length > 0;

  return (
    <form
      role="search"
      className="relative min-w-0 flex-1 md:w-52 lg:w-64"
      onSubmit={(event) => {
        event.preventDefault();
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
        Tìm kiếm sản phẩm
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
          placeholder="Tìm sản phẩm…"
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
          {matches.length
            ? `Tìm thấy ${matches.length} sản phẩm`
            : 'Không tìm thấy sản phẩm phù hợp.'}
        </p>
        {matches.map((product) => (
          <button
            key={product.id}
            type="button"
            className="flex min-h-11 w-full items-center justify-between gap-2 rounded px-2 text-left text-sm hover:bg-[#f4efe1]"
            onClick={() => {
              setOpen(false);
              onSelectProduct(product);
            }}
          >
            <span className="truncate">{product.title}</span>
            <span className="shrink-0 font-semibold text-[#795700]">
              {formatVND(product.price)}
            </span>
          </button>
        ))}
      </div>
    </form>
  );
}