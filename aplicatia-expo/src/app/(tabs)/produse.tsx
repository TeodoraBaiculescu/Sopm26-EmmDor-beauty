import { Ionicons } from '@expo/vector-icons';
import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { EmptyState } from '@/components/EmptyState';
import { ProductGrid } from '@/components/ProductGrid';
import { SectionHeader } from '@/components/SectionHeader';
import { TabScreen } from '@/components/TabScreen';
import { allProducts } from '@/data/products';
import { colors, radius, spacing } from '@/theme';

export default function ProduseScreen() {
  const [term, setTerm] = useState('');
  const [brand, setBrand] = useState('toate');

  const brands = useMemo(
    () =>
      [...new Set(allProducts.map((product) => product.brand))].sort((a, b) =>
        a.localeCompare(b)
      ),
    []
  );

  const filteredProducts = useMemo(() => {
    const query = term.trim().toLowerCase();
    return allProducts.filter((product) => {
      const matchesTerm = `${product.brand} ${product.name}`.toLowerCase().includes(query);
      const matchesBrand = brand === 'toate' || product.brand === brand;
      return matchesTerm && matchesBrand;
    });
  }, [term, brand]);

  const resetFilters = () => {
    setTerm('');
    setBrand('toate');
  };

  return (
    <TabScreen>
      <SectionHeader title="Toate produsele" subtitle="Colecția completă disponibilă" />

      <View style={styles.searchBox}>
        <Ionicons name="search" size={18} color={colors.textLight} />
        <TextInput
          value={term}
          onChangeText={setTerm}
          placeholder="Caută brand sau produs (ex.: Dior, ruj...)"
          placeholderTextColor={colors.textLight}
          style={styles.searchInput}
          autoCorrect={false}
          autoCapitalize="none"
          returnKeyType="search"
        />
        {term.length > 0 ? (
          <Pressable onPress={() => setTerm('')} accessibilityLabel="Șterge căutarea">
            <Ionicons name="close-circle" size={18} color={colors.textLight} />
          </Pressable>
        ) : null}
      </View>

      <Text style={styles.filterLabel}>Filtrează după brand</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chips}
      >
        <BrandChip label="Toate" active={brand === 'toate'} onPress={() => setBrand('toate')} />
        {brands.map((brandName) => (
          <BrandChip
            key={brandName}
            label={brandName}
            active={brand === brandName}
            onPress={() => setBrand(brandName)}
          />
        ))}
      </ScrollView>

      <Text style={styles.results}>
        {filteredProducts.length}{' '}
        {filteredProducts.length === 1 ? 'produs găsit' : 'produse găsite'}
      </Text>

      {filteredProducts.length === 0 ? (
        <EmptyState
          icon="search-outline"
          title="Niciun produs nu corespunde căutării"
          message="Încearcă alt termen sau resetează filtrele."
          actionLabel="Resetează filtrele"
          onAction={resetFilters}
        />
      ) : (
        <ProductGrid products={filteredProducts} />
      )}
    </TabScreen>
  );
}

function BrandChip({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.chip, active ? styles.chipActive : null]}
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
    >
      <Text style={[styles.chipText, active ? styles.chipTextActive : null]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.md,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 11,
    color: colors.text,
    fontSize: 13,
  },
  filterLabel: {
    color: colors.textMuted,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    marginBottom: spacing.sm,
  },
  chips: {
    gap: spacing.sm,
    paddingBottom: spacing.md,
  },
  chip: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: 7,
  },
  chipActive: {
    backgroundColor: colors.black,
    borderColor: colors.black,
  },
  chipText: {
    color: colors.textMuted,
    fontSize: 11,
    fontWeight: '600',
  },
  chipTextActive: {
    color: colors.gold,
  },
  results: {
    color: colors.textMuted,
    fontSize: 11.5,
    marginBottom: spacing.md,
  },
});
