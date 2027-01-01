import React, { useMemo, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { WebView, type WebViewMessageEvent } from 'react-native-webview';
import { THEME } from '../theme';

type Props = {
  siteKey: string;
  baseUrl?: string;
  action: 'register' | 'login' | 'forgot-password';
  onToken: (token: string) => void;
  onError: (message: string) => void;
};

export function TurnstileChallenge({ siteKey, baseUrl = 'https://nebnotes.pages.dev', action, onToken, onError }: Props) {
  const [loading, setLoading] = useState(true);
  const html = useMemo(() => {
    const safeSiteKey = JSON.stringify(siteKey);
    const safeAction = JSON.stringify(action);
    return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1">
  <style>
    html, body { margin: 0; padding: 0; width: 100%; min-height: 70px; background: transparent; overflow: hidden; }
    body { display: flex; align-items: center; justify-content: center; font-family: system-ui, sans-serif; }
    #turnstile { min-height: 65px; }
  </style>
  <script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" async defer></script>
</head>
<body>
  <div id="turnstile"></div>
  <script>
    (function () {
      function notify(type, payload) {
        try {
          window.ReactNativeWebView.postMessage(JSON.stringify({ type: type, payload: payload || {} }));
        } catch (_) {}
      }
      var mounted = false;
      function mount() {
        if (mounted) return;
        if (!window.turnstile || !window.ReactNativeWebView) {
          window.setTimeout(mount, 100);
          return;
        }
        try {
          mounted = true;
          window.turnstile.render('#turnstile', {
            sitekey: ${safeSiteKey},
            action: ${safeAction},
            callback: function (token) { notify('success', { token: token }); },
            'expired-callback': function () { notify('expired'); },
            'error-callback': function (code) { notify('error', { code: String(code || 'unknown') }); }
          });
        } catch (error) {
          mounted = false;
          notify('error', { code: 'widget-render-failed' });
        }
      }
      window.addEventListener('load', mount);
      window.setTimeout(mount, 50);
    })();
  </script>
</body>
</html>`;
  }, [siteKey, action]);

  const handleMessage = (event: WebViewMessageEvent) => {
    try {
      const message = JSON.parse(event.nativeEvent.data) as {
        type?: string;
        payload?: { token?: string; code?: string };
      };
      if (message.type === 'success' && typeof message.payload?.token === 'string' &&
          message.payload.token.length > 0 && message.payload.token.length <= 2048) {
        onToken(message.payload.token);
        return;
      }
      if (message.type === 'expired') {
        onToken('');
        onError('The security check expired. Complete it again.');
        return;
      }
      if (message.type === 'error') {
        onToken('');
        onError('Cloudflare security verification could not be completed. Please retry.');
      }
    } catch {
      onToken('');
      onError('The security verification response was invalid. Please retry.');
    }
  };

  if (!siteKey) {
    return (
      <View style={styles.unavailable}>
        <Text style={styles.unavailableTitle}>Security verification is not configured</Text>
        <Text style={styles.unavailableText}>
          This app build needs the public Turnstile site key. Email registration, login and password reset stay disabled until it is configured.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Security verification</Text>
      {loading && <ActivityIndicator size="small" color={THEME.colors.accent} />}
      <WebView
        originWhitelist={['https://*', 'about:blank']}
        source={{ html, baseUrl }}
        javaScriptEnabled
        domStorageEnabled
        cacheEnabled={false}
        mixedContentMode="never"
        setSupportMultipleWindows={false}
        scrollEnabled={false}
        bounces={false}
        onLoadEnd={() => setLoading(false)}
        onMessage={handleMessage}
        onError={() => {
          setLoading(false);
          onToken('');
          onError('Cloudflare security verification could not load. Check your connection and retry.');
        }}
        onHttpError={(event) => {
          if (event.nativeEvent.statusCode >= 400) {
            onToken('');
            onError('Cloudflare security verification returned an HTTP error. Retry in a moment.');
          }
        }}
        onShouldStartLoadWithRequest={(request) =>
          request.url === 'about:blank' ||
          request.url.startsWith(baseUrl.replace(/\/+$/, '') + '/') ||
          request.url.startsWith('https://challenges.cloudflare.com/')
        }
        style={styles.webView}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { borderWidth: 1, borderColor: THEME.colors.border, borderRadius: THEME.borderRadius.md, padding: 8, minHeight: 92, backgroundColor: '#FFFFFF', gap: 4 },
  label: { color: THEME.colors.textSecondary, fontSize: 10, fontWeight: '700' },
  webView: { width: '100%', height: 68, backgroundColor: 'transparent' },
  unavailable: { borderWidth: 1, borderColor: '#F59E0B', borderRadius: THEME.borderRadius.md, padding: 10, backgroundColor: '#FFFBEB', gap: 4 },
  unavailableTitle: { color: '#92400E', fontSize: 11, fontWeight: '800' },
  unavailableText: { color: '#92400E', fontSize: 10, lineHeight: 15 },
});
