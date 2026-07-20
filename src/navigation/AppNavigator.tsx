import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import colors from '../theme/colors';

import HomeScreen from '../screens/HomeScreen';
import FleetScreen from '../screens/FleetScreen';
import RoutesScreen from '../screens/RoutesScreen';
import ShopScreen from '../screens/ShopScreen';
import StatsScreen from '../screens/StatsScreen';

const Tab = createBottomTabNavigator();

const tabIcons: Record<string, string> = {
  Home: '🏠',
  Fleet: '⛵',
  Routes: '🗺️',
  Shop: '🛒',
  Stats: '📊',
};

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused }) => (
            <Text style={{ fontSize: focused ? 24 : 20, opacity: focused ? 1 : 0.5 }}>
              {tabIcons[route.name] ?? '📍'}
            </Text>
          ),
          tabBarActiveTintColor: colors.tabBarActive,
          tabBarInactiveTintColor: colors.tabBarInactive,
          tabBarStyle: {
            backgroundColor: colors.tabBarBackground,
            borderTopColor: colors.border,
            paddingBottom: 4,
            height: 60,
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '600',
          },
          headerStyle: {
            backgroundColor: colors.canalBlue,
          },
          headerTintColor: colors.textInverse,
          headerTitleStyle: {
            fontWeight: '700',
          },
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Fleet" component={FleetScreen} />
        <Tab.Screen name="Routes" component={RoutesScreen} />
        <Tab.Screen name="Shop" component={ShopScreen} />
        <Tab.Screen name="Stats" component={StatsScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
