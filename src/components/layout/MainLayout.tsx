import type { ReactNode } from 'react';
import { GeometricBg } from './GeometricBg';
import { Header } from './Header';
import { Footer } from './Footer';
import type { Product } from '@/types/product.types';

interface MainLayoutProps {
  heroSlot: ReactNode;
  children: ReactNode;
  onSelectProduct: (product: Product) => void;
  onOpenCart: () => void;
}

export function MainLayout({
  heroSlot,
  children,
  onSelectProduct,
  onOpenCart,
}: MainLayoutProps) {
  return (
    <div id="top" className="bg-white text-ink">
      <div className="relative isolate bg-[#17201f] text-white">
        <GeometricBg />
        <Header onSelectProduct={onSelectProduct} onOpenCart={onOpenCart} />
        {heroSlot}
      </div>

      <main className="relative pb-16 sm:pb-[8vw]">{children}</main>

      <Footer />
    </div>
  );
}