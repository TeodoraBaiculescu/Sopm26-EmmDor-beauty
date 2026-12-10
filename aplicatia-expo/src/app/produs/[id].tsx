import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { Button } from '@/components/Button';
import { EmptyState } from '@/components/EmptyState';
import { ProductImage } from '@/components/ProductImage';
import { findProductById } from '@/data/products';
import { useStore } from '@/store/store';
import { colors, fonts, radius, spacing } from '@/theme';
import { formatPrice } from '@/utils/format';

const TABS = [
  { id: 'details', label: 'Detalii' },
  { id: 'ingredients', label: 'Ingrediente' },
  { id: 'reviews', label: 'Recenzii' },
] as const;

type TabId = (typeof TABS)[number]['id'];

export default function ProdusDetaliuScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const product = findProductById(id ?? '');
  const { favorites, toggleFavorite, addToCart } = useStore();
  const { width: screenWidth } = useWindowDimensions();

  const [activeTab, setActiveTab] = useState<TabId>('details');
  const [selectedShadeIndex, setSelectedShadeIndex] = useState(0);

  if (!product) {
    return (
      <ScrollView contentContainerStyle={styles.notFound}>
        <EmptyState
          icon="alert-circle-outline"
          title="Produsul nu a fost găsit"
          message="Este posibil ca produsul să fi fost eliminat din catalog."
          actionLabel="Înapoi la produse"
          onAction={() => router.push('/produse')}
        />
      </ScrollView>
    );
  }

  const selectedShade = product.shades[selectedShadeIndex] ?? null;
  const isFavorite = favorites.includes(product.id);
  const reviews = product.reviews;
  const averageRating =
    reviews.length > 0
      ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
      : 0;

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.imageCard}>
        <ProductImage
          product={product}
          style={[styles.image, { height: Math.round((screenWidth - spacing.lg * 2) * 1.05) }]}
        />
        <Pressable
          style={styles.favButton}
          onPress={() => toggleFavorite(product.id)}
          accessibilityRole="button"
          accessibilityLabel={isFavorite ? 'Elimină din favorite' : 'Adaugă la favorite'}
        >
          <Ionicons
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={22}
            color={isFavorite ? colors.sale : colors.text}
          />
        </Pressable>
      </View>

      <Text style={styles.brand}>{product.brand}</Text>
      <Text style={styles.title}>{product.name}</Text>

      <View style={styles.ratingRow}>
        <Ionicons name="star" size={13} color={colors.gold} />
        <Text style={styles.ratingText}>
          {averageRating.toFixed(1)} / 5 ({reviews.length} recenzii)
        </Text>
      </View>

      <View style={styles.priceRow}>
        {product.oldPrice ? (
          <Text style={styles.oldPrice}>{formatPrice(product.oldPrice)}</Text>
        ) : null}
        <Text style={[styles.price, product.oldPrice ? styles.salePrice : null]}>
          {formatPrice(product.price)}
        </Text>
      </View>

      {product.variant ? <Text style={styles.variant}>Variantă: {product.variant}</Text> : null}

      {selectedShade ? (
        <View style={styles.shadeSection}>
          <Text style={styles.shadeLabel}>
            Nuanță selectată: <Text style={styles.shadeName}>{selectedShade.name}</Text>
          </Text>
          <View style={styles.shadesRow}>
            {product.shades.map((shade, index) => (
              <Pressable
                key={shade.name}
                onPress={() => setSelectedShadeIndex(index)}
                accessibilityRole="button"
                accessibilityLabel={shade.name}
                accessibilityState={{ selected: selectedShadeIndex === index }}
                style={[
                  styles.shadeButton,
                  { backgroundColor: shade.color },
                  selectedShadeIndex === index ? styles.shadeButtonActive : null,
                ]}
              />
            ))}
          </View>
        </View>
      ) : null}

      <View style={styles.actions}>
        <Button
          label="Adaugă în coș"
          icon="bag-add-outline"
          onPress={() => addToCart(product.id, selectedShade?.name ?? null)}
          variant="gold"
          fullWidth
        />
      </View>

      <View style={styles.tabs}>
        {TABS.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <Pressable
              key={tab.id}
              onPress={() => setActiveTab(tab.id)}
              style={[styles.tabButton, active ? styles.tabButtonActive : null]}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
            >
              <Text style={[styles.tabLabel, active ? styles.tabLabelActive : null]}>
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.tabContent}>
        {activeTab === 'details' ? <Text style={styles.paragraph}>{product.details}</Text> : null}
        {activeTab === 'ingredients' ? (
          <Text style={styles.paragraph}>{product.ingredients}</Text>
        ) : null}
        {activeTab === 'reviews'
          ? reviews.map((review, index) => (
              <View key={`${review.user}-${index}`} style={styles.reviewCard}>
                <View style={styles.reviewHeader}>
                  <Text style={styles.reviewUser}>{review.user}</Text>
                  <View style={styles.reviewRating}>
                    <Ionicons name="star" size={11} color={colors.gold} />
                    <Text style={styles.reviewRatingText}>{review.rating}/5</Text>
                  </View>
                </View>
                <Text style={styles.reviewText}>„{review.text}”</Text>
              </View>
            ))
          : null}
      </View>

      <View style={styles.perks}>
        <Text style={styles.perk}>✓ Transport gratuit peste 200 Lei</Text>
        <Text style={styles.perk}>✓ Retur în 14 zile calendaristice</Text>
        <Text style={styles.perk}>✓ Cadou Brow Styling la comenzi de peste 500 Lei</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  notFound: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  imageCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
  },
  favButton: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(255,255,255,0.93)',
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brand: {
    color: colors.textMuted,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.4,
    textTransform: 'uppercase',
    marginTop: spacing.lg,
  },
  title: {
    fontFamily: fonts.heading,
    color: colors.text,
    fontSize: 21,
    lineHeight: 28,
    fontWeight: '700',
    marginTop: spacing.xs,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: spacing.sm,
  },
  ratingText: {
    color: colors.textMuted,
    fontSize: 11.5,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: spacing.md,
    marginTop: spacing.md,
  },
  oldPrice: {
    color: colors.textLight,
    fontSize: 14,
    textDecorationLine: 'line-through',
  },
  price: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '700',
  },
  salePrice: {
    color: colors.sale,
  },
  variant: {
    color: colors.textMuted,
    fontSize: 12,
    marginTop: spacing.xs,
  },
  shadeSection: {
    marginTop: spacing.lg,
    gap: spacing.sm,
  },
  shadeLabel: {
    color: colors.textMuted,
    fontSize: 12,
  },
  shadeName: {
    color: colors.text,
    fontWeight: '700',
  },
  shadesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  shadeButton: {
    width: 34,
    height: 34,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
  },
  shadeButtonActive: {
    borderWidth: 2.5,
    borderColor: colors.gold,
  },
  actions: {
    marginTop: spacing.lg,
  },
  tabs: {
    flexDirection: 'row',
    marginTop: spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  tabButton: {
    flex: 1,
    paddingVertical: spacing.md,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabButtonActive: {
    borderBottomColor: colors.gold,
  },
  tabLabel: {
    color: colors.textMuted,
    fontSize: 12,
    fontWeight: '600',
  },
  tabLabelActive: {
    color: colors.text,
    fontWeight: '700',
  },
  tabContent: {
    paddingVertical: spacing.lg,
    gap: spacing.md,
  },
  paragraph: {
    color: colors.textMuted,
    fontSize: 12.5,
    lineHeight: 19,
  },
  reviewCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.md,
    gap: spacing.xs,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reviewUser: {
    color: colors.text,
    fontSize: 12,
    fontWeight: '700',
  },
  reviewRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  reviewRatingText: {
    color: colors.textMuted,
    fontSize: 10.5,
  },
  reviewText: {
    color: colors.textMuted,
    fontSize: 11.5,
    lineHeight: 17,
  },
  perks: {
    marginTop: spacing.md,
    backgroundColor: colors.goldSoft,
    borderRadius: radius.md,
    padding: spacing.md,
    gap: spacing.xs,
  },
  perk: {
    color: colors.text,
    fontSize: 11,
  },
});
