import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import StatCard from '../../components/StatCard';
import { useApp } from '../../lib/AppProvider';
import { fetchDrivingStatistics } from '../../lib/assessment';
import { colors, radius, spacing, typography } from '../../theme';

/** Формат числа по языку: en → «1,284», ru → «1 284». */
function formatNumber(value, decimals = 0, locale = 'en') {
  const fixed = value.toFixed(decimals);
  const [int, frac] = fixed.split('.');
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, locale === 'ru' ? ' ' : ',');
  if (!frac) return grouped;
  return `${grouped}${locale === 'ru' ? ',' : '.'}${frac}`;
}

export default function StatsScreen() {
  const { t, lang } = useApp();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    fetchDrivingStatistics()
      .then((data) => alive && setStats(data))
      .catch(() => {})
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, []);

  const dash = loading || !stats;
  const locale = lang;

  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>{t('statsTitle')}</Text>
      <Text style={styles.subtitle}>{t('statsSubtitle')}</Text>

      <View style={styles.cards}>
        <StatCard
          icon="🛣️"
          label={t('statDistance')}
          value={dash ? '—' : formatNumber(stats.distanceKm, 0, locale)}
          unit={t('statDistanceUnit')}
        />
        <StatCard
          icon="⛽"
          label={t('statFuel')}
          value={dash ? '—' : formatNumber(stats.fuelLiters, 1, locale)}
          unit={t('statFuelUnit')}
        />
        <StatCard
          icon="⚡"
          label={t('statPer100')}
          value={dash ? '—' : formatNumber(stats.fuelPer100Km, 1, locale)}
          unit={t('statPer100Unit')}
        />
      </View>

      <View style={styles.note}>
        <Text style={styles.noteText}>{t('statsNote')}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  content: {
    paddingTop: spacing.lg,
    paddingBottom: spacing.xxl,
    paddingHorizontal: spacing.xl,
  },
  title: {
    ...typography.hero,
    color: colors.text,
    includeFontPadding: false,
  },
  subtitle: {
    ...typography.body,
    color: colors.textMuted,
    marginBottom: spacing.lg,
  },
  cards: {
    gap: spacing.md + 2,
  },
  note: {
    marginTop: spacing.lg,
    backgroundColor: colors.primarySoft,
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
  noteText: {
    ...typography.small,
    color: colors.primaryDeep,
    lineHeight: 17,
  },
});
