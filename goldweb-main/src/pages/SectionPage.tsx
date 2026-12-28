import { useState } from 'react';
import { Modal } from '@/components/common/Modal';
import { CONTAINER_WRAP } from '@/components/layout/Header';
import { MainLayout } from '@/components/layout/MainLayout';
import { GoldPriceSection } from '@/features/gold-prices/GoldPriceSection';
import { ProductCategories } from '@/features/products/ProductCategories';
import { formatVND } from '@/utils/format';
import type { Product, ProductCategorySlug } from '@/types/product.types';

type SectionPageName = 'products';

const PAGE_COPY: Record<SectionPageName, { title: string; description: string }> = {
  products: {
    title: 'Sản Phẩm - Dịch Vụ',
    description: 'Khám phá các mẫu trang sức vàng và cập nhật giá vàng tham khảo.',
  },
};

interface SectionPageProps {
  page: SectionPageName;
}

export function SectionPage({ page }: SectionPageProps) {
  const [activeCategory, setActiveCategory] = useState<ProductCategorySlug>('bracelets');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const content = PAGE_COPY[page];

  return (
    <MainLayout
      heroSlot={ null
        // <div className={`${CONTAINER_WRAP} relative py-8 text-center sm:py-12`}>
        //   <p className="text-xs font-semibold tracking-[.18em] text-[#f4d875] uppercase">
        //     Kim Thành 1
        //   </p>
        //   <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-5xl">{content.title}</h1>
        //   <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#e5e9e6] sm:text-base">
        //     {content.description}
        //   </p>
        // </div>
      }
      onSelectProduct={setSelectedProduct}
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

      <Modal
        open={!!selectedProduct}
        title={selectedProduct?.title ?? ''}
        onClose={() => setSelectedProduct(null)}
      >
        {selectedProduct && (
          <div className="space-y-3 text-sm text-muted">
            <p>{selectedProduct.description ?? 'Sản phẩm trang sức vàng cao cấp.'}</p>
            <p>
              Tuổi vàng: {selectedProduct.goldPurity ?? '18K'} · Trọng lượng:{' '}
              {selectedProduct.weightGram ?? 3.0}g
            </p>
            <p className="text-base font-semibold text-ink">
              {formatVND(selectedProduct.price)}
            </p>
          </div>
        )}
      </Modal>
    </MainLayout>
  );
}
