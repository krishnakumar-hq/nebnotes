import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { WebView } from 'react-native-webview';
import { MathRendererMobile } from '../components/MathRendererMobile';
import { offlineDownloadManager } from '../lib/offlineDownloadManager';
import { THEME } from '../theme';

export const OfflineReaderScreen: React.FC = () => {
  const router = useRouter();
  const params = useLocalSearchParams<{ resourceId?: string }>();
  const resourceId = typeof params.resourceId === 'string' ? params.resourceId : '';
  const [title, setTitle] = useState('Offline resource');
  const [format, setFormat] = useState<'pdf' | 'markdown' | null>(null);
  const [fileUri, setFileUri] = useState<string | null>(null);
  const [content, setContent] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const record = await offlineDownloadManager.getById(resourceId);
        if (!record) throw new Error('This resource is not in the offline library.');
        const opened = await offlineDownloadManager.open(resourceId);
        if (!active) return;
        setTitle(record.title);
        setFormat(opened.format);
        setFileUri(opened.fileUri);
        if (opened.format === 'markdown') {
          const text = await offlineDownloadManager.readMarkdown(resourceId);
          if (active) setContent(text);
        } else if (Platform.OS === 'android') {
          router.back();
        }
      } catch (reason) {
        if (active) setError((reason as Error).message || 'The offline document could not be opened.');
      }
    };
    void load();
    return () => { active = false; };
  }, [resourceId, router]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity accessibilityRole="button" accessibilityLabel="Go back" onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>‹ Back</Text>
        </TouchableOpacity>
        <Text numberOfLines={2} style={styles.title}>{title}</Text>
      </View>
      {error ? <View style={styles.errorBox}><Text accessibilityRole="alert" style={styles.errorText}>{error}</Text></View> : null}
      {!error && !format ? <ActivityIndicator color={THEME.colors.accent} style={{ marginTop: 30 }} /> : null}
      {format === 'markdown' ? (
        <View style={styles.markdown}>
          <MathRendererMobile content={content} />
        </View>
      ) : null}
      {format === 'pdf' && fileUri && Platform.OS === 'ios' ? (
        <WebView
          source={{ uri: fileUri }}
          originWhitelist={['*']}
          allowingReadAccessToURL={fileUri.slice(0, fileUri.lastIndexOf('/') + 1)}
          allowFileAccess
          style={styles.pdf}
          startInLoadingState
          renderLoading={() => <ActivityIndicator color={THEME.colors.accent} style={{ flex: 1 }} />}
        />
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: THEME.colors.background },
  header: { paddingHorizontal: 14, paddingTop: 10, paddingBottom: 12, backgroundColor: THEME.colors.card, borderBottomWidth: 1, borderBottomColor: THEME.colors.border },
  backButton: { alignSelf: 'flex-start', paddingVertical: 5, paddingHorizontal: 2 },
  backText: { color: THEME.colors.accent, fontSize: 13, fontWeight: '700' },
  title: { color: THEME.colors.textPrimary, fontSize: THEME.typography.sizes.base, fontWeight: '800', marginTop: 4 },
  markdown: { flex: 1, backgroundColor: THEME.colors.card, padding: 16 },
  pdf: { flex: 1, backgroundColor: THEME.colors.background },
  errorBox: { backgroundColor: THEME.colors.coralSoft, borderWidth: 1, borderColor: THEME.colors.coral, margin: 14, borderRadius: 10, padding: 12 },
  errorText: { color: '#9F1239', fontSize: 12, lineHeight: 18 },
});
