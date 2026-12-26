import { useEffect, useState } from 'react';
import { CONTAINER_WRAP } from '@/components/layout/Header';
import { CARD_TONES } from '@/data/products.mock';
import { productService } from '@/services/productService';
import type { Product } from '@/types/product.types';
import { CountdownTimer } from './CountdownTimer';
import { ProductCard } from './ProductCard';

export function DiscountSection({ onOpenDetail }: { onOpenDetail: (product: Product) => void }) {
  const [deals, setDeals] = useState<Product[]>([]);

  useEffect(() => {
    productService.getDiscountedDeals().then(setDeals);
  }, []);

  return (
    <section aria-labelledby="discount-title" className={`${CONTAINER_WRAP} mt-12 sm:mt-[5.3vw]`}>
      <div className="mb-5 flex flex-wrap items-center gap-3 sm:mb-9 sm:gap-5">
        <h2 id="discount-title" className="text-lg font-medium sm:text-xl">
          Ưu đãi hôm nay
        </h2>
        <span className="flex-1 border-t border-[#dedbd5]" aria-hidden="true" />
        <CountdownTimer />
        <span className="flex-1 border-t border-[#dedbd5]" aria-hidden="true" />
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5 lg:gap-x-6 lg:gap-y-9">
        {deals.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            toneClass={CARD_TONES[index % CARD_TONES.length]}
            onOpenDetail={onOpenDetail}
          />
        ))}
      </div>
    </section>
  );
}