import { Brand } from '@/components/common/Brand';
import { Icon } from '@/components/common/Icon';
import { ProductSearch } from '@/features/products/ProductSearch';
import { useCart } from '@/context/CartContext';
import type { Product } from '@/types/product.types';

export const CONTAINER_WRAP = 'mx-auto w-[calc(100%-2rem)] max-w-[1224px] sm:w-[85%]';
export const GOLD_BUTTON_CLASS =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-gold px-5 text-center text-sm font-medium text-ink hover:bg-[#eab500]';

interface HeaderProps {
  onSelectProduct: (product: Product) => void;
  onOpenCart: () => void;
}

export function Header({ onSelectProduct, onOpenCart }: HeaderProps) {
  const { totalItems } = useCart();

  return (
    <header
      className={`${CONTAINER_WRAP} relative z-20 flex flex-wrap items-center gap-x-5 gap-y-1 py-2 lg:gap-x-10`}
    >
      <Brand />

      <nav
        aria-label="Điều hướng chính"
        className="flex w-full flex-wrap items-center gap-x-3 min-[360px]:gap-x-5 sm:w-auto lg:gap-x-7"
      >
        <a
          className="inline-grid min-h-11 min-w-11 place-items-center text-sm font-medium text-gold"
          href="#top"
        >
          Trang chủ
        </a>
        <a
          className="inline-grid min-h-11 min-w-11 place-items-center text-sm font-medium hover:text-gold"
          href="#articles"
        >
          Tin tức
        </a>
        <a
          className="inline-grid min-h-11 min-w-11 place-items-center text-sm font-medium hover:text-gold"
          href="#contact"
        >
          Liên hệ
        </a>
        <a
          className="inline-grid min-h-11 min-w-11 place-items-center text-sm font-medium hover:text-gold"
          href="#about"
        >
          Về chúng tôi
        </a>
        <a id="careers-link" href="#apply" className={`${GOLD_BUTTON_CLASS} px-3`}>
          Tuyển dụng
        </a>
      </nav>

      <div className="flex w-full items-center gap-2 md:ml-auto md:w-auto">
        <ProductSearch onSelectProduct={onSelectProduct} />

        <button
          type="button"
          aria-label={`Giỏ hàng (${totalItems} sản phẩm)`}
          className="relative grid size-11 shrink-0 place-items-center hover:text-gold"
          onClick={onOpenCart}
        >
          <Icon name="bag" />
          {totalItems > 0 && (
            <span className="absolute top-1 right-1 grid min-w-4 place-items-center rounded-full bg-gold px-1 text-[10px] font-bold text-ink">
              {totalItems}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}