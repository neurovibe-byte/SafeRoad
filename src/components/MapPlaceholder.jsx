import { StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing, typography } from '../theme';

/**
 * Плейсхолдер карты: «будет карта».
 * Рисуем мягкую псевдо-дорогу (пунктир, точки старта и финиша) —
 * реальную карту подключит бэкенд-команда (маппинг-провайдер).
 *
 * @param {{title: string, hint: string}} props
 */
export default function MapPlaceholder({ title, hint }) {
  return (
    <View style={styles.map}>
      {/* Пунктир «дороги» */}
      <View style={styles.routeLine} />

      {/* Старт */}
      <View style={styles.startDot} />
      <Text style={styles.startLabel}>A</Text>

      {/* Финиш */}
      <Text style={styles.endPin}>📍</Text>

      <View style={styles.captionBox}>
        <Text style={styles.captionTitle}>{title}</Text>
        <Text style={styles.captionHint}>{hint}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  map: {
    flex: 1,
    backgroundColor: colors.surfaceSoft,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.borderStrong,
    overflow: 'hidden',
    minHeight: 210,
  },
  routeLine: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: 240,
    height: 0,
    marginTop: -1,
    marginLeft: -120,
    borderTopWidth: 2.5,
    borderStyle: 'dashed',
    borderColor: colors.primary,
    opacity: 0.45,
    transform: [{ rotate: '-30deg' }],
  },
  startDot: {
    position: 'absolute',
    left: '14%',
    bottom: '20%',
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.primary,
    borderWidth: 2.5,
    borderColor: colors.surface,
  },
  startLabel: {
    position: 'absolute',
    left: '14%',
    bottom: '30%',
    fontSize: 10,
    fontWeight: '800',
    color: colors.primaryDeep,
  },
  endPin: {
    position: 'absolute',
    right: '12%',
    top: '14%',
    fontSize: 24,
  },
  captionBox: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: spacing.md,
    alignItems: 'center',
    gap: 2,
  },
  captionTitle: {
    ...typography.caption,
    color: colors.textMuted,
    fontWeight: '700',
    includeFontPadding: false,
  },
  captionHint: {
    ...typography.small,
    color: colors.textFaint,
    includeFontPadding: false,
  },
});
