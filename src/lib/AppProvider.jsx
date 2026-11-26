import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Animated, Easing } from 'react-native';
import * as FileSystem from 'expo-file-system/legacy';

import { DEFAULT_LANGUAGE, LANGUAGES, makeT } from './i18n';

/**
 * Глобальное состояние приложения: сессия + язык.
 *
 * ⚠️ ДЕМО-AUTH. Реальная авторизация (login / sign up) подключается
 * бэкенд-командой: замени реализацию signIn / signOut в этом файле
 * на вызовы API. UI (экран sign-in и guard в (app)/_layout) менять не нужно.
 *
 * Сессия и язык сохраняются локально на устройстве (expo-file-system),
 * чтобы переживают перезапуск приложения.
 */

const AppContext = createContext(null);

const STORE_FILE = FileSystem.documentDirectory + 'saferoad-state.json';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function readStore() {
  try {
    const info = await FileSystem.getInfoAsync(STORE_FILE);
    if (!info.exists) return null;
    return JSON.parse(await FileSystem.readAsStringAsync(STORE_FILE));
  } catch {
    return null;
  }
}

async function writeStore(state) {
  try {
    await FileSystem.writeAsStringAsync(STORE_FILE, JSON.stringify(state));
  } catch {
    // Хранение — приятный бонус: если не удалось сохранить, работаем в памяти.
  }
}

export function AppProvider({ children }) {
  const [booted, setBooted] = useState(false);
  const [session, setSession] = useState(null);
  const [lang, setLangState] = useState(DEFAULT_LANGUAGE);

  // Глобальный кроссфейд: плавно затемняем весь экран, меняем состояние
  // (язык / сессию) и возвращаем прозрачность.
  const fadeAnim = useMemo(() => new Animated.Value(1), []);
  const fadeBusy = useRef(false);

  const fadeSwap = useCallback(
    (swap) => {
      if (fadeBusy.current) return;
      fadeBusy.current = true;
      Animated.timing(fadeAnim, {
        toValue: 0.35,
        duration: 150,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: true,
      }).start(() => {
        swap();
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 340,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }).start(() => {
          fadeBusy.current = false;
        });
      });
    },
    [fadeAnim],
  );

  // Загружаем сохранённое состояние при старте.
  useEffect(() => {
    (async () => {
      const stored = await readStore();
      if (stored) {
        if (stored.session) setSession(stored.session);
        if (stored.lang && LANGUAGES.some((l) => l.code === stored.lang)) {
          setLangState(stored.lang);
        }
      }
      setBooted(true);
    })();
  }, []);

  const persist = useCallback(async (nextSession, nextLang) => {
    await writeStore({ session: nextSession, lang: nextLang });
  }, []);

  /**
   * Мок-авторизация.
   * TODO(backend): заменить на реальный login/signup запрос.
   * @param {{name?: string, email: string}} creds
   * @returns {Promise<{name: string, email: string}>}
   */
  const signIn = useCallback(
    async ({ name = '', email }) => {
      await sleep(800); // имитация сети
      const next = { name: name || email.split('@')[0], email, provider: 'mock' };
      setSession(next);
      persist(next, lang);
      return next;
    },
    [lang, persist],
  );

  const signOut = useCallback(async () => {
    fadeSwap(() => setSession(null));
    persist(null, lang);
  }, [lang, persist, fadeSwap]);

  const setLang = useCallback(
    (next) => {
      if (next === lang) return;
      fadeSwap(() => setLangState(next));
      persist(session, next);
    },
    [session, lang, persist, fadeSwap],
  );

  const t = useMemo(() => makeT(lang), [lang]);

  const value = useMemo(
    () => ({
      booted,
      session,
      signIn,
      signOut,
      lang,
      setLang,
      t,
    }),
    [booted, session, signIn, signOut, lang, setLang, t],
  );

  return (
    <AppContext.Provider value={value}>
      <Animated.View style={{ flex: 1, opacity: fadeAnim }}>{children}</Animated.View>
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>');
  return ctx;
}
