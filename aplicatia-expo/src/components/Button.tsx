import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { colors, radius, spacing } from '@/theme';

type ButtonVariant = 'gold' | 'dark' | 'outline' | 'danger';

type ButtonProps = {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  icon?: keyof typeof Ionicons.glyphMap;
  small?: boolean;
  fullWidth?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function Button({
  label,
  onPress,
  variant = 'dark',
  icon,
  small = false,
  fullWidth = false,
  disabled = false,
  style,
}: ButtonProps) {
  const palette = palettes[variant];

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [
        styles.base,
        small ? styles.small : styles.regular,
        palette.container,
        fullWidth && styles.fullWidth,
        disabled && styles.disabled,
        pressed && styles.pressed,
        style,
      ]}
    >
      {icon ? <Ionicons name={icon} size={small ? 14 : 16} color={palette.text.color} /> : null}
      <Text style={[styles.label, small && styles.labelSmall, palette.text]}>{label}</Text>
    </Pressable>
  );
}

const palettes = {
  gold: {
    container: { backgroundColor: colors.gold, borderColor: colors.gold },
    text: { color: colors.black },
  },
  dark: {
    container: { backgroundColor: colors.black, borderColor: colors.gold },
    text: { color: colors.gold },
  },
  outline: {
    container: { backgroundColor: colors.surface, borderColor: colors.black },
    text: { color: colors.black },
  },
  danger: {
    container: { backgroundColor: colors.sale, borderColor: colors.sale },
    text: { color: '#ffffff' },
  },
} as const;

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    borderWidth: 1,
    borderRadius: radius.sm,
  },
  regular: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
  },
  small: {
    paddingVertical: 8,
    paddingHorizontal: spacing.md,
  },
  fullWidth: {
    alignSelf: 'stretch',
  },
  label: {
    fontSize: 11.5,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  labelSmall: {
    fontSize: 10,
    letterSpacing: 0.6,
  },
  disabled: {
    opacity: 0.5,
  },
  pressed: {
    opacity: 0.8,
  },
});
