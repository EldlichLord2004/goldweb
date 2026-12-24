import { useEffect, useState } from 'react';
import { CartProvider } from '@/context/CartContext';
import { HomePage } from '@/pages/HomePage';
import { CareersPage } from '@/pages/CareersPage';

export default function App() {
  const [isCareers, setIsCareers] = useState(() => window.location.hash === '#apply');

  useEffect(() => {
    const syncPage = () => setIsCareers(window.location.hash === '#apply');
    window.addEventListener('hashchange', syncPage);
    return () => window.removeEventListener('hashchange', syncPage);
  }, []);

  return (
    <CartProvider>
      {isCareers ? <CareersPage /> : <HomePage />}
    </CartProvider>
  );
}