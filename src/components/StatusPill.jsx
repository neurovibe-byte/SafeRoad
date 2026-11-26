import { StyleSheet, Text, View } from 'react-native';

import { radius, spacing, typography } from '../theme';

/**
 * Маленькая цветная «пилюля» статуса: точка + текст.
 *
 * @param {{label: string, color: string, soft: string}} props
 */
export default function StatusPill({ label, color, soft }) {
  return (
    <View style={[styles.pill, { backgroundColor: soft }]}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      <Text style={[styles.label, { color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 1,
    gap: spacing.sm,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  label: {
    ...typography.small,
    fontWeight: '700',
    includeFontPadding: false,
  },
});
