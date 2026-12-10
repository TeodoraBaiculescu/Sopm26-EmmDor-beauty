import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';

import { Toast } from '@/components/Toast';
import { StoreProvider } from '@/store/store';
import { colors, fonts } from '@/theme';

export default function RootLayout() {
  return (
    <StoreProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.black },
          headerTintColor: colors.gold,
          headerTitleStyle: {
            fontFamily: fonts.heading,
            fontSize: 16,
            fontWeight: '600',
          },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: colors.background },
          headerBackButtonDisplayMode: 'minimal',
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="produs/[id]" options={{ title: 'Detalii produs' }} />
        <Stack.Screen name="checkout" options={{ title: 'Finalizare comandă' }} />
        <Stack.Screen name="contact" options={{ title: 'Contact' }} />
        <Stack.Screen name="branduri-accesibile" options={{ title: 'Branduri accesibile' }} />
        <Stack.Screen name="branduri-lux" options={{ title: 'Branduri de lux' }} />
        <Stack.Screen name="promotii" options={{ title: 'Promoții' }} />
        <Stack.Screen name="cariere" options={{ title: 'Cariere' }} />
        <Stack.Screen name="despre-noi" options={{ title: 'Despre noi' }} />
        <Stack.Screen
          name="emma-carabelea-lounge"
          options={{ title: 'Emma Carabelea Lounge' }}
        />
        <Stack.Screen name="modalitati-plata" options={{ title: 'Modalități de plată' }} />
        <Stack.Screen name="conditii-livrare" options={{ title: 'Condiții de livrare' }} />
        <Stack.Screen name="politica-retur" options={{ title: 'Politica de retur' }} />
      </Stack>
      <Toast />
    </StoreProvider>
  );
}
