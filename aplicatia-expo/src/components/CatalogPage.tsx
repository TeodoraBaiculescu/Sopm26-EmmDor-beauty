import React from 'react';

import { InfoPage } from '@/components/InfoPage';
import { ProductGrid } from '@/components/ProductGrid';
import type { Product } from '@/data/products';

export function CatalogPage({
  title,
  subtitle,
  products,
}: {
  title: string;
  subtitle: string;
  products: Product[];
}) {
  return (
    <InfoPage title={title} subtitle={subtitle}>
      <ProductGrid products={products} />
    </InfoPage>
  );
}
