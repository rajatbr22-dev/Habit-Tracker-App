import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTheme } from '../theme';
import { DashboardScreen } from '../screens/DashboardScreen';

const Tab = createBottomTabNavigator();

const DummyScreen = () => null;

export const AppTabs = () => {
  const theme = useTheme();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textMuted,
        tabBarStyle: {
          backgroundColor: theme.colors.background,
          borderTopColor: theme.colors.border,
          elevation: 0,
        },
      }}
    >
      <Tab.Screen 
        name="Dashboard" 
        component={DashboardScreen} 
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="view-dashboard" size={size} color={color} />
          )
        }}
      />
      <Tab.Screen 
        name="Habits" 
        component={DummyScreen} // Placeholder for Habit List
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="format-list-checks" size={size} color={color} />
          )
        }}
      />
      <Tab.Screen 
        name="Settings" 
        component={DummyScreen} // Placeholder for Settings
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="cog" size={size} color={color} />
          )
        }}
      />
    </Tab.Navigator>
  );
};
