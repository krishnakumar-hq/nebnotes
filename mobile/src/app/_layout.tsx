import React from 'react';
import { Tabs } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { SafeAreaProvider, SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { THEME } from '../theme';

function StudioTabs() {
  const insets = useSafeAreaInsets();
  const bottomPad = Math.max(insets.bottom, 8);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: THEME.colors.background }} edges={['top']}>
      <StatusBar style="dark" backgroundColor={THEME.colors.background} />
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarHideOnKeyboard: true,
          tabBarStyle: {
            backgroundColor: THEME.colors.canvas,
            borderTopColor: THEME.colors.border,
            borderTopWidth: 1,
            height: 56 + bottomPad,
            paddingBottom: bottomPad,
            paddingTop: 6,
            elevation: 0,
          },
          tabBarActiveTintColor: THEME.colors.primary,
          tabBarInactiveTintColor: THEME.colors.textMuted,
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: '700',
            letterSpacing: 0.1,
            marginTop: 2,
          },
        }}
      >
        {/* Hidden root & drill-down routes */}
        <Tabs.Screen name="index" options={{ href: null }} />
        <Tabs.Screen name="grade" options={{ href: null }} />
        <Tabs.Screen name="subject" options={{ href: null }} />
        <Tabs.Screen name="chapter" options={{ href: null }} />
        <Tabs.Screen name="search" options={{ href: null }} />
        <Tabs.Screen name="quiz" options={{ href: null }} />
        <Tabs.Screen name="notes" options={{ href: null }} />

        <Tabs.Screen
          name="home"
          options={{
            title: 'Home',
            tabBarIcon: ({ color, size }) => (
              <Feather name="home" size={size - 2} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="explore"
          options={{
            title: 'Explore',
            tabBarIcon: ({ color, size }) => (
              <Feather name="compass" size={size - 2} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="tutor"
          options={{
            title: 'AI Tutor',
            tabBarIcon: ({ color, size }) => (
              <Feather name="message-square" size={size - 2} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="saved"
          options={{
            title: 'Saved',
            tabBarIcon: ({ color, size }) => (
              <Feather name="bookmark" size={size - 2} color={color} />
            ),
          }}
        />
      </Tabs>
    </SafeAreaView>
  );
}

export default function Layout() {
  return (
    <SafeAreaProvider>
      <StudioTabs />
    </SafeAreaProvider>
  );
}
