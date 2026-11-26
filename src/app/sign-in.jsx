import { useEffect, useMemo, useState } from 'react';
import {
  Animated,
  Easing,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';

import Button from '../components/Button';
import TextField from '../components/TextField';
import TopBar from '../components/TopBar';
import { useApp } from '../lib/AppProvider';
import { colors, radius, shadows, spacing, typography } from '../theme';
import brandIcon from '../../assets/icon.png';

export default function SignInScreen() {
  const router = useRouter();
  const { session, signIn, t } = useApp();

  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  // Уже авторизованы — сразу внутрь.
  useEffect(() => {
    if (session) router.replace('/');
  }, [session, router]);

  // Анимация переключателя login/signup:
  //  - thumb едет на пружине (нативный драйвер, только transform)
  //  - высота поля «Имя», прозрачность и цвета — на timing (JS-драйвер)
  const modeAnim = useMemo(() => new Animated.Value(0), []);
  const thumbAnim = useMemo(() => new Animated.Value(0), []);
  const [segmentWidth, setSegmentWidth] = useState(0);
  useEffect(() => {
    const to = mode === 'signup' ? 1 : 0;
    Animated.spring(thumbAnim, {
      toValue: to,
      stiffness: 210,
      damping: 26,
      mass: 0.8,
      useNativeDriver: true,
    }).start();
    Animated.timing(modeAnim, {
      toValue: to,
      duration: 300,
      easing: Easing.inOut(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, [mode, modeAnim, thumbAnim]);

  const nameHeight = modeAnim.interpolate({ inputRange: [0, 1], outputRange: [0, 76] });
  const thumbTranslate = thumbAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, Math.max(segmentWidth / 2, 0)],
  });
  const loginColor = modeAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.primaryDeep, colors.textMuted],
  });
  const signupColor = modeAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.textMuted, colors.primaryDeep],
  });

  async function submit() {
    const next = {};
    if (mode === 'signup' && !name.trim()) next.name = t('authErrorName');
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) next.email = t('authErrorEmail');
    if (password.length < 4) next.password = t('authErrorPassword');
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);
    await signIn({ name: name.trim(), email: email.trim() });
    setSubmitting(false);
    router.replace('/');
  }

  return (
    <View style={styles.root}>
      <TopBar showLogout={false} />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Бренд */}
          <View style={styles.hero}>
            <Image source={brandIcon} style={styles.heroIcon} />
            <Text style={styles.welcome}>{t('authWelcome')}</Text>
            <Text style={styles.subtitle}>{t('authSubtitle')}</Text>
          </View>

          {/* Форма в мягкой карточке */}
          <View style={styles.card}>
            {/* Переключатель Log in / Sign up */}
            <View
              style={styles.segment}
              onLayout={(e) => setSegmentWidth(e.nativeEvent.layout.width)}
            >
              <Animated.View
                pointerEvents="none"
                style={[
                  styles.segmentThumb,
                  {
                    width: segmentWidth ? segmentWidth / 2 - 4 : undefined,
                    transform: [{ translateX: thumbTranslate }],
                  },
                ]}
              />
              <SegmentLabel
                active={mode === 'login'}
                colorValue={loginColor}
                label={t('authLogin')}
                onPress={() => setMode('login')}
              />
              <SegmentLabel
                active={mode === 'signup'}
                colorValue={signupColor}
                label={t('authSignup')}
                onPress={() => setMode('signup')}
              />
            </View>

            {/* Имя — только для регистрации (появляется с анимацией) */}
            <Animated.View style={{ height: nameHeight, opacity: modeAnim, overflow: 'hidden' }}>
              <TextField
                label={t('authName')}
                placeholder={t('authNamePlaceholder')}
                value={name}
                onChangeText={setName}
                error={errors.name}
                autoCapitalize="words"
                textContentType="name"
              />
            </Animated.View>

            <TextField
              label={t('authEmail')}
              placeholder={t('authEmailPlaceholder')}
              value={email}
              onChangeText={setEmail}
              error={errors.email}
              autoCapitalize="none"
              autoComplete="email"
              keyboardType="email-address"
              textContentType="emailAddress"
            />

            <TextField
              label={t('authPassword')}
              placeholder={t('authPasswordPlaceholder')}
              value={password}
              onChangeText={setPassword}
              error={errors.password}
              secureTextEntry
              textContentType={mode === 'signup' ? 'newPassword' : 'password'}
            />

            <View style={{ height: spacing.lg }} />

            <Button loading={submitting} onPress={submit}>
              {mode === 'signup' ? t('authSubmitSignup') : t('authSubmitLogin')}
            </Button>

            <Text style={styles.demoNote}>{t('authDemo')}</Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

function SegmentLabel({ active, label, onPress, colorValue }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      onPress={onPress}
      style={({ pressed }) => [styles.segmentItem, { opacity: pressed ? 0.6 : 1 }]}
    >
      <Animated.Text style={[styles.segmentText, { color: colorValue }]}>{label}</Animated.Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  content: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xxl,
    paddingBottom: spacing.xxl,
  },
  hero: {
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.xxl,
  },
  heroIcon: {
    width: 84,
    height: 84,
    borderRadius: 26,
    marginBottom: spacing.sm,
    ...shadows.card,
  },
  welcome: {
    ...typography.hero,
    color: colors.text,
    textAlign: 'center',
    includeFontPadding: false,
  },
  subtitle: {
    ...typography.body,
    color: colors.textMuted,
    textAlign: 'center',
    maxWidth: 300,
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
  segment: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceSoft,
    borderRadius: radius.pill,
    padding: 4,
  },
  segmentThumb: {
    position: 'absolute',
    top: 4,
    left: 4,
    height: 44,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.card,
  },
  segmentItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: 44,
  },
  segmentText: {
    ...typography.subtitle,
    fontWeight: '700',
    includeFontPadding: false,
  },
  demoNote: {
    ...typography.small,
    color: colors.textFaint,
    textAlign: 'center',
    lineHeight: 17,
  },
});
