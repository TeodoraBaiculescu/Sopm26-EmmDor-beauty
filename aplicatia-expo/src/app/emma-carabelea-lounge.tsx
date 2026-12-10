import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { InfoPage } from '@/components/InfoPage';
import { InfoParagraph } from '@/components/Prose';
import { colors, fonts, radius, spacing } from '@/theme';

export default function EmmaCarabeleaLoungeScreen() {
  return (
    <InfoPage title="Emma Carabelea Beauty Lounge" subtitle="Beauty Lounge în inima Brașovului">
      <View style={styles.heroCard}>
        <Text style={styles.heroTag}>♛ BEAUTY LOUNGE</Text>
        <Text style={styles.heroTitle}>Emma Carabelea Beauty Lounge</Text>
        <Text style={styles.heroText}>
          Sanctuarul tău de răsfăț și frumusețe în inima Brașovului.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.tag}>Beneficiu exclusiv client EmmDor</Text>
        <Text style={styles.title}>Pachet Brow Styling Cadou</Text>
        <Text style={styles.value}>Valoare 250 LEI</Text>
        <InfoParagraph>
          Efectuează o comandă de peste <Text style={styles.bold}>500 LEI</Text> pe EmmDor Beauty și
          primești cadou o ședință completă de styling la{' '}
          <Text style={styles.bold}>Emma Carabelea Beauty Lounge</Text>.
        </InfoParagraph>
        <Button
          label="Cumpără acum și câștigă cadoul"
          onPress={() => router.push('/produse')}
          variant="gold"
        />
      </View>
    </InfoPage>
  );
}

const styles = StyleSheet.create({
  heroCard: {
    backgroundColor: colors.black,
    borderRadius: radius.lg,
    padding: spacing.xl,
    gap: spacing.sm,
  },
  heroTag: {
    color: colors.gold,
    fontSize: 9.5,
    fontWeight: '700',
    letterSpacing: 1.4,
  },
  heroTitle: {
    fontFamily: fonts.heading,
    color: '#ffffff',
    fontSize: 21,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  heroText: {
    color: '#cccccc',
    fontSize: 12.5,
    lineHeight: 19,
  },
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  tag: {
    alignSelf: 'flex-start',
    backgroundColor: colors.goldSoft,
    color: colors.text,
    fontSize: 9.5,
    fontWeight: '700',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.sm,
  },
  title: {
    fontFamily: fonts.heading,
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
    marginTop: spacing.xs,
  },
  value: {
    color: colors.gold,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  bold: {
    color: colors.text,
    fontWeight: '700',
  },
});
