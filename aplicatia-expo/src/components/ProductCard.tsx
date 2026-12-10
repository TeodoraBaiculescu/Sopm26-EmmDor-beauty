import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { ProductImage } from '@/components/ProductImage';
import type { Product } from '@/data/products';
import { useStore } from '@/store/store';
import { colors, fonts, radius, spacing } from '@/theme';
import { formatPrice } from '@/utils/format';

export function ProductCard({
  product,
  style,
  width,
}: {
  product: Product;
  style?: StyleProp<ViewStyle>;
  width?: number;
}) {
  const { favorites, toggleFavorite, addToCart } = useStore();
  const isFavorite = favorites.includes(product.id);

  const openDetails = () =>
    router.push({ pathname: '/produs/[id]', params: { id: String(product.id) } });

  // Când știm lățimea coloanei, forțăm o imagine pătrată cu înălțime reală.
  const imageStyle = width ? { height: width - 2 } : null;

  return (
    <View style={[styles.card, width ? { width } : null, style]}>
      <Pressable style={styles.imageWrap} onPress={openDetails} accessibilityRole="button">
        <ProductImage product={product} style={[styles.image, imageStyle]} />
      </Pressable>

      <Pressable
        style={styles.favButton}
        onPress={() => toggleFavorite(product.id)}
        accessibilityRole="button"
        accessibilityLabel={
          isFavorite ? `Elimină ${product.name} din favorite` : `Adaugă ${product.name} la favorite`
        }
      >
        <Ionicons
          name={isFavorite ? 'heart' : 'heart-outline'}
          size={18}
          color={isFavorite ? colors.sale : colors.text}
        />
      </Pressable>

      {product.oldPrice ? (
        <View style={[styles.tag, styles.saleTag]}>
          <Text style={styles.tagText}>-40% OFF</Text>
        </View>
      ) : product.badge ? (
        <View style={styles.tag}>
          <Text style={styles.tagText}>{product.badge}</Text>
        </View>
      ) : null}

      <View style={styles.info}>
        <Text style={styles.brand}>{product.brand}</Text>
        <Pressable onPress={openDetails}>
          <Text style={styles.name} numberOfLines={2}>
            {product.name}
          </Text>
        </Pressable>

        {product.variant ? (
          <Text style={styles.variant} numberOfLines={1}>
            {product.variant}
          </Text>
        ) : null}

        <View style={styles.priceRow}>
          {product.oldPrice ? (
            <Text style={styles.oldPrice}>{formatPrice(product.oldPrice)}</Text>
          ) : null}
          <Text style={[styles.price, product.oldPrice ? styles.salePrice : null]}>
            {formatPrice(product.price)}
          </Text>
        </View>

        <Pressable
          style={styles.addButton}
          onPress={() => addToCart(product.id)}
          accessibilityRole="button"
          accessibilityLabel={`Adaugă ${product.name} în coș`}
        >
          <Text style={styles.addButtonText}>Adaugă în coș</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    overflow: 'hidden',
  },
  imageWrap: {
    backgroundColor: colors.surface,
  },
  image: {
    aspectRatio: 1,
  },
  favButton: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    width: 32,
    height: 32,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(255,255,255,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    zIndex: 2,
  },
  tag: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.sm,
    backgroundColor: colors.gold,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: radius.sm,
    zIndex: 2,
  },
  saleTag: {
    backgroundColor: colors.sale,
  },
  tagText: {
    color: colors.black,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  info: {
    padding: spacing.md,
    gap: 4,
  },
  brand: {
    color: colors.textMuted,
    fontSize: 9.5,
    fontWeight: '700',
    letterSpacing: 1.1,
    textTransform: 'uppercase',
  },
  name: {
    fontFamily: fonts.heading,
    color: colors.text,
    fontSize: 13,
    lineHeight: 18,
    minHeight: 36,
  },
  variant: {
    color: colors.textLight,
    fontSize: 10.5,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: spacing.sm,
    marginTop: 2,
  },
  oldPrice: {
    color: colors.textLight,
    fontSize: 11,
    textDecorationLine: 'line-through',
  },
  price: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '700',
  },
  salePrice: {
    color: colors.sale,
  },
  addButton: {
    marginTop: spacing.sm,
    borderWidth: 1,
    borderColor: colors.black,
    backgroundColor: colors.surface,
    borderRadius: radius.sm,
    paddingVertical: 8,
    alignItems: 'center',
  },
  addButtonText: {
    color: colors.black,
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
});
