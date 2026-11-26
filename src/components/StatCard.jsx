import { StyleSheet, Text, View } from 'react-native';

import { colors, radius, shadows, spacing, typography } from '../theme';

/**
 * Карточка статистики: метка, крупное значение, единица, иконка.
 * Данные приходят от бэкенда — здесь только отображение.
 *
 * @param {{
 *   icon: string,
 *   label: string,
 *   value: string,
 *   unit?: string,
 * }} props
 */
export default function StatCard({ icon, label, value, unit }) {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Text style={styles.label}>{label}</Text>
        <View style={styles.iconWrap}>
          <Text style={styles.icon}>{icon}</Text>
        </View>
      </View>
      <View style={styles.valueRow}>
        <Text style={styles.value}>{value}</Text>
        {unit ? <Text style={styles.unit}>{unit}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xl,
    gap: spacing.sm,
    ...shadows.card,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  label: {
    ...typography.caption,
    color: colors.textMuted,
    fontWeight: '600',
    includeFontPadding: false,
  },
  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 18,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: spacing.sm,
  },
  value: {
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: -0.8,
    color: colors.text,
    lineHeight: 38,
    includeFontPadding: false,
  },
  unit: {
    ...typography.caption,
    color: colors.textFaint,
    marginBottom: 5,
    includeFontPadding: false,
  },
});
