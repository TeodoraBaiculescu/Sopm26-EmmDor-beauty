import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { ProductGrid } from '@/components/ProductGrid';
import { SectionHeader } from '@/components/SectionHeader';
import { TabScreen } from '@/components/TabScreen';
import { luxuryProducts, promoProducts } from '@/data/products';
import { colors, fonts, radius, spacing } from '@/theme';

const services = [
  {
    icon: 'bag-handle-outline' as const,
    title: 'Click & Collect',
    text: 'Ridicare gratuită în 2 ore',
  },
  {
    icon: 'car-outline' as const,
    title: 'Livrare gratuită',
    text: 'La comenzi de peste 200 Lei',
  },
  {
    icon: 'shield-checkmark-outline' as const,
    title: 'Plată securizată',
    text: 'Card, Ramburs sau Rate',
  },
  {
    icon: 'refresh-outline' as const,
    title: 'Retur simplu',
    text: 'Până la 14 zile calendaristice',
  },
];

export default function AcasaScreen() {
  return (
    <TabScreen>
      <View style={styles.hero}>
        <Text style={styles.heroTag}>♛ OFERTĂ EXCLUSIVĂ EMMDOR</Text>
        <Text style={styles.heroTitle}>LAMINARE &amp; STYLING SPRÂNCENE CADOU</Text>
        <Text style={styles.heroText}>
          Efectuează o comandă de peste <Text style={styles.strong}>500 LEI</Text> și primești
          gratuit pachetul complet:
        </Text>
        <View style={styles.perksBox}>
          <Text style={styles.perks}>✨ Pensat + Laminat + Vopsit Sprâncene ✨</Text>
        </View>
        <Text style={styles.heroSmall}>
          Serviciu oferit în cadrul salonului{' '}
          <Text style={styles.strong}>Emma Carabelea Beauty Lounge</Text> (Brașov Coresi)
        </Text>
        <Button label="Descoperă produsele" onPress={() => router.push('/produse')} variant="gold" />
      </View>

      <SectionHeader title="Oferte speciale %" subtitle="Cele mai dorite produse cu 40% reducere" />
      <ProductGrid products={promoProducts.slice(0, 4)} />
      <View style={styles.centerAction}>
        <Button
          label="Vezi toate promoțiile"
          onPress={() => router.push('/promotii')}
          variant="dark"
        />
      </View>

      <SectionHeader
        title="Selecție branduri de lux"
        subtitle="Dior, Huda Beauty, Rare Beauty, Fenty Beauty"
      />
      <ProductGrid products={luxuryProducts.slice(0, 4)} />

      <SectionHeader title="Explorează brandurile" subtitle="Găsește produsele potrivite bugetului tău" />
      <View style={styles.brandActions}>
        <Button
          label="Branduri accesibile"
          onPress={() => router.push('/branduri-accesibile')}
          variant="outline"
          style={styles.brandButton}
        />
        <Button
          label="Branduri de lux"
          onPress={() => router.push('/branduri-lux')}
          variant="outline"
          style={styles.brandButton}
        />
      </View>

      <SectionHeader title="Serviciile noastre" />
      <View style={styles.services}>
        {services.map((service) => (
          <View key={service.title} style={styles.serviceItem}>
            <Ionicons name={service.icon} size={22} color={colors.gold} />
            <View style={styles.serviceTextWrap}>
              <Text style={styles.serviceTitle}>{service.title}</Text>
              <Text style={styles.serviceText}>{service.text}</Text>
            </View>
          </View>
        ))}
      </View>
    </TabScreen>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: colors.black,
    borderRadius: radius.lg,
    padding: spacing.xl,
    gap: spacing.md,
    borderWidth: 1,
    borderColor: '#1f1f1f',
  },
  heroTag: {
    alignSelf: 'flex-start',
    color: colors.gold,
    fontSize: 9.5,
    fontWeight: '700',
    letterSpacing: 1.4,
    borderWidth: 1,
    borderColor: colors.gold,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: 5,
  },
  heroTitle: {
    fontFamily: fonts.heading,
    fontSize: 24,
    lineHeight: 31,
    color: '#ffffff',
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  heroText: {
    color: '#dddddd',
    fontSize: 13,
    lineHeight: 20,
  },
  strong: {
    color: colors.gold,
    fontWeight: '700',
  },
  perksBox: {
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#333333',
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  perks: {
    color: colors.gold,
    fontSize: 12.5,
    fontWeight: '600',
    textAlign: 'center',
  },
  heroSmall: {
    color: '#bbbbbb',
    fontSize: 11.5,
    lineHeight: 17,
  },
  centerAction: {
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  brandActions: {
    gap: spacing.sm,
  },
  brandButton: {
    alignSelf: 'stretch',
  },
  services: {
    gap: spacing.md,
  },
  serviceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.lg,
  },
  serviceTextWrap: {
    flex: 1,
  },
  serviceTitle: {
    fontFamily: fonts.heading,
    fontSize: 13.5,
    color: colors.text,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  serviceText: {
    color: colors.textMuted,
    fontSize: 11.5,
    marginTop: 2,
  },
});
