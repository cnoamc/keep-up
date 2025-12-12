// app/_layout.tsx
import { Stack } from 'expo-router';
import React, { useEffect } from 'react';
import { Platform } from 'react-native';
import Purchases, { LOG_LEVEL } from 'react-native-purchases';
import { PremiumProvider } from '../Providers/PremiumProvider';

export default function RootLayout() {
  useEffect(() => {
    // Debug logs from RevenueCat (you'll see them in Metro)
    Purchases.setLogLevel(LOG_LEVEL.VERBOSE);

    if (Platform.OS === 'ios') {
      Purchases.configure({
        apiKey: 'test_s0lDNiiaG...YOUR_IOS_TEST_KEY_HERE', // 👈 your iOS test key
      });
    } else if (Platform.OS === 'android') {
      // When you add an Android app in RevenueCat, put that key here
      Purchases.configure({
        apiKey: 'YOUR_ANDROID_API_KEY_HERE',
      });
    }
  }, []);

  return (
    <PremiumProvider>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#050816' },
          headerTitleStyle: {
            color: '#F9FAFB',
            fontWeight: '600',
            fontSize: 18,
          },
          headerTintColor: '#F9FAFB',
          headerBackTitleVisible: true,
        }}
      >
        <Stack.Screen
          name="(tabs)"
          options={{ headerShown: false, title: 'List' }}
        />
        <Stack.Screen name="add" options={{ title: 'Add item' }} />
        <Stack.Screen name="premium" options={{ title: 'Premium' }} />
        <Stack.Screen
          name="modal"
          options={{ presentation: 'modal', title: 'Info' }}
        />
      </Stack>
    </PremiumProvider>
  );
}
