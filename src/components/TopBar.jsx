import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useApp } from '../lib/AppProvider';
import { LANGUAGES } from '../lib/i18n';
import { colors, radius, spacing, typography } from '../theme';
import brandIcon from '../../assets/icon.png';

/** Иконка «питание» (выход из аккаунта), нарисована на View. */
function PowerIcon({ color }) {
  return (
    <View style={styles.powerBox}>
      <View
        style={[
          styles.powerArc,
          { borderColor: color, borderTopColor: 'transparent' },
        ]}
      />
      <View style={[styles.powerLine, { backgroundColor: color }]} />
    </View>
  );
}

/**
 * Верхняя панель: бренд + переключатель языка + выход из аккаунта.
 *
 * @param {{showLogout?: boolean}} props
 */
export default function TopBar({ showLogout = true }) {
  const insets = useSafeAreaInsets();
  const { session, signOut, lang, setLang, t } = useApp();

  const other = LANGUAGES.find((l) => l.code !== lang);

  return (
    <View style={[styles.wrap, { paddingTop: insets.top + spacing.sm }]}>
      <View style={styles.row}>
        {/* Бренд */}
        <View style={styles.brandRow}>
          <ImageBrand />
          <Text style={styles.brand}>{t('appName')}</Text>
        </View>

        <View style={{ flex: 1 }} />

        {/* Язык: показывает язык, на который переключаем */}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t('language')}
          hitSlop={8}
          style={({ pressed }) => [
            styles.langBtn,
            {
              opacity: pressed ? 0.6 : 1,
              transform: [{ scale: pressed ? 0.96 : 1 }],
            },
          ]}
          onPress={() => setLang(other.code)}
        >
          <Text style={styles.langText}>{other.short}</Text>
        </Pressable>

        {showLogout ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t('logOut')}
            hitSlop={8}
            style={({ pressed }) => [
              styles.logoutBtn,
              {
                opacity: pressed ? 0.6 : 1,
                transform: [{ scale: pressed ? 0.96 : 1 }],
              },
            ]}
            onPress={signOut}
          >
            <PowerIcon color={colors.textMuted} />
          </Pressable>
        ) : null}
      </View>
      {session ? (
        <Text style={styles.sessionEmail} numberOfLines={1}>
          {session.email}
        </Text>
      ) : null}
    </View>
  );
}

function ImageBrand() {
  // Логотип: фирменная иконка (машина на дороге)
  return <Image source={brandIcon} style={styles.brandIcon} />;
}

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: spacing.xl,
    backgroundColor: colors.bg,
    gap: spacing.xs,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 44,
    gap: spacing.md,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm + 1,
  },
  brandIcon: {
    width: 30,
    height: 30,
    borderRadius: 9,
  },
  brand: {
    ...typography.title,
    color: colors.text,
    includeFontPadding: false,
  },
  sessionEmail: {
    ...typography.small,
    color: colors.textFaint,
    marginHorizontal: spacing.sm + 1,
  },
  langBtn: {
    minWidth: 44,
    height: 36,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
  },
  langText: {
    ...typography.small,
    fontWeight: '700',
    color: colors.primaryDeep,
    letterSpacing: 0.5,
    includeFontPadding: false,
  },
  logoutBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  powerBox: {
    width: 22,
    height: 22,
  },
  powerArc: {
    position: 'absolute',
    top: 3,
    left: 3,
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1.8,
  },
  powerLine: {
    position: 'absolute',
    top: 0,
    left: 10.1,
    width: 1.8,
    height: 9,
    borderRadius: 1,
  },
});
