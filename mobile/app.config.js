const base = require('./app.json').expo;

module.exports = ({ config }) => ({
  ...config,
  ...base,
  scheme: 'nebnotes',
  extra: {
    ...(base.extra || {}),
    firebase: {
      apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY || '',
      authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN || 'nebnotes-nepal.firebaseapp.com',
      projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID || 'nebnotes-nepal',
      messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '505598000315',
      appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID || '1:505598000315:web:2a97733d436307c1aabd9e',
    },
    googleAndroidClientId: process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID || '',
    googleIosClientId: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID || '',
    googleWebClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID || '',
    apiBaseUrl: process.env.EXPO_PUBLIC_API_BASE_URL || 'https://nebnotes.pages.dev',
    turnstileSiteKey: process.env.EXPO_PUBLIC_TURNSTILE_SITE_KEY || process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || '',
  },
});
