import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useStore } from '@/store/store';
import { colors, fonts, radius, spacing } from '@/theme';

export function BrandHeader() {
  const { cartCount, favorites } = useStore();

  return (
    <View>
      <View style={styles.promoBar}>
        <Text style={styles.promoText} numberOfLines={1}>
          ✨ TRANSPORT GRATUIT PESTE 200 LEI ✨
        </Text>
      </View>

      <View style={styles.headerRow}>
        <Pressable
          onPress={() => router.navigate('/')}
          style={styles.logoWrap}
          accessibilityRole="button"
          accessibilityLabel="EmmDor Beauty – pagina principală"
        >
          <View style={styles.logoBadge}>
            <Text style={styles.logoBadgeText}>ED</Text>
          </View>
          <View>
            <Text style={styles.brandName}>EMMDOR</Text>
            <Text style={styles.brandSub}>BEAUTY</Text>
          </View>
        </Pressable>

        <View style={styles.actions}>
          <Pressable
            onPress={() => router.navigate('/favorite')}
            style={styles.iconButton}
            accessibilityRole="button"
            accessibilityLabel={`Lista de favorite (${favorites.length} produse)`}
          >
            <Ionicons name="heart-outline" size={24} color={colors.black} />
            {favorites.length > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{favorites.length}</Text>
              </View>
            )}
          </Pressable>

          <Pressable
            onPress={() => router.navigate('/cos')}
            style={styles.iconButton}
            accessibilityRole="button"
            accessibilityLabel={`Coșul de cumpărături (${cartCount} produse)`}
          >
            <Ionicons name="bag-outline" size={24} color={colors.black} />
            {cartCount > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{cartCount}</Text>
              </View>
            )}
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  promoBar: {
    backgroundColor: colors.black,
    paddingVertical: 6,
    paddingHorizontal: spacing.md,
    alignItems: 'center',
  },
  promoText: {
    color: colors.gold,
    fontFamily: fonts.body,
    fontSize: 9.5,
    fontWeight: '600',
    letterSpacing: 0.8,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  logoWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  logoBadge: {
    width: 38,
    height: 38,
    borderRadius: radius.pill,
    backgroundColor: colors.black,
    borderWidth: 2,
    borderColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoBadgeText: {
    color: colors.gold,
    fontFamily: fonts.heading,
    fontSize: 13,
    fontWeight: '700',
  },
  brandName: {
    fontFamily: fonts.heading,
    fontSize: 17,
    letterSpacing: 2,
    color: colors.text,
    fontWeight: '700',
    lineHeight: 20,
  },
  brandSub: {
    fontFamily: fonts.body,
    fontSize: 8.5,
    letterSpacing: 4,
    color: colors.gold,
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  iconButton: {
    padding: 4,
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -6,
    minWidth: 17,
    height: 17,
    borderRadius: radius.pill,
    backgroundColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  badgeText: {
    color: colors.black,
    fontSize: 9,
    fontWeight: '700',
  },
});
