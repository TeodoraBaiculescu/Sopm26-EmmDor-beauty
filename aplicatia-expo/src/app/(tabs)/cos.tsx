import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { EmptyState } from '@/components/EmptyState';
import { ProductImage } from '@/components/ProductImage';
import { SectionHeader } from '@/components/SectionHeader';
import { TabScreen } from '@/components/TabScreen';
import { useStore } from '@/store/store';
import { colors, fonts, radius, spacing } from '@/theme';
import { formatPrice } from '@/utils/format';

export default function CosScreen() {
  const { cartItems, updateCartQty, removeFromCart } = useStore();

  const total = cartItems.reduce((sum, line) => sum + line.product.price * line.qty, 0);
  const remainingForGift = Math.max(0, 500 - total);

  if (cartItems.length === 0) {
    return (
      <TabScreen>
        <SectionHeader title="Coșul tău de cumpărături" />
        <EmptyState
          icon="bag-outline"
          title="Coșul tău este gol"
          message="Adaugă produse din catalog pentru a continua cumpărăturile."
          actionLabel="Vezi produsele"
          onAction={() => router.push('/produse')}
        />
      </TabScreen>
    );
  }

  return (
    <TabScreen>
      <SectionHeader title="Coșul tău de cumpărături" />

      <View style={styles.list}>
        {cartItems.map((line) => (
          <View key={line.lineId} style={styles.row}>
            <View style={styles.imageWrap}>
              <ProductImage product={line.product} style={styles.image} />
            </View>

            <View style={styles.details}>
              <Text style={styles.brand}>{line.product.brand}</Text>
              <Text style={styles.name} numberOfLines={2}>
                {line.product.name}
              </Text>
              {line.shade ? <Text style={styles.shade}>Nuanță: {line.shade}</Text> : null}
              <Text style={styles.unitPrice}>{formatPrice(line.product.price)}</Text>

              <View style={styles.bottomRow}>
                <View style={styles.qtyBox}>
                  <Pressable
                    style={styles.qtyButton}
                    onPress={() => updateCartQty(line, -1)}
                    accessibilityLabel={`Scade cantitatea pentru ${line.product.name}`}
                  >
                    <Text style={styles.qtyButtonText}>−</Text>
                  </Pressable>
                  <Text style={styles.qtyValue}>{line.qty}</Text>
                  <Pressable
                    style={styles.qtyButton}
                    onPress={() => updateCartQty(line, 1)}
                    accessibilityLabel={`Crește cantitatea pentru ${line.product.name}`}
                  >
                    <Text style={styles.qtyButtonText}>+</Text>
                  </Pressable>
                </View>

                <Text style={styles.subtotal}>
                  {formatPrice(line.product.price * line.qty)}
                </Text>

                <Pressable
                  style={styles.removeButton}
                  onPress={() => removeFromCart(line)}
                  accessibilityLabel={`Elimină ${line.product.name} din coș`}
                >
                  <Ionicons name="trash-outline" size={16} color={colors.sale} />
                </Pressable>
              </View>
            </View>
          </View>
        ))}
      </View>

      {remainingForGift === 0 ? (
        <View style={styles.giftBanner}>
          <Text style={styles.giftBannerText}>
            🎉 FELICITĂRI! Ai depășit suma de 500 LEI! Ai primit CADOU pachetul la Emma Carabelea
            Beauty Lounge!
          </Text>
        </View>
      ) : (
        <Text style={styles.giftHint}>
          Mai adaugă produse de {formatPrice(remainingForGift)} pentru a primi CADOU!
        </Text>
      )}

      <View style={styles.summary}>
        <Text style={styles.totalLabel}>TOTAL</Text>
        <Text style={styles.totalValue}>{formatPrice(total)}</Text>
        <Button
          label="Finalizează comanda"
          onPress={() => router.push('/checkout')}
          variant="gold"
          fullWidth
        />
      </View>
    </TabScreen>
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
    width: 86,
    height: 86,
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
  shade: {
    color: colors.textMuted,
    fontSize: 10.5,
  },
  unitPrice: {
    color: colors.textMuted,
    fontSize: 11,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  qtyBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    overflow: 'hidden',
  },
  qtyButton: {
    paddingHorizontal: 9,
    paddingVertical: 3,
    backgroundColor: colors.background,
  },
  qtyButtonText: {
    fontSize: 16,
    color: colors.text,
    lineHeight: 20,
  },
  qtyValue: {
    minWidth: 26,
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '700',
    color: colors.text,
  },
  subtotal: {
    flex: 1,
    textAlign: 'right',
    fontSize: 13,
    fontWeight: '700',
    color: colors.text,
  },
  removeButton: {
    padding: 6,
  },
  giftBanner: {
    marginTop: spacing.lg,
    backgroundColor: colors.successBg,
    borderWidth: 1,
    borderColor: colors.success,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  giftBannerText: {
    color: colors.success,
    fontSize: 11.5,
    lineHeight: 17,
    textAlign: 'center',
    fontWeight: '600',
  },
  giftHint: {
    marginTop: spacing.lg,
    color: colors.textMuted,
    fontSize: 12,
    textAlign: 'center',
  },
  summary: {
    marginTop: spacing.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.lg,
    alignItems: 'center',
    gap: spacing.xs,
  },
  totalLabel: {
    color: colors.textMuted,
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  totalValue: {
    fontFamily: fonts.heading,
    fontSize: 23,
    color: colors.text,
    fontWeight: '700',
    marginBottom: spacing.sm,
  },
});
