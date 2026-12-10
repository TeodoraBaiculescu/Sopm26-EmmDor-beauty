import React from 'react';

import { CatalogPage } from '@/components/CatalogPage';
import { promoProducts } from '@/data/products';

export default function PromotiiScreen() {
  return (
    <CatalogPage
      title="Promoții -40% reducere"
      subtitle="Produsele preferate la prețuri speciale"
      products={promoProducts}
    />
  );
}
