import { useEffect, useMemo, useState } from 'react';
import {
  Animated,
  Easing,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import Button from '../../components/Button';
import IndicatorCard from '../../components/IndicatorCard';
import MapPlaceholder from '../../components/MapPlaceholder';
import TextField from '../../components/TextField';
import { useApp } from '../../lib/AppProvider';
import { fetchJourneyAssessment } from '../../lib/assessment';
import { colors, radius, shadows, spacing, statusForScore, typography } from '../../theme';

const INDICATOR_ICONS = {
  road: '🛣️',
  weather: '🌦️',
  accidents: '⚠️',
  score: '🌿',
};

export default function JourneyScreen() {
  const { t } = useApp();

  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [errors, setErrors] = useState({});
  const [planning, setPlanning] = useState(false);

  const [result, setResult] = useState(null);
  const panelAnim = useMemo(() => new Animated.Value(0), []);

  useEffect(() => {
    if (!result) return undefined;
    const subscription = Animated.timing(panelAnim, {
      toValue: 1,
      duration: 340,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
    return () => subscription && subscription.stop();
  }, [result, panelAnim]);

  function closePanel() {
    Animated.timing(panelAnim, {
      toValue: 0,
      duration: 200,
      easing: Easing.in(Easing.cubic),
      useNativeDriver: false,
    }).start(() => setResult(null));
  }

  async function plan() {
    const next = {};
    if (!from.trim()) next.from = t('journeyErrorFrom');
    if (!to.trim()) next.to = t('journeyErrorTo');
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setPlanning(true);
    try {
      const data = await fetchJourneyAssessment({ from: from.trim(), to: to.trim() });
      setResult(data);
    } catch {
      // Мок не падает; с реальным API здесь появится обработка ошибки.
    } finally {
      setPlanning(false);
    }
  }

  const panelOpacity = panelAnim;
  const panelTranslate = panelAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [18, 0],
  });

  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.greeting}>{t('journeyGreeting')}</Text>
      <Text style={styles.greetingSub}>{t('journeySubtitle')}</Text>

      {/* Форма «откуда / куда» */}
      <View style={styles.card}>
        <TextField
          label={t('journeyFrom')}
          placeholder={t('journeyFromPlaceholder')}
          value={from}
          onChangeText={setFrom}
          error={errors.from}
          autoCapitalize="words"
        />
        <TextField
          label={t('journeyTo')}
          placeholder={t('journeyToPlaceholder')}
          value={to}
          onChangeText={setTo}
          error={errors.to}
          autoCapitalize="words"
        />
        <Button icon="→" loading={planning} onPress={plan}>
          {planning ? t('journeyPlanning') : t('journeyPlan')}
        </Button>
      </View>

      {/* Результат: карта + индикаторы (появляется в том же окне) */}
      {result ? (
        <Animated.View
          style={[styles.panel, { opacity: panelOpacity, transform: [{ translateY: panelTranslate }] }]}
        >
          <View style={styles.panelHead}>
            <View style={styles.panelTitleWrap}>
              <Text style={styles.panelTitle}>{t('routeTitle')}</Text>
              <Text style={styles.panelRoute} numberOfLines={1}>
                {result.from} → {result.to}
              </Text>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={t('close')}
              hitSlop={10}
              style={({ pressed }) => [
                styles.closeBtn,
                { opacity: pressed ? 0.5 : 1, transform: [{ scale: pressed ? 0.92 : 1 }] },
              ]}
              onPress={closePanel}
            >
              <Text style={styles.closeIcon}>×</Text>
            </Pressable>
          </View>

          <View style={styles.resultRow}>
            <View style={styles.mapWrap}>
              <MapPlaceholder title={t('mapPreview')} hint={t('mapHint')} />
            </View>
            <View style={styles.indColumn}>
              {result.indicators.map((ind) => (
                <IndicatorCard
                  key={ind.id}
                  icon={INDICATOR_ICONS[ind.id] ?? '•'}
                  label={indicatorLabel(ind.id)}
                  value={ind.value}
                  tone={indicatorTone(ind)}
                  sub={ind.id === 'score' ? t('tripScoreOutOf') : undefined}
                />
              ))}
            </View>
          </View>
        </Animated.View>
      ) : null}

      <Text style={styles.demoNote}>{t('demoNote')}</Text>
    </ScrollView>
  );

  function indicatorLabel(id) {
    const key = `ind${id.charAt(0).toUpperCase()}${id.slice(1)}`;
    return t(key);
  }

  function indicatorTone(ind) {
    if (ind.id === 'score') {
      const s = statusForScore(ind.score ?? 0);
      return s.key === 'safe' ? 'positive' : s.key === 'caution' ? 'warning' : 'negative';
    }
    return ind.tone ?? 'neutral';
  }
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
    gap: spacing.md,
  },
  greeting: {
    ...typography.hero,
    color: colors.text,
    includeFontPadding: false,
  },
  greetingSub: {
    ...typography.body,
    color: colors.textMuted,
    marginTop: -spacing.sm,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xl,
    gap: spacing.lg,
    ...shadows.card,
  },
  panel: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: spacing.lg,
    ...shadows.card,
  },
  panelHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  panelTitleWrap: {
    flex: 1,
    gap: 2,
  },
  panelTitle: {
    ...typography.subtitle,
    color: colors.text,
    includeFontPadding: false,
  },
  panelRoute: {
    ...typography.small,
    color: colors.textMuted,
    includeFontPadding: false,
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.surfaceSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeIcon: {
    fontSize: 20,
    lineHeight: 22,
    color: colors.textMuted,
    includeFontPadding: false,
  },
  resultRow: {
    flexDirection: 'row',
    gap: spacing.md,
    alignItems: 'stretch',
  },
  mapWrap: {
    flex: 1.55,
  },
  indColumn: {
    flex: 1,
    gap: spacing.sm + 2,
    justifyContent: 'space-between',
  },
  demoNote: {
    ...typography.small,
    color: colors.textFaint,
    textAlign: 'center',
    lineHeight: 17,
    marginTop: spacing.xs,
  },
});
