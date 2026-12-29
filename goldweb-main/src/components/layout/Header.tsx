import { useState } from 'react';
import { Icon } from '@/components/common/Icon';
import { Modal } from '@/components/common/Modal';
import { ProductSearch } from '@/features/products/ProductSearch';
import { useCart } from '@/context/CartContext';
import type { Product } from '@/types/product.types';

export const CONTAINER_WRAP = 'mx-auto w-[calc(100%-2rem)] max-w-[1224px] sm:w-[85%]';
export const GOLD_BUTTON_CLASS =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-gold px-5 text-center text-sm font-medium text-ink hover:bg-[#eab500]';

const DEVELOPMENT_NOTICE =
  'Tính năng này đang được phát triển, rất xin lỗi quý khách vì sự bất tiện này';

interface HeaderProps {
  onSelectProduct: (product: Product) => void;
  showBanner?: boolean;
}

export function Header({ onSelectProduct, showBanner = true }: HeaderProps) {
  const { totalItems } = useCart();
  const [noticeOpen, setNoticeOpen] = useState(false);
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
  const navigationRoutes = [
    { path: '/', label: 'Trang Chủ' },
    { path: '/products', label: 'Sản Phẩm - Dịch Vụ' },
    { path: '/about', label: 'Về Chúng Tôi' },
    { path: '/careers', label: 'Tuyển Dụng' },
    { path: '/contact', label: 'Liên Hệ' },
  ];
  const linkClass = (path: string) =>
    `relative inline-grid min-h-11 touch-manipulation cursor-pointer place-items-center rounded-md px-2 text-center font-medium text-white/90 transition-[color,background-color,transform] duration-150 [@media(hover:hover)]:hover:bg-white/10 [@media(hover:hover)]:hover:text-gold active:scale-[0.96] active:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
      currentPath === path
        ? path === '/'
          ? 'bg-white/10 text-white after:absolute after:right-2 after:bottom-1 after:left-2 after:h-0.5 after:rounded-full after:bg-gold'
          : 'bg-white/10 font-semibold text-gold after:absolute after:right-2 after:bottom-1 after:left-2 after:h-0.5 after:rounded-full after:bg-gold'
        : ''
    }`;

  return (
    <>
      <header className="sticky top-0 z-50 w-full shadow-[0_4px_18px_#00000026]">
        <div className="bg-[#10251f] text-white">
          <div className="mx-auto grid w-[calc(100%-2rem)] max-w-[1440px] grid-cols-2 items-center gap-x-4 gap-y-2 py-2 xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
            <div className="col-start-1 row-start-1 w-full max-w-[220px] justify-self-start">
              <ProductSearch onSelectProduct={onSelectProduct} />
            </div>

            <nav
              aria-label="Điều hướng chính"
              className="col-span-2 row-start-2 flex w-full flex-wrap items-center justify-center gap-x-3 gap-y-1 pb-1 text-sm sm:gap-x-5 sm:text-base xl:col-span-1 xl:col-start-2 xl:row-start-1 xl:flex-nowrap xl:gap-x-7 xl:pb-0"
            >
              {navigationRoutes.slice(0, 2).map((route) => (
                <a
                  key={route.path}
                  href={route.path}
                  aria-current={currentPath === route.path ? 'page' : undefined}
                  className={linkClass(route.path)}
                >
                  {route.label}
                </a>
              ))}
              <button
                type="button"
                className="inline-grid min-h-11 touch-manipulation cursor-pointer shrink-0 place-items-center rounded-md px-2 font-medium text-white/90 transition-[color,background-color,transform] duration-150 [@media(hover:hover)]:hover:bg-white/10 [@media(hover:hover)]:hover:text-gold active:scale-[0.96] active:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                onClick={() => setNoticeOpen(true)}
              >
                Tin Tức
              </button>
              {navigationRoutes.slice(2).map((route) => (
                <a
                  key={route.path}
                  id={route.path === '/careers' ? 'careers-link' : undefined}
                  href={route.path}
                  aria-current={currentPath === route.path ? 'page' : undefined}
                  className={linkClass(route.path)}
                >
                  {route.label}
                </a>
              ))}
            </nav>

            <div className="col-start-2 row-start-1 flex w-full max-w-[220px] items-center justify-end gap-2 justify-self-end xl:col-start-3">
              <button
                type="button"
                aria-label={`Giỏ hàng (${totalItems} sản phẩm)`}
                className="relative inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-gold px-3 text-sm font-semibold text-ink shadow-md transition hover:bg-[#f3ca35] hover:shadow-lg sm:px-4"
                onClick={() => setNoticeOpen(true)}
              >
                <Icon name="bag" className="size-5" />
                <span className="hidden sm:inline">Giỏ hàng</span>
                {totalItems > 0 && (
                  <span className="grid min-w-5 place-items-center rounded-full bg-[#10251f] px-1 text-xs font-bold text-white">
                    {totalItems}
                  </span>
                )}
              </button>
              <img
                src="/favicon.png"
                alt="Logo Kim Thành 1"
                className="size-10 shrink-0 rounded-full object-contain"
              />
            </div>
          </div>
        </div>

        {showBanner && (
          <div className="relative isolate flex h-[120px] w-full items-center justify-center overflow-hidden bg-[#10251f]">
            <div
              aria-hidden="true"
              className="absolute inset-0 scale-105 bg-cover bg-center blur-[2px]"
              style={{
                backgroundImage:
                  'url("https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=1600&q=85")',
              }}
            />
            <div aria-hidden="true" className="absolute inset-0 bg-[#10251f]/60" />
            <div className={`${CONTAINER_WRAP} relative py-1 text-center text-white`}>
              <p className="text-3xl leading-8 font-extrabold tracking-[.08em] text-[#fff8e4] drop-shadow-[0_2px_4px_#000] sm:text-4xl sm:leading-10">
                KIM THÀNH 1
              </p>
              <div
                aria-hidden="true"
                className="mx-auto my-1 h-px w-14 bg-gradient-to-r from-transparent via-gold to-transparent"
              />
              <div className="space-y-0.5">
                <p className="text-[11px] leading-[1.3] sm:text-[13px] sm:leading-5">
                  Chuyên: Trao Đổi, Mua Bán, Gia Công Các Loại{' '}
                  <span className="font-semibold text-[#ffe28a]">Vàng 9999, 18k, 14k...</span>
                </p>
                <p className="text-[11px] leading-[1.3] sm:text-[13px] sm:leading-5">
                  Dịch Vụ Cầm Đồ{' '}
                  <span className="font-semibold text-[#ffe28a]">Lãi Suất Hấp Dẫn</span>
                </p>
              </div>
            </div>
          </div>
        )}
      </header>

      <Modal
        open={noticeOpen}
        title="Thông báo"
        onClose={() => setNoticeOpen(false)}
      >
        <div className="space-y-5">
          <p className="text-base leading-relaxed text-muted">{DEVELOPMENT_NOTICE}</p>
          <button
            type="button"
            className={`${GOLD_BUTTON_CLASS} w-full`}
            onClick={() => setNoticeOpen(false)}
          >
            Đóng
          </button>
        </div>
      </Modal>
    </>
  );
}