import { CartProvider } from '@/context/CartContext';
import { HomePage } from '@/pages/HomePage';
import { AboutPage } from '@/pages/AboutPage';
import { CareersPage } from '@/pages/CareersPage';
import { SectionPage } from '@/pages/SectionPage';
import { ContactPage } from '@/pages/ContactPage';

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';

  return (
    <CartProvider>
      {path === '/careers' || window.location.hash === '#apply' ? (
        <CareersPage />
      ) : path === '/products' ? (
        <SectionPage page="products" />
      ) : path === '/about' ? (
        <AboutPage />
      ) : path === '/contact' ? (
        <ContactPage />
      ) : (
        <HomePage />
      )}
    </CartProvider>
  );
}