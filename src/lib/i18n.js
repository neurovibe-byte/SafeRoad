/**
 * Международлизация: EN (по умолчанию) и RU.
 *
 * @typedef {'en' | 'ru'} Lang
 */

export const LANGUAGES = [
  { code: 'en', native: 'English', short: 'EN' },
  { code: 'ru', native: 'Русский', short: 'RU' },
];

export const DEFAULT_LANGUAGE = 'en';

const en = {
  // Общее
  appName: 'SafeRoad',
  demoNote:
    'Demo mode: the data shown is test data. Real data is connected by the backend team.',
  close: 'Close',
  back: 'Back',
  language: 'Change language',
  logOut: 'Log out',
  tabJourney: 'Journey',
  tabStats: 'Statistics',
  tabHelp: 'Help',

  // Sign in / Sign up
  authWelcome: 'Welcome to SafeRoad',
  authSubtitle: 'Plan safer trips with weather, road and accident insights.',
  authLogin: 'Log in',
  authSignup: 'Sign up',
  authName: 'Name',
  authNamePlaceholder: 'Your name',
  authEmail: 'Email',
  authEmailPlaceholder: 'you@example.com',
  authPassword: 'Password',
  authPasswordPlaceholder: 'At least 4 characters',
  authErrorEmail: 'Enter a valid email address.',
  authErrorPassword: 'Password must be at least 4 characters.',
  authErrorName: 'Please enter your name.',
  authSubmitLogin: 'Log in',
  authSubmitSignup: 'Create account',
  authDemo: 'Demo mode: any email and password will work.',

  // Вкладка: Journey
  journeyGreeting: 'Plan your journey',
  journeySubtitle: 'Where are you going today?',
  journeyFrom: 'From',
  journeyFromPlaceholder: 'City or address',
  journeyTo: 'To',
  journeyToPlaceholder: 'Where to?',
  journeyErrorFrom: 'Enter where you start from.',
  journeyErrorTo: 'Enter your destination.',
  journeyPlan: 'Plan my route',
  journeyPlanning: 'Planning…',
  routeTitle: 'Your route',
  mapPreview: 'Map preview',
  mapHint: 'Map will be connected by the backend',
  indRoad: 'Road quality',
  indWeather: 'Weather',
  indAccidents: 'Accidents',
  indScore: 'Trip score',
  indRoadValue: 'Good',
  indWeatherValue: 'Rain, 8°C',
  indAccidentsValue: '2 nearby',
  tripScoreOutOf: 'out of 100',

  // Вкладка: Statistics
  statsTitle: 'Statistics',
  statsSubtitle: 'Your driving overview',
  statDistance: 'Distance traveled',
  statDistanceValue: '1,284',
  statDistanceUnit: 'km',
  statFuel: 'Fuel used',
  statFuelValue: '96.3',
  statFuelUnit: 'L',
  statPer100: 'Consumption',
  statPer100Value: '7.5',
  statPer100Unit: 'L / 100 km',
  statsNote:
    'Approximate values. Real tracking and per-100-km calculations are provided by the backend.',

  // Вкладка: Help
  helpTitle: 'Help',
  helpSubtitle: 'How to use SafeRoad',
  howItWorks: 'How it works',
  step1Title: 'Plan a route',
  step1Text: 'Enter where you start from and where you are going, then press “Plan my route”.',
  step2Title: 'Check the indicators',
  step2Text:
    'The map and small indicator boxes show road quality, weather, nearby accidents and the overall trip score.',
  step3Title: 'Track your statistics',
  step3Text:
    'The Statistics tab shows distance traveled, fuel used and average consumption per 100 km.',
  faqTitle: 'Frequently asked questions',
  faq1Q: 'What does the trip score mean?',
  faq1A:
    'It is a single number from 0 to 100 that summarizes how safe the trip looks right now. Higher is safer. The score is calculated by the backend from weather, road and accident data.',
  faq2Q: 'Where does the data come from?',
  faq2A:
    'Weather, road quality and accident data are provided by the backend service. In demo mode you see test values.',
  faq3Q: 'How do I switch the language?',
  faq3A:
    'Tap the language button (EN / RU) at the top right of any screen. English is the default language.',
  faq4Q: 'Is my data stored on my device?',
  faq4A:
    'Your session and language preference are stored locally on your device only.',
  contact: 'Need more help?',
  contactEmail: 'support@saferoad.app',
};

