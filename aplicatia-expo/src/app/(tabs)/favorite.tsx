import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { EmptyState } from '@/components/EmptyState';
import { ProductImage } from '@/components/ProductImage';
import { SectionHeader } from '@/components/SectionHeader';
import { TabScreen } from '@/components/TabScreen';
import type { Product } from '@/data/products';
import { useStore } from '@/store/store';
import { colors, fonts, radius, spacing } from '@/theme';
import { formatPrice } from '@/utils/format';

export default function FavoriteScreen() {
  const { favoriteProducts, toggleFavorite, addToCart } = useStore();

  if (favoriteProducts.length === 0) {
    return (
      <TabScreen>
        <SectionHeader title="Lista ta de favorite ❤️" subtitle="Produsele salvate" />
        <EmptyState
          icon="heart-outline"
          title="Nu ai adăugat încă produse la favorite"
          message="Apasă inima de pe orice produs pentru a-l salva aici."
          actionLabel="Vezi produsele"
          onAction={() => router.push('/produse')}
        />
      </TabScreen>
    );
  }

  return (
    <TabScreen>
      <SectionHeader title="Lista ta de favorite ❤️" subtitle="Produsele salvate" />
      <View style={styles.list}>
        {favoriteProducts.map((product) => (
          <FavoriteRow
            key={product.id}
            product={product}
            onAdd={() => addToCart(product.id)}
            onRemove={() => toggleFavorite(product.id)}
          />
        ))}
      </View>
    </TabScreen>
  );
}

function FavoriteRow({
  product,
  onAdd,
  onRemove,
}: {
  product: Product;
  onAdd: () => void;
  onRemove: () => void;
}) {
  const openDetails = () =>
    router.push({ pathname: '/produs/[id]', params: { id: String(product.id) } });

  return (
    <View style={styles.row}>
      <Pressable onPress={openDetails} style={styles.imageWrap}>
        <ProductImage product={product} style={styles.image} />
      </Pressable>

      <View style={styles.details}>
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
        <Text style={styles.price}>{formatPrice(product.price)}</Text>
      </View>

      <View style={styles.actions}>
        <Button label="Adaugă" onPress={onAdd} variant="outline" small />
        <Pressable
          onPress={onRemove}
          style={styles.removeButton}
          accessibilityRole="button"
          accessibilityLabel={`Elimină ${product.name} din favorite`}
        >
          <Ionicons name="trash-outline" size={16} color="#ffffff" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: spacing.md,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.sm,
  },
  imageWrap: {
    width: 76,
    height: 76,
    borderRadius: radius.sm,
    overflow: 'hidden',
    backgroundColor: colors.surface,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  details: {
    flex: 1,
    gap: 2,
  },
  brand: {
    color: colors.textMuted,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  name: {
    fontFamily: fonts.heading,
    fontSize: 12.5,
    lineHeight: 17,
    color: colors.text,
  },
  variant: {
    color: colors.textLight,
    fontSize: 10,
  },
  price: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '700',
    marginTop: 2,
  },
  actions: {
    justifyContent: 'center',
    gap: spacing.sm,
  },
  removeButton: {
    backgroundColor: colors.sale,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
});
