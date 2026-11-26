import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import FaqItem from '../../components/FaqItem';
import { useApp } from '../../lib/AppProvider';
import { colors, radius, shadows, spacing, typography } from '../../theme';

export default function HelpScreen() {
  const { t } = useApp();

  const steps = [
    { title: t('step1Title'), text: t('step1Text') },
    { title: t('step2Title'), text: t('step2Text') },
    { title: t('step3Title'), text: t('step3Text') },
  ];

  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>{t('helpTitle')}</Text>
      <Text style={styles.subtitle}>{t('helpSubtitle')}</Text>

      {/* Как это работает */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>{t('howItWorks')}</Text>
        <View style={styles.steps}>
          {steps.map((step, i) => (
            <View key={i} style={styles.step}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>{i + 1}</Text>
              </View>
              <View style={styles.stepTextWrap}>
                <Text style={styles.stepTitle}>{step.title}</Text>
                <Text style={styles.stepText}>{step.text}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* FAQ */}
      <Text style={styles.faqTitle}>{t('faqTitle')}</Text>
      <View style={styles.faqList}>
        <FaqItem question={t('faq1Q')} answer={t('faq1A')} defaultOpen />
        <FaqItem question={t('faq2Q')} answer={t('faq2A')} />
        <FaqItem question={t('faq3Q')} answer={t('faq3A')} />
        <FaqItem question={t('faq4Q')} answer={t('faq4A')} />
      </View>

      {/* Контакте */}
      <View style={styles.contactCard}>
        <Text style={styles.contactTitle}>{t('contact')}</Text>
        <Pressable
          accessibilityRole="link"
          onPress={() => Linking.openURL(`mailto:${t('contactEmail')}`)}
          style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}
        >
          <Text style={styles.contactEmail}>{t('contactEmail')}</Text>
        </Pressable>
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
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xl,
    ...shadows.card,
  },
  sectionTitle: {
    ...typography.subtitle,
    color: colors.text,
    marginBottom: spacing.lg,
  },
  steps: {
    gap: spacing.lg,
  },
  step: {
    flexDirection: 'row',
    gap: spacing.md,
    alignItems: 'flex-start',
  },
  stepNumber: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNumberText: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.primaryDeep,
    includeFontPadding: false,
  },
  stepTextWrap: {
    flex: 1,
    gap: 2,
    paddingTop: 1,
  },
  stepTitle: {
    ...typography.caption,
    fontWeight: '700',
    color: colors.text,
  },
  stepText: {
    ...typography.body,
    color: colors.textMuted,
    fontSize: 14,
  },
  faqTitle: {
    ...typography.subtitle,
    color: colors.text,
    marginTop: spacing.xl,
    marginBottom: spacing.md,
  },
  faqList: {
    gap: spacing.md,
  },
  contactCard: {
    marginTop: spacing.xl,
    backgroundColor: colors.surfaceSoft,
    borderRadius: radius.lg,
    padding: spacing.lg,
    alignItems: 'center',
    gap: spacing.xs,
  },
  contactTitle: {
    ...typography.caption,
    color: colors.textMuted,
  },
  contactEmail: {
    ...typography.caption,
    fontWeight: '700',
    color: colors.primaryDeep,
  },
});
