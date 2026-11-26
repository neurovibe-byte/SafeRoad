/**
 * Слой данных: оценка поездки + статистика.
 *
 * ⚠️ ДЕМО-РЕЖИМ. Сейчас данные — моки (статичный payload с имитацией
 * сетевой задержки). Логика предикции (погода, аварии, покрытие, топливо)
 * НЕ реализована здесь намеренно — её добавит бэкенд-команда.
 *
 * ─────────────────────────────────────────────────────────────
 * Контракты интеграции с бэкендом (для backend-команды):
 *
 *   1) Оценка поездки:
 *      GET /api/journey/assessment?from=<query>&to=<query>
 *      → JourneyAssessment (JSDoc ниже).
 *
 *   2) Статистика пользователя:
 *      GET /api/users/me/statistics
 *      → DrivingStatistics (JSDoc ниже).
 *
 *   Меняется только реализация функций fetch* в этом файле.
 *   Компоненты и экраны изменений не потребуют.
 * ─────────────────────────────────────────────────────────────
 *
 * @typedef {Object} Indicator
 * @property {string} id       'road' | 'weather' | 'accidents' | 'score'
 * @property {string} value    значение для человека, напр. «Rain, 8°C»
 * @property {string} [tone]   'neutral' | 'positive' | 'warning' | 'negative'
 * @property {number} [score]  числовая оценка 0–100 (только для id 'score')
 *
 * @typedef {Object} JourneyAssessment
 * @property {string} from        откуда (текст, как ввёл пользователь)
 * @property {string} to          куда
 * @property {number} distanceKm  примерная длина маршрута, км
 * @property {Indicator[]} indicators
 * @property {string} generatedAt ISO-дата расчёта
 *
 * @typedef {Object} DrivingStatistics
 * @property {number} distanceKm     всего проехано, км
 * @property {number} fuelLiters     всего израсходовано топлива, л
 * @property {number} fuelPer100Km   средний расход, л / 100 км
 * @property {string} generatedAt    ISO-дата
 */

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Оценка поездки между точками.
 *
 * @param {{from: string, to: string}} route
 * @returns {Promise<JourneyAssessment>}
 */
export async function fetchJourneyAssessment(route) {
  // TODO(backend): заменить mock на реальный запрос:
  //   const res = await fetch(
  //     `/api/journey/assessment?from=${encodeURIComponent(route.from)}` +
  //     `&to=${encodeURIComponent(route.to)}`
  //   );
  //   if (!res.ok) throw new Error(`API ${res.status}`);
  //   return res.json();
  await delay(900);

  return {
    from: route.from,
    to: route.to,
    distanceKm: 42,
    generatedAt: new Date().toISOString(),
    indicators: [
      { id: 'road', value: 'Good', tone: 'positive' },
      { id: 'weather', value: 'Rain, 8°C', tone: 'warning' },
      { id: 'accidents', value: '2 nearby', tone: 'warning' },
      { id: 'score', value: '64', score: 64 },
    ],
  };
}

/**
 * Статистика вождения текущего пользователя.
 * @returns {Promise<DrivingStatistics>}
 */
export async function fetchDrivingStatistics() {
  // TODO(backend): заменить mock на реальный запрос:
  //   const res = await fetch('/api/users/me/statistics');
  //   if (!res.ok) throw new Error(`API ${res.status}`);
  //   return res.json();
  await delay(700);

  return {
    distanceKm: 1284,
    fuelLiters: 96.3,
    fuelPer100Km: 7.5,
    generatedAt: new Date().toISOString(),
  };
}

/**
 * Короткая строка «HH:MM» по ISO-дате.
 * @param {string} iso
 */
export function formatUpdatedAt(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}
