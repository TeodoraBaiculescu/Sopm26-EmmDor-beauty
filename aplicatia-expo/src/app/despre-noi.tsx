import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { InfoPage } from '@/components/InfoPage';
import { InfoParagraph, InfoQuote } from '@/components/Prose';
import { colors, fonts, radius, spacing } from '@/theme';

export default function DespreNoiScreen() {
  return (
    <InfoPage title="Despre EmmDor Beauty" subtitle="Povestea noastră">
      <View style={styles.heroCard}>
        <Text style={styles.heroTag}>💎 POVESTEA NOASTRĂ</Text>
        <Text style={styles.heroTitle}>Trei fete, un singur vis</Text>
        <Text style={styles.heroText}>
          Pasiune, visuri mari și dăruire – povestea a trei fete unite de dragostea pentru frumusețe.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Trei fete, un singur vis</Text>
        <InfoParagraph>
          <Text style={styles.bold}>EmmDor Beauty</Text> a luat naștere din prietenia și ambiția a
          trei fete la început de drum, unite de o pasiune imensă pentru universul machiajului și al
          îngrijirii tenului.
        </InfoParagraph>
        <InfoQuote>
          „Pentru noi, EmmDor nu este doar un magazin, ci dovada că atunci când pui suflet, muncă și
          sinceritate în ceea ce faci, visurile devin realitate.”
        </InfoQuote>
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
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 0.5,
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
    gap: spacing.md,
  },
  cardTitle: {
    fontFamily: fonts.heading,
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  bold: {
    color: colors.text,
    fontWeight: '700',
  },
});
