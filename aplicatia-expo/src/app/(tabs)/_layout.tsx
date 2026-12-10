import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router/js-tabs';
import React from 'react';

import { useStore } from '@/store/store';
import { colors, fonts } from '@/theme';

type IconName = keyof typeof Ionicons.glyphMap;

function tabIcon(name: IconName, focusedName: IconName) {
  const Icon = ({ color, size, focused }: { color: any; size: number; focused: boolean }) => (
    <Ionicons name={focused ? focusedName : name} size={size} color={color} />
  );
  Icon.displayName = `TabIcon(${focusedName})`;
  return Icon;
}

export default function TabsLayout() {
  const { cartCount, favorites } = useStore();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.gold,
        tabBarInactiveTintColor: '#8b8b8b',
        tabBarStyle: {
          backgroundColor: colors.black,
          borderTopColor: '#1e1e1e',
          paddingTop: 4,
        },
        tabBarLabelStyle: {
          fontSize: 9.5,
          fontWeight: '600',
          letterSpacing: 0.4,
          fontFamily: fonts.body,
        },
        tabBarBadgeStyle: {
          backgroundColor: colors.sale,
          color: '#ffffff',
          fontSize: 9,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Acasă',
          tabBarIcon: tabIcon('home-outline', 'home'),
        }}
      />
      <Tabs.Screen
        name="produse"
        options={{
          title: 'Produse',
          tabBarIcon: tabIcon('grid-outline', 'grid'),
        }}
      />
      <Tabs.Screen
        name="favorite"
        options={{
          title: 'Favorite',
          tabBarIcon: tabIcon('heart-outline', 'heart'),
          tabBarBadge: favorites.length > 0 ? favorites.length : undefined,
        }}
      />
      <Tabs.Screen
        name="cos"
        options={{
          title: 'Coș',
          tabBarIcon: tabIcon('bag-outline', 'bag'),
          tabBarBadge: cartCount > 0 ? cartCount : undefined,
        }}
      />
      <Tabs.Screen
        name="info"
        options={{
          title: 'Info',
          tabBarIcon: tabIcon('information-circle-outline', 'information-circle'),
        }}
      />
    </Tabs>
  );
}
