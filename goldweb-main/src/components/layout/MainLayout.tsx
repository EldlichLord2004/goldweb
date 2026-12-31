import type { ReactNode } from 'react';
import { GeometricBg } from './GeometricBg';
import { Header } from './Header';
import { Footer } from './Footer';
import type { Product } from '@/types/product.types';

interface MainLayoutProps {
  heroSlot: ReactNode;
  children: ReactNode;
  onSelectProduct: (product: Product) => void;
  showHeaderBanner?: boolean;
  fitViewport?: boolean;
}

export function MainLayout({
  heroSlot,
  children,
  onSelectProduct,
  showHeaderBanner = true,
  fitViewport = false,
}: MainLayoutProps) {
  return (
    <div id="top" className={`bg-white text-ink ${fitViewport ? 'h-dvh overflow-hidden' : ''}`}>
      <Header onSelectProduct={onSelectProduct} showBanner={showHeaderBanner} />
      {heroSlot && (
        <div className="relative isolate bg-[#c68a00] text-[#fffaf0]">
          <GeometricBg />
          {heroSlot}
        </div>
      )}

      <main
        className={
          fitViewport
            ? 'relative h-[calc(100dvh-176px)] overflow-hidden xl:h-[calc(100dvh-132px)]'
            : 'relative pb-28 sm:pb-24'
        }
      >
        {children}
      </main>

      <Footer />
    </div>
  );
}