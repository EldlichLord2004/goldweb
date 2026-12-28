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
}

export function MainLayout({
  heroSlot,
  children,
  onSelectProduct,
  showHeaderBanner = true,
}: MainLayoutProps) {
  return (
    <div id="top" className="flex min-h-screen flex-col bg-white text-ink">
      <Header onSelectProduct={onSelectProduct} showBanner={showHeaderBanner} />
      <div className="relative isolate bg-[#17201f] text-white">
        <GeometricBg />
        {heroSlot}
      </div>

      <main className="relative flex-1 pb-12 sm:pb-16">{children}</main>

      <Footer />
    </div>
  );
}