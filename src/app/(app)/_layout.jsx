import { Redirect, Tabs } from 'expo-router';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../../lib/AppProvider';
import TopBar from '../../components/TopBar';
import { colors } from '../../theme';

/**
 * Layout защищённой зоны приложения:
 *  - до загрузки состояния — мягкий спиннер
 *  - без сессии — редирект на /sign-in
 *  - с сессией — TopBar (язык + выход) + нижний таб-бар
 */
export default function AppLayout() {
  const { booted, session, t } = useApp();

  if (!booted) {
    return (
      <View style={styles.boot}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (!session) {
    return <Redirect href="/sign-in" />;
  }

  return (
    <View style={styles.root}>
      <TopBar />
      <Tabs
        screenOptions={{
          headerShown: false,
          animation: 'fade',
          contentStyle: { backgroundColor: colors.bg },
          tabBarActiveTintColor: colors.primaryDeep,
          tabBarInactiveTintColor: colors.textFaint,
          tabBarStyle: {
            backgroundColor: colors.surface,
            borderTopColor: colors.border,
          },
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: '600',
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: t('tabJourney'),
            tabBarIcon: ({ focused }) => (
              <TabIcon symbol="🧭" focused={focused} />
            ),
          }}
        />
        <Tabs.Screen
          name="stats"
          options={{
            title: t('tabStats'),
            tabBarIcon: ({ focused }) => (
              <TabIcon symbol="📊" focused={focused} />
            ),
          }}
        />
        <Tabs.Screen
          name="help"
          options={{
            title: t('tabHelp'),
            tabBarIcon: ({ focused }) => (
              <TabIcon symbol="❓" focused={focused} />
            ),
          }}
        />
      </Tabs>
    </View>
  );
}

function TabIcon({ symbol, focused }) {
  return <Text style={[styles.tabIcon, { opacity: focused ? 1 : 0.55 }]}>{symbol}</Text>;
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  boot: {
    flex: 1,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabIcon: { fontSize: 17, includeFontPadding: false },
});