const ru = {
  // Общее
  appName: 'SafeRoad',
  demoNote:
    'Демо-режим: показанные данные — тестовые. Реальные данные подключает бэкенд-команда.',
  close: 'Закрыть',
  back: 'Назад',
  language: 'Сменить язык',
  logOut: 'Выйти',
  tabJourney: 'Поездка',
  tabStats: 'Статистика',
  tabHelp: 'Помощь',

  // Вход / Регистрация
  authWelcome: 'Добро пожаловать в SafeRoad',
  authSubtitle: 'Планируйте безопасные поездки с учётом погоды, дорог и аварий.',
  authLogin: 'Войти',
  authSignup: 'Регистрация',
  authName: 'Имя',
  authNamePlaceholder: 'Ваше имя',
  authEmail: 'Email',
  authEmailPlaceholder: 'you@example.com',
  authPassword: 'Пароль',
  authPasswordPlaceholder: 'Минимум 4 символа',
  authErrorEmail: 'Введите корректный email.',
  authErrorPassword: 'Пароль должен быть не короче 4 символов.',
  authErrorName: 'Пожалуйста, введите имя.',
  authSubmitLogin: 'Войти',
  authSubmitSignup: 'Создать аккаунт',
  authDemo: 'Демо-режим: подойдут любые email и пароль.',

  // Вкладка: Поездка
  journeyGreeting: 'Спланируйте поездку',
  journeySubtitle: 'Куда вы едете сегодня?',
  journeyFrom: 'Откуда',
  journeyFromPlaceholder: 'Город или адрес',
  journeyTo: 'Куда',
  journeyToPlaceholder: 'Куда едем?',
  journeyErrorFrom: 'Укажите, откуда вы стартуете.',
  journeyErrorTo: 'Укажите пункт назначения.',
  journeyPlan: 'Построить маршрут',
  journeyPlanning: 'Строим…',
  routeTitle: 'Ваш маршрут',
  mapPreview: 'Предпросмотр карты',
  mapHint: 'Карту подключит бэкенд',
  indRoad: 'Качество дороги',
  indWeather: 'Погода',
  indAccidents: 'Аварии',
  indScore: 'Оценка поездки',
  indRoadValue: 'Хорошее',
  indWeatherValue: 'Дождь, 8°C',
  indAccidentsValue: '2 рядом',
  tripScoreOutOf: 'из 100',

  // Вкладка: Статистика
  statsTitle: 'Статистика',
  statsSubtitle: 'Обзор ваших поездок',
  statDistance: 'Пройдено',
  statDistanceValue: '1 284',
  statDistanceUnit: 'км',
  statFuel: 'Топливо израсходовано',
  statFuelValue: '96,3',
  statFuelUnit: 'л',
  statPer100: 'Расход',
  statPer100Value: '7,5',
  statPer100Unit: 'л / 100 км',
  statsNote:
    'Приблизительные значения. Реальный трекинг и расчёт на 100 км предоставляет бэкенд.',

  // Вкладка: Помощь
  helpTitle: 'Помощь',
  helpSubtitle: 'Как пользоваться SafeRoad',
  howItWorks: 'Как это работает',
  step1Title: 'Постройте маршрут',
  step1Text: 'Введите, откуда вы стартуете и куда едете, и нажмите «Построить маршрут».',
  step2Title: 'Посмотрите индикаторы',
  step2Text:
    'Карта и маленькие боксы показывают качество дороги, погоду, аварии рядом и общую оценку поездки.',
  step3Title: 'Следите за статистикой',
  step3Text:
    'Во вкладке «Статистика» — пройденные километры, израсходованное топливо и средний расход на 100 км.',
  faqTitle: 'Частые вопросы',
  faq1Q: 'Что означает оценка поездки?',
  faq1A:
    'Это одно число от 0 до 100, которое суммирует, насколько безопасной выглядит поездка прямо сейчас. Чем выше — тем безопаснее. Оценка рассчитывается бэкендом по погоде, дороге и авариям.',
  faq2Q: 'Откуда берутся данные?',
  faq2A:
    'Погоду, качество дороги и аварии предоставляет бэкенд-сервис. В демо-режиме вы видите тестовые значения.',
  faq3Q: 'Как сменить язык?',
  faq3A:
    'Нажмите кнопку языка (EN / RU) в правом верхнем углу любого экрана. Язык по умолчанию — английский.',
  faq4Q: 'Хранятся ли мои данные на устройстве?',
  faq4A:
    'Сессия и выбранный язык хранятся только локально на вашем устройстве.',
  contact: 'Нужна ещё помощь?',
  contactEmail: 'support@saferoad.app',
};

export const dictionaries = { en, ru };

/**
 * @param {Lang} lang
 * @returns {(key: string) => string}
 */
export function makeT(lang) {
  const dict = dictionaries[lang] ?? dictionaries.en;
  const fallback = dictionaries.en;
  return (key) => dict[key] ?? fallback[key] ?? key;
}
