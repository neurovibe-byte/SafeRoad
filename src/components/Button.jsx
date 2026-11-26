import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radius, shadows, spacing, typography } from '../theme';

/**
 * Базовая кнопка SafeRoad.
 *
 * Хорошая «работоспособность» кнопок:
 *  - мягкий зрительный отклик (scale + opacity) при нажатии
 *  - состояния: default / pressed / disabled / loading
 *  - loading блокирует повторные нажатия (no double-tap)
 *  - минимальная площадь нажатия 54px
 *  - корректные A11y-роли и состояния
 *
 * @param {import('react').PropsWithChildren<{
 *   variant?: 'primary' | 'secondary' | 'ghost',
 *   loading?: boolean,
 *   disabled?: boolean,
 *   icon?: string,
 *   onPress?: () => void,
 *   style?: object,
 * }>} props
 */
export default function Button({
  variant = 'primary',
  loading = false,
  disabled = false,
  icon,
  onPress,
  style,
  children,
}) {
  const isBlocked = loading || disabled;

  const bgByVariant = {
    primary: colors.primary,
    secondary: colors.surface,
    ghost: 'transparent',
  };
  const fgByVariant = {
    primary: colors.onPrimary,
    secondary: colors.primaryDeep,
    ghost: colors.textMuted,
  };
  const borderByVariant = {
    primary: 'transparent',
    secondary: colors.borderStrong,
    ghost: 'transparent',
  };
  const spinnerColor = variant === 'primary' ? colors.onPrimary : colors.primary;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isBlocked, busy: loading }}
      disabled={isBlocked}
      hitSlop={4}
      style={({ pressed }) => [
        styles.base,
        variant === 'primary' && !disabled && styles.primaryShadow,
        {
          backgroundColor: bgByVariant[variant],
          borderColor: borderByVariant[variant],
          transform: [{ scale: pressed && !isBlocked ? 0.98 : 1 }],
          opacity: disabled ? 0.4 : pressed ? 0.9 : 1,
        },
        style,
      ]}
      onPress={onPress}
    >
      <View style={styles.row}>
        {loading ? (
          <ActivityIndicator color={spinnerColor} style={styles.iconSlot} />
        ) : icon ? (
          <Text style={[styles.icon, { color: fgByVariant[variant] }]}>{icon}</Text>
        ) : null}
        <Text
          style={[
            styles.label,
            { color: fgByVariant[variant], fontWeight: variant === 'ghost' ? '600' : '700' },
          ]}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {children}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 54,
    borderRadius: radius.lg,
    borderWidth: 1,
    paddingHorizontal: spacing.xl,
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryShadow: {
    ...shadows.button,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconSlot: {
    marginRight: spacing.sm,
    margin: 0,
  },
  icon: {
    fontSize: 17,
    marginRight: spacing.sm,
    includeFontPadding: false,
  },
  label: {
    ...typography.subtitle,
    includeFontPadding: false,
  },
});
