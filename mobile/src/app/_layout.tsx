import { useEffect } from 'react';
import { Tabs, useSegments } from 'expo-router';
import { THEME } from '../theme';
import { AuthProvider } from '../auth/AuthContext';
import { offlineDownloadManager } from '../lib/offlineDownloadManager';
import { MobileSyncCoordinator } from '../components/MobileSyncCoordinator';
import { MobileSyncCoordinator } from '../components/MobileSyncCoordinator';

// Keep the existing five-tab navigation. Authentication routes are nested and
// hidden from the tab bar rather than replacing the app's navigation stack.
export default function Layout() {
  const segments = useSegments();
  const isAuthRoute = segments[0] === 'auth';

  useEffect(() => {
    void offlineDownloadManager.initialize().catch((error) => {
      console.warn('Offline library initialization failed; saved downloads remain untouched.', error);
    });
  }, []);

  return (
    <AuthProvider>
      <MobileSyncCoordinator />
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: isAuthRoute ? { display: 'none' } : {
            backgroundColor: THEME.colors.canvas,
            borderTopColor: THEME.colors.border,
            borderTopWidth: 0.5,
            height: 64,
            paddingBottom: 8,
            paddingTop: 6,
          },
          tabBarActiveTintColor: THEME.colors.accent,
          tabBarInactiveTintColor: THEME.colors.textMuted,
          tabBarLabelStyle: {
            fontSize: 10,
            fontWeight: '600',
            letterSpacing: 0.2,
            marginTop: 2,
          },
        }}
      >
        <Tabs.Screen name="index" options={{ href: null }} />
        <Tabs.Screen name="auth" options={{ href: null }} />
        <Tabs.Screen name="downloads" options={{ href: null }} />
        <Tabs.Screen name="offline-reader" options={{ href: null }} />

        <Tabs.Screen name="home" options={{ title: 'Home', tabBarIcon: ({ color, size }) => <TabIcon emoji="🏠" color={color} size={size} /> }} />
        <Tabs.Screen name="notes" options={{ title: 'Notes', tabBarIcon: ({ color, size }) => <TabIcon emoji="📖" color={color} size={size} /> }} />
        <Tabs.Screen name="quiz" options={{ title: 'Quiz', tabBarIcon: ({ color, size }) => <TabIcon emoji="📝" color={color} size={size} /> }} />
        <Tabs.Screen name="saved" options={{ title: 'Saved', tabBarIcon: ({ color, size }) => <TabIcon emoji="★" color={color} size={size} /> }} />
        <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: ({ color, size }) => <TabIcon emoji="👤" color={color} size={size} /> }} />
      </Tabs>
    </AuthProvider>
  );
}

function TabIcon({ emoji, color, size }: { emoji: string; color: string; size: number }) {
  const { Text } = require('react-native');
  return <Text style={{ fontSize: size - 2, textAlign: 'center', color }}>{emoji}</Text>;
}
