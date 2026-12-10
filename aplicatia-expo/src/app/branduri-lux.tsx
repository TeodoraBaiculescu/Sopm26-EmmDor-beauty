import React from 'react';

import { CatalogPage } from '@/components/CatalogPage';
import { luxuryProducts } from '@/data/products';

export default function BranduriLuxScreen() {
  return (
    <CatalogPage
      title="Branduri de lux"
      subtitle="Dior, Huda Beauty, Rare Beauty, Fenty Beauty, YSL"
      products={luxuryProducts}
    />
  );
}
