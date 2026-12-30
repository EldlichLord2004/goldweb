import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { ProductCatalog } from "@/features/products/ProductCatalog";
import type { Product } from "@/types/product.types";

interface SectionPageProps {
  page: "products";
}

export function SectionPage({ page }: SectionPageProps) {
  const [, setSelectedProduct] = useState<Product | null>(null);

  return (
    <MainLayout heroSlot={null} onSelectProduct={setSelectedProduct} showHeaderBanner={false}>
      {page === "products" && <ProductCatalog />}
    </MainLayout>
  );
}
