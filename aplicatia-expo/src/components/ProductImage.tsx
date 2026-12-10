import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import type { ImageResizeMode, ImageStyle, StyleProp, ViewStyle } from 'react-native';

import type { Product } from '@/data/products';
import { colors } from '@/theme';

type ProductImageProps = {
  product: Product;
  style?: StyleProp<ViewStyle & ImageStyle>;
  resizeMode?: ImageResizeMode;
};

/**
 * Cadru cu dimensiuni explicite + imagine care umple complet cadrul.
 * Astfel imaginea are mereu o înălțime reală pe telefon, în loc să depindă
 * doar de `aspectRatio` (care pe unele dispozitive lăsa un dreptunghi gol).
 */
export function ProductImage({ product, style, resizeMode = 'contain' }: ProductImageProps) {
  return (
    <View style={[styles.frame, style]}>
      <Image
        source={product.img}
        style={styles.image}
        resizeMode={resizeMode}
        accessibilityLabel={product.name}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    width: '100%',
    backgroundColor: colors.surface,
    overflow: 'hidden',
  },
  image: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
});
