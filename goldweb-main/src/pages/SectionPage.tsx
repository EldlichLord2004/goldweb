import { useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { GoldPriceSection } from '@/features/gold-prices/GoldPriceSection';
import { ProductCategories } from '@/features/products/ProductCategories';
import type { Product, ProductCategorySlug } from '@/types/product.types';

interface SectionPageProps {
  page: 'products';
}

export function SectionPage({ page }: SectionPageProps) {
  const [activeCategory, setActiveCategory] = useState<ProductCategorySlug>('earrings');
  const [, setSelectedProduct] = useState<Product | null>(null);

  return (
    <MainLayout
      heroSlot={null}
      onSelectProduct={setSelectedProduct}
      showHeaderBanner={false}
      fitViewport={false}
    >
      {page === 'products' && (
        <>
          <GoldPriceSection />
          <ProductCategories
            activeCategory={activeCategory}
            onChangeCategory={setActiveCategory}
          />
        </>
      )}
    </MainLayout>
  );
}