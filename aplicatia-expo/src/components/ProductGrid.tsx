import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { ProductCard } from '@/components/ProductCard';
import type { Product } from '@/data/products';
import { spacing } from '@/theme';

export function ProductGrid({ products }: { products: Product[] }) {
  // Măsurăm lățimea reală a grilei ca să calculăm o coloană exactă.
  // Astfel imaginea are înălțime fixă (pătrat), fără dreptunghiuri goale.
  const [gridWidth, setGridWidth] = useState(0);
  const gap = spacing.md;
  const itemWidth = gridWidth > 0 ? (gridWidth - gap) / 2 : undefined;

  return (
    <View
      style={styles.grid}
      onLayout={(event) => setGridWidth(event.nativeEvent.layout.width)}
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} width={itemWidth} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    columnGap: spacing.md,
    rowGap: spacing.md,
  },
});
