/**
 * PaperTrail AI - Root Layout
 * Root navigation using Expo Router.
 */

import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'react-native';
import { Colors } from '../constants/colors';

export default function RootLayout() {
  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      <Stack
        screenOptions={{
          headerShown: false,
          animation: 'fade',
          contentStyle: { backgroundColor: Colors.background },
        }}
      >
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="auth" />
        <Stack.Screen name="(tabs)" options={{ animation: 'fade' }} />
        <Stack.Screen name="upload" options={{ animation: 'slide_from_bottom', presentation: 'modal' }} />
        <Stack.Screen name="autofill" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="collaboration" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="audit" options={{ animation: 'slide_from_right' }} />
      </Stack>
    </>
  );
}
