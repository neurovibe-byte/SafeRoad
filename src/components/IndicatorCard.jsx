import { StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing, typography } from '../theme';

const TONE_COLOR = {
  positive: colors.green,
  warning: colors.yellow,
  negative: colors.red,
  neutral: colors.text,
};

/**
 * Маленький бокс-индикатор (качество дороги, погода, аварии, оценка поездки).
 * Данные приходят от бэкенда — здесь только отображение.
 *
 * @param {{
 *   icon: string,
 *   label: string,
 *   value: string,
 *   tone?: 'neutral' | 'positive' | 'warning' | 'negative',
 *   sub?: string,
 * }} props
 */
export default function IndicatorCard({ icon, label, value, tone = 'neutral', sub }) {
  const valueColor = TONE_COLOR[tone] ?? colors.text;

  return (
    <View style={styles.card}>
      <View style={styles.iconWrap}>
        <Text style={styles.icon}>{icon}</Text>
      </View>
      <View style={styles.textWrap}>
        <Text style={styles.label} numberOfLines={1}>
          {label}
        </Text>
        <Text style={[styles.value, { color: valueColor }]} numberOfLines={1}>
          {value}
        </Text>
        {sub ? (
          <Text style={styles.sub} numberOfLines={1}>
            {sub}
          </Text>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    gap: spacing.sm + 1,
  },
  iconWrap: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 15,
  },
  textWrap: {
    flex: 1,
    gap: 1,
  },
  label: {
    ...typography.small,
    fontSize: 10.5,
    color: colors.textFaint,
    fontWeight: '600',
    includeFontPadding: false,
  },
  value: {
    ...typography.caption,
    fontWeight: '700',
    fontSize: 14,
    includeFontPadding: false,
  },
  sub: {
    ...typography.small,
    fontSize: 10,
    color: colors.textFaint,
    includeFontPadding: false,
  },
});
