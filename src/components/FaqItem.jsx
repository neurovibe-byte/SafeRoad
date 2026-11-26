import { useMemo, useState } from 'react';
import { Animated, Easing, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing, typography } from '../theme';

/**
 * FAQ-элемент с плавным раскрытием (Animated height + поворот стрелки).
 *
 * @param {{question: string, answer: string, defaultOpen?: boolean}} props
 */
export default function FaqItem({ question, answer, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const [height, setHeight] = useState(0);
  const anim = useMemo(() => new Animated.Value(defaultOpen ? 1 : 0), [defaultOpen]);

  function toggle() {
    const next = !open;
    setOpen(next);
    Animated.timing(anim, {
      toValue: next ? 1 : 0,
      duration: 280,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }

  const answerHeight = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, Math.max(height, 1)],
  });
  const chevronRotate = anim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  return (
    <View style={styles.item}>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        style={({ pressed }) => [
          styles.question,
          { opacity: pressed ? 0.65 : 1 },
        ]}
        onPress={toggle}
      >
        <Text style={styles.questionText} numberOfLines={2}>
          {question}
        </Text>
        <Animated.View style={{ transform: [{ rotate: chevronRotate }] }}>
          <Text style={styles.chevron}>⌄</Text>
        </Animated.View>
      </Pressable>
      <Animated.View style={{ height: answerHeight, opacity: anim, overflow: 'hidden' }}>
        <Text
          style={styles.answer}
          onLayout={(e) => setHeight(e.nativeEvent.layout.height)}
        >
          {answer}
        </Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.lg,
  },
  question: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    paddingVertical: spacing.lg,
  },
  questionText: {
    ...typography.caption,
    fontWeight: '700',
    color: colors.text,
    flex: 1,
    includeFontPadding: false,
  },
  chevron: {
    fontSize: 20,
    lineHeight: 22,
    color: colors.primary,
    includeFontPadding: false,
  },
  answer: {
    ...typography.body,
    color: colors.textMuted,
    paddingBottom: spacing.lg,
    includeFontPadding: false,
  },
});
