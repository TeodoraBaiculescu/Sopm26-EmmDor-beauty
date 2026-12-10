import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing } from '@/theme';

export function OptionRow({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      style={[styles.row, selected ? styles.rowSelected : null]}
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
    >
      <View style={[styles.circle, selected ? styles.circleSelected : null]}>
        {selected ? <Ionicons name="checkmark" size={12} color={colors.black} /> : null}
      </View>
      <Text style={[styles.label, selected ? styles.labelSelected : null]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    paddingVertical: 10,
    paddingHorizontal: spacing.md,
  },
  rowSelected: {
    borderColor: colors.gold,
  },
  circle: {
    width: 19,
    height: 19,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    borderColor: colors.textLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleSelected: {
    backgroundColor: colors.gold,
    borderColor: colors.gold,
  },
  label: {
    color: colors.textMuted,
    fontSize: 12.5,
  },
  labelSelected: {
    color: colors.text,
    fontWeight: '600',
  },
});
