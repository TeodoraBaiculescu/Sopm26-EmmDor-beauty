import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useStore } from '@/store/store';
import { colors, radius, spacing } from '@/theme';

export function Toast() {
  const { toast, dismissToast } = useStore();
  const insets = useSafeAreaInsets();

  if (!toast) return null;

  return (
    <View style={[styles.wrap, { bottom: insets.bottom + 76 }]} pointerEvents="box-none">
      <Pressable style={styles.toast} onPress={dismissToast}>
        <Text style={styles.text}>{toast.text}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
  },
  toast: {
    backgroundColor: colors.black,
    borderColor: colors.gold,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    maxWidth: 520,
    width: '100%',
  },
  text: {
    color: colors.gold,
    fontSize: 13,
    textAlign: 'center',
    fontWeight: '500',
  },
});
