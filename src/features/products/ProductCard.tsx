import styles from './ProductCard.module.scss';
import { Placeholder } from '@/components/common/Placeholder';
import { useCart } from '@/context/CartContext';
import type { Product } from '@/types/product.types';

interface ProductCardProps {
  product: Product;
  toneClass: string;
  onOpenDetail: (product: Product) => void;
}

export function ProductCard({ product, toneClass, onOpenDetail }: ProductCardProps) {
  const { addItem } = useCart();
  const originalPrice = product.discountPercent
    ? Math.round(product.price / (1 - product.discountPercent / 100))
    : null;

  return (
    <article className={styles.card}>
      {product.imageUrl ? (
        <img
          src={product.imageUrl}
          alt={product.title}
          loading="lazy"
          className="aspect-[5/4] w-full rounded-lg object-cover"
        />
      ) : (
        <Placeholder
          compact
          label={`${product.title} image placeholder`}
          className={`aspect-[5/4] w-full rounded-lg ${toneClass}`}
        />
      )}

      <h3 className="mt-3 text-sm font-medium text-ink">{product.title}</h3>

      <div className="mt-1 flex items-center justify-between text-xs text-muted">
        <span>
          <span className="text-[#8b6700]" aria-hidden="true">★ </span>
          {product.rating}
        </span>
        {product.goldPurity && (
          <span className="rounded bg-[#faf5e6] px-1.5 py-0.5 font-medium text-[#795700]">
            {product.goldPurity}
          </span>
        )}
      </div>

      <div className="mt-2 mb-3">
        <div className="flex flex-wrap items-center justify-between gap-1 text-sm font-semibold">
          <span>${product.price}</span>
          {product.discountPercent && (
            <span className={styles.discountBadge}>−{product.discountPercent}%</span>
          )}
        </div>
        {originalPrice && (
          <div className="text-xs text-muted line-through">${originalPrice}</div>
        )}
      </div>

      <div className="mt-auto flex flex-col gap-2">
        <button
          type="button"
          onClick={() => onOpenDetail(product)}
          className="inline-flex min-h-10 w-full items-center justify-center rounded-md bg-gold px-3 text-sm font-medium text-ink hover:bg-[#eab500]"
        >
          See More Details
        </button>
        <button
          type="button"
          onClick={() => addItem(product)}
          className="inline-flex min-h-9 w-full items-center justify-center rounded-md border border-[#d6cfc2] px-3 text-xs font-medium text-ink hover:bg-[#faf5e6]"
        >
          Add to Bag
        </button>
      </div>
    </article>
  );
}