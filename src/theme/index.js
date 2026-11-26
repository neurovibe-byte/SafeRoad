/**
 * Дизайн-система SafeRoad.
 *
 * Мягкий минималистичный светлый стиль с зелёным оттенком.
 * Палитра: тёплый белый фон, мягкий шалфейно-зелёный акцент,
 * округлые углы и едва заметные тени.
 */

export const colors = {
  // Поверхности
  bg: '#F2F5F1',
  surface: '#FFFFFF',
  surfaceSoft: '#EAF0EA',
  surfacePressed: '#E2EAE3',
  border: '#E2E9E3',
  borderStrong: '#CFDAD0',

  // Текст
  text: '#20302A',
  textMuted: '#64756C',
  textFaint: '#9AA8A0',

  // Основной акцент (мягкий зелёный)
  primary: '#4C9A6C',
  primaryDeep: '#2F7A4E',
  primarySoft: 'rgba(76, 154, 108, 0.12)',
  onPrimary: '#FFFFFF',

  // Статусы
  green: '#3E9B63',
  greenSoft: 'rgba(62, 155, 99, 0.14)',
  yellow: '#C08A1E',
  yellowSoft: 'rgba(192, 138, 30, 0.14)',
  red: '#CC6157',
  redSoft: 'rgba(204, 97, 87, 0.14)',
  neutral: '#64756C',
  neutralSoft: 'rgba(100, 117, 108, 0.12)',

  shadow: '#2F7A4E',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 28,
};

export const radius = {
  sm: 12,
  md: 16,
  lg: 20,
  xl: 26,
  pill: 999,
};

export const shadows = {
  card: {
    shadowColor: colors.shadow,
    shadowOpacity: 0.05,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 2,
  },
  button: {
    shadowColor: colors.primary,
    shadowOpacity: 0.22,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 5 },
    elevation: 3,
  },
};

export const typography = {
  hero: { fontSize: 28, fontWeight: '700', letterSpacing: -0.4, lineHeight: 34 },
  title: { fontSize: 19, fontWeight: '700', letterSpacing: -0.3, lineHeight: 25 },
  subtitle: { fontSize: 15, fontWeight: '600', lineHeight: 21 },
  body: { fontSize: 15, fontWeight: '400', lineHeight: 22 },
  caption: { fontSize: 13, fontWeight: '500', lineHeight: 18 },
  small: { fontSize: 12, fontWeight: '500', lineHeight: 16 },
  score: { fontSize: 60, fontWeight: '700', letterSpacing: -1.5, lineHeight: 64 },
};

/**
 * Соответствие оценки (0–100, 100 = максимально безопасно)
 * визуальному статусу. Чисто презентационное отображение:
 * сама оценка приходит от бэкенда.
 */
export function statusForScore(score) {
  const s = Math.max(0, Math.min(100, score));
  if (s >= 75) {
    return { key: 'safe', color: colors.green, soft: colors.greenSoft };
  }
  if (s >= 45) {
    return { key: 'caution', color: colors.yellow, soft: colors.yellowSoft };
  }
  return { key: 'danger', color: colors.red, soft: colors.redSoft };
}

export const theme = { colors, spacing, radius, shadows, typography, statusForScore };
