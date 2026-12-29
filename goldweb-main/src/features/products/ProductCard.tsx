import { useEffect, useState } from 'react';
import styles from './ProductCard.module.scss';
import { Placeholder } from '@/components/common/Placeholder';
import { useCart } from '@/context/CartContext';
import { formatVND } from '@/utils/format';
import type { Product } from '@/types/product.types';

interface ProductCardProps {
  product: Product;
  toneClass: string;
}

export function ProductCard({ product, toneClass }: ProductCardProps) {
  const { addItem } = useCart();
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [product.imageUrl]);

  const originalPrice = product.discountPercent
    ? Math.round(product.price / (1 - product.discountPercent / 100))
    : null;

  return (
    <article className={styles.card}>
      {product.imageUrl && !imgError ? (
        <img
          src={product.imageUrl}
          alt={product.title}
          loading="lazy"
          onError={() => setImgError(true)}
          className="aspect-[5/4] w-full rounded-lg object-cover"
        />
      ) : (
        <Placeholder
          compact
          label={`Ảnh ${product.title}`}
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
            Vàng {product.goldPurity}
          </span>
        )}
      </div>

      <div className="mt-2 mb-3">
        <div className="flex flex-wrap items-center justify-between gap-1 text-sm font-semibold">
          <span>{product.price > 0 ? formatVND(product.price) : 'Liên hệ báo giá'}</span>
          {product.discountPercent && (
            <span className={styles.discountBadge}>−{product.discountPercent}%</span>
          )}
        </div>
        {originalPrice && product.price > 0 && (
          <div className="text-xs text-muted line-through">{formatVND(originalPrice)}</div>
        )}
      </div>

      <div className="mt-auto flex flex-col gap-2">
        <button
          type="button"
          onClick={() => addItem(product)}
          className="inline-flex min-h-9 w-full items-center justify-center rounded-md border border-[#d6cfc2] px-3 text-xs font-medium text-ink hover:bg-[#faf5e6]"
        >
          Thêm vào giỏ
        </button>
      </div>
    </article>
  );
}