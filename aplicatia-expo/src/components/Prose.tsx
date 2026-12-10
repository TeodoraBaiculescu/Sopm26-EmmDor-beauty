import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors, fonts, radius, spacing } from '@/theme';

export function InfoHeading({ children }: { children: React.ReactNode }) {
  return <Text style={styles.heading}>{children}</Text>;
}

export function InfoParagraph({ children }: { children: React.ReactNode }) {
  return <Text style={styles.paragraph}>{children}</Text>;
}

export function InfoBold({ children }: { children: React.ReactNode }) {
  return <Text style={styles.bold}>{children}</Text>;
}

export function InfoBullet({ children }: { children: React.ReactNode }) {
  return (
    <View style={styles.bulletRow}>
      <View style={styles.bulletDot} />
      <Text style={styles.bulletText}>{children}</Text>
    </View>
  );
}

export function InfoHighlight({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.highlight}>
      <Text style={styles.highlightTitle}>{title}</Text>
      <Text style={styles.highlightText}>{children}</Text>
    </View>
  );
}

export function InfoQuote({ children }: { children: React.ReactNode }) {
  return (
    <View style={styles.quote}>
      <Text style={styles.quoteText}>{children}</Text>
    </View>
  );
}

export function InfoCard({ children }: { children: React.ReactNode }) {
  return <View style={styles.card}>{children}</View>;
}

const styles = StyleSheet.create({
  heading: {
    fontFamily: fonts.heading,
    fontSize: 15,
    color: colors.text,
    fontWeight: '700',
    letterSpacing: 0.4,
    marginTop: spacing.sm,
  },
  paragraph: {
    color: colors.textMuted,
    fontSize: 12.5,
    lineHeight: 19,
  },
  bold: {
    color: colors.text,
    fontWeight: '700',
  },
  bulletRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    alignItems: 'flex-start',
  },
  bulletDot: {
    width: 5,
    height: 5,
    borderRadius: 999,
    backgroundColor: colors.gold,
    marginTop: 7,
  },
  bulletText: {
    flex: 1,
    color: colors.textMuted,
    fontSize: 12.5,
    lineHeight: 19,
  },
  highlight: {
    backgroundColor: colors.surface,
    borderLeftWidth: 3,
    borderLeftColor: colors.gold,
    borderRadius: radius.sm,
    padding: spacing.md,
    gap: 4,
  },
  highlightTitle: {
    color: colors.text,
    fontSize: 12.5,
    fontWeight: '700',
  },
  highlightText: {
    color: colors.textMuted,
    fontSize: 11.5,
    lineHeight: 17,
  },
  quote: {
    borderLeftWidth: 3,
    borderLeftColor: colors.gold,
    paddingLeft: spacing.md,
    paddingVertical: spacing.xs,
  },
  quoteText: {
    fontFamily: fonts.heading,
    color: colors.text,
    fontSize: 13,
    lineHeight: 20,
    fontStyle: 'italic',
  },
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.lg,
    gap: spacing.md,
  },
});
