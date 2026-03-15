import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Linking, AppState, AppStateStatus, View, Text, Pressable, StyleSheet } from 'react-native';
import { useAuthStore } from '../store/authStore';
import { usePlanStore } from '../hooks/usePlanStore';
import { runMigrations } from '../services/database/db';
import { AppTabs } from './AppTabs';
import { PricingScreen } from '../screens/PricingScreen';
import { useTheme } from '../theme';

const Stack = createStackNavigator();

const linking = {
  prefixes: ['habittracker://'],
  config: {
    screens: {
      Main: {
        screens: {
          Dashboard: 'dashboard',
          Settings: 'settings',
        }
      },
      Pricing: 'pricing'
    }
  }
};

const LoginScreen = () => {
  const login = useAuthStore(s => s.login);
  const theme = useTheme();
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: theme.colors.background }}>
      <Text style={{ ...theme.typography['2xl'], color: theme.colors.text, marginBottom: theme.spacing.xl }}>Welcome Back</Text>
      <Pressable 
        style={{ backgroundColor: theme.colors.primary, padding: theme.spacing.lg, borderRadius: theme.radius.lg }}
        onPress={() => login('demo@example.com', 'password')}
      >
        <Text style={{ color: theme.colors.white, fontWeight: theme.fontWeights.bold }}>Login as Demo User</Text>
      </Pressable>
    </View>
  );
};

export const RootNavigator = () => {
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);
  const { loadPlan } = usePlanStore();
  const theme = useTheme();
  const [dbReady, setDbReady] = useState(false);

  useEffect(() => {
    runMigrations();
    setDbReady(true);
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      loadPlan();
    }
  }, [isAuthenticated, loadPlan]);

  useEffect(() => {
    // Handle deep links when app is opened or foregrounded
    const handleDeepLink = (event: { url: string }) => {
      const { url } = event;
      if (url.includes('payment/success')) {
        loadPlan(); // Refresh user plan to show Pro features!
      }
    };

    const sub = Linking.addEventListener('url', handleDeepLink);

    Linking.getInitialURL().then(url => {
      if (url) handleDeepLink({ url });
    });

    const appStateSub = AppState.addEventListener('change', (nextAppState: AppStateStatus) => {
      if (nextAppState === 'active' && isAuthenticated) {
        // Optimistically refresh plan status every time app comes to foreground
        loadPlan();
      }
    });

    return () => {
      sub.remove();
      appStateSub.remove();
    };
  }, [isAuthenticated, loadPlan]);

  if (!dbReady) return null;

  return (
    <NavigationContainer linking={linking}>
      <Stack.Navigator screenOptions={{ headerShown: false, cardStyle: { backgroundColor: theme.colors.background } }}>
        {isAuthenticated ? (
          <>
            <Stack.Screen name="Main" component={AppTabs} />
            <Stack.Screen 
              name="Pricing" 
              component={PricingScreen} 
              options={{ presentation: 'modal', headerShown: true, title: 'Upgrade to Pro' }} 
            />
          </>
        ) : (
          <Stack.Screen name="Auth" component={LoginScreen} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};
