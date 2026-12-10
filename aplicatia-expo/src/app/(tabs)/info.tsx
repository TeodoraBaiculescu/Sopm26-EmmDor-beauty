import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';

import { SectionHeader } from '@/components/SectionHeader';
import { TabScreen } from '@/components/TabScreen';
import { colors, fonts, radius, spacing } from '@/theme';

type Route = Parameters<typeof router.push>[0];

type LinkItem = {
  label: string;
  description?: string;
  icon: keyof typeof Ionicons.glyphMap;
  href: Route;
};

const groups: { title: string; items: LinkItem[] }[] = [
  {
    title: 'Cumpărături',
    items: [
      { label: 'Toate produsele', icon: 'grid-outline', href: '/produse' },
      {
        label: 'Branduri accesibile',
        description: 'Essence, Catrice, L’Oréal, Maybelline',
        icon: 'pricetags-outline',
        href: '/branduri-accesibile',
      },
      {
        label: 'Branduri de lux',
        description: 'Dior, Huda Beauty, Rare Beauty, Fenty, YSL',
        icon: 'diamond-outline',
        href: '/branduri-lux',
      },
      {
        label: 'Promoții -40%',
        description: 'Produsele preferate la prețuri speciale',
        icon: 'pricetag-outline',
        href: '/promotii',
      },
    ],
  },
  {
    title: 'Ajutor & suport',
    items: [
      {
        label: 'Contact & întrebări frecvente',
        icon: 'chatbubbles-outline',
        href: '/contact',
      },
      {
        label: 'Modalități de plată',
        icon: 'card-outline',
        href: '/modalitati-plata',
      },
      {
        label: 'Condiții de livrare',
        icon: 'car-outline',
        href: '/conditii-livrare',
      },
      {
        label: 'Politica de retur',
        icon: 'refresh-outline',
        href: '/politica-retur',
      },
    ],
  },
  {
    title: 'Despre EmmDor',
    items: [
      {
        label: 'Despre EmmDor Beauty',
        icon: 'sparkles-outline',
        href: '/despre-noi',
      },
      {
        label: 'Emma Carabelea Beauty Lounge',
        description: 'Cadou de 250 LEI la comenzi de peste 500 LEI',
        icon: 'ribbon-outline',
        href: '/emma-carabelea-lounge',
      },
      {
        label: 'Cariere',
        description: 'Alătură-te echipei noastre',
        icon: 'briefcase-outline',
        href: '/cariere',
      },
    ],
  },
];

export default function InfoScreen() {
  return (
    <TabScreen>
      <SectionHeader title="EmmDor Beauty" subtitle="Magazinul tău de machiaj și îngrijire" />

      <View style={styles.contactCard}>
        <Text style={styles.contactTitle}>RELAȚII CLIENȚI</Text>
        <Text style={styles.contactLine}>Luni – Duminică: 09:00 – 21:00</Text>
        <Pressable onPress={() => Linking.openURL('tel:+40368400900')}>
          <Text style={styles.contactLink}>📞 0368 400 900</Text>
        </Pressable>
        <Pressable onPress={() => Linking.openURL('mailto:suportclienti@emmdor.ro')}>
          <Text style={styles.contactLink}>✉️ suportclienti@emmdor.ro</Text>
        </Pressable>
        <Text style={styles.contactAddress}>
          Brașov, Cartier Coresi, Str. Zaharia Stancu Nr. 1, EmmDor Beauty Lounge
        </Text>
      </View>

      {groups.map((group) => (
        <View key={group.title} style={styles.group}>
          <Text style={styles.groupTitle}>{group.title}</Text>
          <View style={styles.groupCard}>
            {group.items.map((item, index) => (
              <Pressable
                key={item.label}
                style={({ pressed }) => [
                  styles.row,
                  index < group.items.length - 1 ? styles.rowBorder : null,
                  pressed && styles.rowPressed,
                ]}
                onPress={() => router.push(item.href)}
                accessibilityRole="button"
              >
                <View style={styles.rowIcon}>
                  <Ionicons name={item.icon} size={18} color={colors.gold} />
                </View>
                <View style={styles.rowText}>
                  <Text style={styles.rowLabel}>{item.label}</Text>
                  {item.description ? (
                    <Text style={styles.rowDescription}>{item.description}</Text>
                  ) : null}
                </View>
                <Ionicons name="chevron-forward" size={17} color={colors.textLight} />
              </Pressable>
            ))}
          </View>
        </View>
      ))}

      <View style={styles.socialRow}>
        <SocialButton
          label="Instagram"
          icon="logo-instagram"
          url="https://www.instagram.com/emma.carabelea"
        />
        <SocialButton label="Facebook" icon="logo-facebook" url="https://facebook.com" />
        <SocialButton label="TikTok" icon="logo-tiktok" url="https://tiktok.com" />
        <SocialButton label="YouTube" icon="logo-youtube" url="https://youtube.com" />
      </View>

      <Text style={styles.copyright}>
        © 2026 EmmDor Beauty &amp; Emma Carabelea Lounge. Toate drepturile rezervate.
      </Text>
    </TabScreen>
  );
}

function SocialButton({
  label,
  icon,
  url,
}: {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  url: string;
}) {
  return (
    <Pressable
      style={styles.socialButton}
      onPress={() => Linking.openURL(url)}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      <Ionicons name={icon} size={20} color={colors.gold} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  contactCard: {
    backgroundColor: colors.black,
    borderRadius: radius.md,
    padding: spacing.lg,
    gap: spacing.xs,
    marginBottom: spacing.xl,
  },
  contactTitle: {
    color: colors.gold,
    fontSize: 9.5,
    fontWeight: '700',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  contactLine: {
    color: '#dddddd',
    fontSize: 12,
  },
  contactLink: {
    color: colors.gold,
    fontSize: 12,
    fontWeight: '600',
    paddingVertical: 2,
  },
  contactAddress: {
    color: '#bbbbbb',
    fontSize: 11,
    lineHeight: 16,
    marginTop: spacing.xs,
  },
  group: {
    marginBottom: spacing.xl,
  },
  groupTitle: {
    fontFamily: fonts.heading,
    color: colors.text,
    fontSize: 13,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: spacing.sm,
  },
  groupCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  rowPressed: {
    backgroundColor: colors.background,
  },
  rowIcon: {
    width: 30,
    alignItems: 'center',
  },
  rowText: {
    flex: 1,
  },
  rowLabel: {
    color: colors.text,
    fontSize: 12.5,
    fontWeight: '600',
  },
  rowDescription: {
    color: colors.textMuted,
    fontSize: 10.5,
    marginTop: 2,
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.lg,
    marginTop: spacing.sm,
  },
  socialButton: {
    width: 42,
    height: 42,
    borderRadius: radius.pill,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
  },
  copyright: {
    color: colors.textLight,
    fontSize: 10,
    textAlign: 'center',
    marginTop: spacing.xl,
  },
});
