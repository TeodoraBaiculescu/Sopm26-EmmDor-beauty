import React from 'react';

import { CatalogPage } from '@/components/CatalogPage';
import { budgetProducts } from '@/data/products';

export default function BranduriAccesibileScreen() {
  return (
    <CatalogPage
      title="Branduri accesibile"
      subtitle="Essence, Catrice, L'Oréal, Maybelline"
      products={budgetProducts}
    />
  );
}
