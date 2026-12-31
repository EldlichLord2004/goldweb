import { useEffect, useState } from 'react';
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

const NAV_ITEMS = [
  { label: 'Trang Chủ', href: '/' },
  { label: 'Sản Phẩm - Dịch Vụ', href: '/products' },
  { label: 'Tin Tức', href: null },
  { label: 'Về Chúng Tôi', href: '/about' },
  { label: 'Tuyển Dụng', href: '/careers', id: 'careers-link' },
  { label: 'Liên Hệ', href: '/contact' },
] as const;

function getCurrentRoute() {
  if (window.location.hash === '#apply') return '/careers';
  return window.location.pathname.replace(/\/+$/, '') || '/';
}

interface HeaderProps {
  onSelectProduct: (product: Product) => void;
  showBanner?: boolean;
}

export function Header({ onSelectProduct, showBanner = true }: HeaderProps) {
  const { totalItems } = useCart();
  const [noticeOpen, setNoticeOpen] = useState(false);
  const [newsOpen, setNewsOpen] = useState(() => window.location.hash === '#news');
  const [currentPath, setCurrentPath] = useState(getCurrentRoute);

  useEffect(() => {
    const syncRoute = () => {
      setCurrentPath(getCurrentRoute());
      if (window.location.hash === '#news') setNewsOpen(true);
    };
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-[#ead49b] text-[#272827] shadow-[0_4px_18px_#00000026]">
        <div className="mx-auto grid w-[calc(100%-2rem)] max-w-[1440px] grid-cols-2 items-center gap-x-4 gap-y-2 py-2 xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
          <div className="col-start-1 row-start-1 w-full max-w-[220px] justify-self-start">
            <ProductSearch onSelectProduct={onSelectProduct} />
          </div>

          <nav
            aria-label="Điều hướng chính"
            className="col-span-2 row-start-2 flex w-full flex-wrap items-center justify-center gap-x-3 gap-y-1 pb-1 text-sm sm:gap-x-5 sm:text-base xl:col-span-1 xl:col-start-2 xl:row-start-1 xl:flex-nowrap xl:gap-x-7 xl:pb-0"
          >
            {NAV_ITEMS.map((item) => {
              if (item.href === null) {
                return (
                  <button
                    key={item.label}
                    type="button"
                    className={`inline-grid min-h-11 shrink-0 place-items-center transition-colors ${
                      newsOpen ? 'font-semibold text-[#6f5000]' : 'font-medium hover:text-[#6f5000]'
                    }`}
                    onClick={() => setNewsOpen(true)}
                  >
                    {item.label}
                  </button>
                );
              }

              const isActive = !newsOpen && currentPath === item.href;

              return (
                <a
                  key={item.href}
                  id={'id' in item ? item.id : undefined}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`inline-grid min-h-11 place-items-center transition-colors ${
                    isActive ? 'font-semibold text-[#6f5000]' : 'font-medium hover:text-[#6f5000]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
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
                <span className="grid min-w-5 place-items-center rounded-full bg-[#272827] px-1 text-xs font-bold text-[#fffaf0]">
                  {totalItems}
                </span>
              )}
            </button>
            <img
              src={`${import.meta.env.BASE_URL}kimthanhlogo.png`}
              alt="Logo Kim Thành 1"
              className="size-14 shrink-0 scale-110 rounded-full object-contain drop-shadow-[0_2px_6px_#00000080] sm:size-16"
            />
          </div>
        </div>

        {showBanner && (
          <div className="relative isolate flex h-[88px] w-full items-center justify-center overflow-hidden bg-[#ead49b]">
          <div
            aria-hidden="true"
            className="absolute inset-0 scale-105 bg-cover bg-center blur-[2px]"
            style={{
              backgroundImage:
                'url("https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1600&q=85")',
            }}
          />
          <div aria-hidden="true" className="absolute inset-0 bg-[#1f1a12]/68" />
          <div className={`${CONTAINER_WRAP} relative py-1 text-center text-white`}>
            <p className="text-2xl leading-7 font-extrabold tracking-[.08em] text-[#fff8e4] drop-shadow-[0_2px_4px_#000] sm:text-3xl sm:leading-8">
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
        open={noticeOpen || newsOpen}
        title="Thông báo"
        onClose={() => {
          setNoticeOpen(false);
          setNewsOpen(false);
        }}
      >
        <div className="space-y-5">
          <p className="text-base leading-relaxed text-muted">{DEVELOPMENT_NOTICE}</p>
          <button
            type="button"
            className={`${GOLD_BUTTON_CLASS} w-full`}
            onClick={() => {
              setNoticeOpen(false);
              setNewsOpen(false);
            }}
          >
            Đóng
          </button>
        </div>
      </Modal>
    </>
  );
}