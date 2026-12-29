import { useState } from 'react';
import { Icon } from '@/components/common/Icon';
import { Modal } from '@/components/common/Modal';
import { Placeholder } from '@/components/common/Placeholder';
import { GOLD_BUTTON_CLASS } from '@/components/layout/Header';
import { MainLayout } from '@/components/layout/MainLayout';
import { useCart } from '@/context/CartContext';
import { CARD_TONES } from '@/data/products.mock';
import { CartDialog } from '@/features/cart/CartDialog';
import { BlogSection } from '@/features/editorial/BlogSection';
import { EditorialSection } from '@/features/editorial/EditorialSection';
import { GoldPriceSection } from '@/features/gold-prices/GoldPriceSection';
import { CollectionHighlights } from '@/features/hero/CollectionHighlights';
import { HeroCarousel } from '@/features/hero/HeroCarousel';
import { DiscountSection } from '@/features/products/DiscountSection';
import { ProductCategories } from '@/features/products/ProductCategories';
import { JewelryShowcase } from '@/features/showcase/JewelryShowcase';
import { formatVND } from '@/utils/format';
import type { Product, ProductCategorySlug } from '@/types/product.types';

type InfoDialog = {
  title: string;
  description: string;
  product?: Product;
} | null;

export function HomePage() {
  const [activeCategory, setActiveCategory] = useState<ProductCategorySlug>('bracelets');
  const [infoDialog, setInfoDialog] = useState<InfoDialog>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const { addItem } = useCart();

  const openProductModal = (product: Product) => {
    setInfoDialog({
      title: product.title,
      description: product.description ?? 'Sản phẩm trang sức vàng cao cấp.',
      product,
    });
  };

  return (
    <MainLayout
      heroSlot={<HeroCarousel />}
      onSelectProduct={openProductModal}
    >
      <CollectionHighlights />

      <DiscountSection onOpenDetail={openProductModal} />

      

      <JewelryShowcase onBrowseCategory={setActiveCategory} />

      {/* <GoldPriceSection /> */}

      {/* <ProductCategories
        activeCategory={activeCategory}
        onChangeCategory={setActiveCategory}
        onOpenDetail={openProductModal}
      /> */}

      {/* <BlogSection
        onSelectArticle={(article) =>
          setInfoDialog({ title: article.title, description: article.excerpt })
        }
      /> */}
      <EditorialSection
        id="about"
        title="Về chúng tôi"
        spacing="mt-14 scroll-mt-56 sm:mt-[7vw] lg:scroll-mt-48"
      >
        <p className="mt-3 max-w-[28rem] text-sm leading-relaxed text-muted sm:text-base">
          Bộ sưu tập của chúng tôi quy tụ các mẫu vòng tay, dây chuyền và bông tai vàng chuẩn tuổi.
          Khám phá từ những thiết kế tối giản đeo hằng ngày đến các tuyệt tác nổi bật cho dịp trọng
          đại.
        </p>
        <a href="#showcase" className={`${GOLD_BUTTON_CLASS} mt-5`}>
          Khám phá bộ sưu tập <Icon name="arrow" />
        </a>
      </EditorialSection>

      <Modal
        open={!!infoDialog}
        title={infoDialog?.title ?? ''}
        onClose={() => setInfoDialog(null)}
      >
        {infoDialog && (
          <div>
            {infoDialog.product && (
              <Placeholder
                className={`mb-4 aspect-[5/3] rounded-lg ${CARD_TONES[0]}`}
                label={infoDialog.product.title}
              />
            )}
            <p className="text-sm text-muted">{infoDialog.description}</p>
            {infoDialog.product && (
              <div className="mt-4 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted">
                    Tuổi vàng: {infoDialog.product.goldPurity ?? '18K'} · Trọng lượng:{' '}
                    {infoDialog.product.weightGram ?? 3.0}g
                  </span>
                  <span className="text-base font-semibold">
                    {formatVND(infoDialog.product.price)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    addItem(infoDialog.product!);
                    setInfoDialog(null);
                    setCartOpen(true);
                  }}
                  className={`${GOLD_BUTTON_CLASS} w-full`}
                >
                  Thêm vào giỏ hàng
                </button>
              </div>
            )}
          </div>
        )}
      </Modal>

      <CartDialog open={cartOpen} onClose={() => setCartOpen(false)} />
    </MainLayout>
  );
}