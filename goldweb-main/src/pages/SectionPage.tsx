import { useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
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
      fitViewport={page === 'products'}
    >
      {page === 'products' && (
        <>
          <GoldPriceSection />
          <ProductCategories
            activeCategory={activeCategory}
            onChangeCategory={setActiveCategory}
            onOpenDetail={setSelectedProduct}
          />
          
        </>
      )}
    </MainLayout>
  );
}
