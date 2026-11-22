// Supabase client for React Native
// Uses environment variables defined in the mobile project's .env (if any).
// Fallbacks are empty strings; the app will show an error if not configured.

import { createClient } from '@supabase/supabase-js';
import * as SecureStore from 'expo-secure-store';

// Helper to load env vars via expo-constants (works in Expo managed workflow)
import Constants from 'expo-constants';

const SUPABASE_URL = (Constants.manifest?.extra?.SUPABASE_URL as string) ?? '';
const SUPABASE_ANON_KEY = (Constants.manifest?.extra?.SUPABASE_ANON_KEY as string) ?? '';

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.warn('Supabase credentials are not set in app config. Authentication will not work.');
}

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  // Use SecureStore for persisting the auth session securely on device.
  auth: {
    storage: {
      async getItem(key: string) {
        return await SecureStore.getItemAsync(key);
      },
      async setItem(key: string, value: string) {
        await SecureStore.setItemAsync(key, value);
      },
      async removeItem(key: string) {
        await SecureStore.deleteItemAsync(key);
      },
    },
  },
});

// Helper to refresh the session on app start
export async function restoreSession() {
  const { data, error } = await supabase.auth.getSession();
  if (error) console.error('Supabase session restore error', error);
  return data?.session ?? null;
}
