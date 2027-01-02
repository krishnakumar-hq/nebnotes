import React, { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { DimensionValue } from 'react-native';
import { useRouter } from 'expo-router';
import { Platform } from 'react-native';
import { THEME } from '../theme';
import { offlineDownloadManager } from '../lib/offlineDownloadManager';
import { formatBytes, hasDownloadedVersion, hasUpdateAvailable } from '../lib/offlineLibraryTypes';
import type { OfflineDownloadRecord, OfflineResource } from '../lib/offlineLibraryTypes';

interface DownloadResourceCardProps {
  resource?: OfflineResource;
  savedRecord?: OfflineDownloadRecord;
  compact?: boolean;
  manageState?: boolean;
}

export const DownloadResourceCard: React.FC<DownloadResourceCardProps> = ({
  resource,
  savedRecord,
  compact = false,
  manageState = true,
}) => {
  const router = useRouter();
  const resourceId = resource?.resourceId || savedRecord?.resourceId || '';
  const [record, setRecord] = useState<OfflineDownloadRecord | null>(savedRecord ?? null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!manageState) return;

    let active = true;
    let unsubscribe: (() => void) | undefined;
    const refresh = async () => {
      try {
        const current = await offlineDownloadManager.getById(resourceId);
        if (active) setRecord(current);
      } catch (reason) {
        if (active) setError((reason as Error).message || 'Download status could not be loaded.');
      }
    };
    void refresh();
    void offlineDownloadManager.subscribe(() => { void refresh(); }).then((stop) => {
      if (active) unsubscribe = stop;
      else stop();
    }).catch((reason) => {
      if (active) setError((reason as Error).message || 'Offline library is unavailable.');
    });
    return () => {
      active = false;
      unsubscribe?.();
    };
  }, [resourceId, manageState]);

  useEffect(() => {
    if (!manageState) setRecord(savedRecord ?? null);
  }, [manageState, savedRecord]);

  const downloaded = hasDownloadedVersion(record);
  const updateAvailable = hasUpdateAvailable(record);
  const inProgress = record?.status === 'queued' || record?.status === 'downloading';

  const handleDownload = () => {
    if (!resource || busy) return;
    setBusy(true);
    setError(null);
    const task = record?.status === 'failed' || record?.status === 'cancelled'
      ? offlineDownloadManager.retry(resource)
      : offlineDownloadManager.download(resource);
    setBusy(false);
    void task.catch((reason) => {
      setError((reason as Error).message || 'The resource could not be downloaded.');
    });
  };

  const handleCancel = async () => {
    setBusy(true);
    setError(null);
    try {
      await offlineDownloadManager.cancel(resourceId);
    } catch (reason) {
      setError((reason as Error).message || 'The download could not be cancelled.');
    } finally {
      setBusy(false);
    }
  };

  const handleOpen = async () => {
    setBusy(true);
    setError(null);
    try {
      const opened = await offlineDownloadManager.open(resourceId);
      if (opened.format === 'markdown' || Platform.OS !== 'android') {
        router.push({ pathname: '/offline-reader', params: { resourceId } });
      }
    } catch (reason) {
      setError((reason as Error).message || 'This saved resource could not be opened.');
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Remove download?',
      'This removes the local file only. Bookmarks and learning progress will remain unchanged.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => {
            void offlineDownloadManager.remove(resourceId).then(() => setRecord(null)).catch((reason) => {
              setError((reason as Error).message || 'The local download could not be removed.');
            });
          },
        },
      ],
    );
  };

  const bytes = record?.totalBytes && record.totalBytes > 0
    ? Math.min(100, Math.round((record.downloadedBytes / record.totalBytes) * 100))
    : null;
  const progressWidth = ((bytes == null ? 8 : bytes) + '%') as DimensionValue;

  return (
    <View style={[styles.card, compact && styles.compactCard]}>
      <View style={styles.headingRow}>
        <View style={styles.titleWrap}>
          <Text style={styles.title}>{resource?.title || record?.title || 'Saved learning resource'}</Text>
          <Text style={styles.meta}>
            {(resource?.track || record?.track || '').toUpperCase()}
            {' · '}
            {resource?.subjectName || record?.subjectName || 'Learning material'}
            {(resource?.grade || record?.grade) ? ' · Grade ' + (resource?.grade || record?.grade) : ''}
            {(resource?.semester || record?.semester) ? ' · Semester ' + (resource?.semester || record?.semester) : ''}
            {' · '}{(resource?.format || record?.format || 'file').toUpperCase()}
          </Text>
        </View>
        {downloaded ? (
          <View style={styles.savedBadge}><Text style={styles.savedBadgeText}>On device</Text></View>
        ) : null}
      </View>

      {downloaded && record ? <Text style={styles.meta}>{formatBytes(record.fileSize)} stored on this device</Text> : null}

      {inProgress && (
        <View style={styles.progressWrap}>
          <View accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: 100, now: bytes ?? undefined }} style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: progressWidth }]} />
          </View>
          <Text style={styles.meta}>
            {bytes == null ? 'Downloading · ' + formatBytes(record?.downloadedBytes || 0) : 'Downloading · ' + bytes + '%'}
          </Text>
        </View>
      )}

      {updateAvailable && !inProgress && (
        <Text style={styles.updateText}>A newer catalogue version is available. Your previous saved copy remains available until the update succeeds.</Text>
      )}
      {record?.lastError ? <Text style={styles.errorText}>{record.lastError}</Text> : null}
      {error ? <Text accessibilityRole="alert" style={styles.errorText}>{error}</Text> : null}

      <View style={styles.actions}>
        {inProgress ? (
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel={'Cancel download of ' + (resource?.title || record?.title)}
            style={styles.secondaryButton}
            onPress={() => { void handleCancel(); }}
            disabled={false}
          >
            <Text style={styles.secondaryText}>Cancel</Text>
          </TouchableOpacity>
        ) : resource && (!downloaded || updateAvailable || record?.status === 'failed' || record?.status === 'cancelled') ? (
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel={(downloaded ? 'Update' : record?.status === 'failed' ? 'Retry' : 'Download') + ' ' + resource.title}
            style={styles.primaryButton}
            onPress={() => { void handleDownload(); }}
            disabled={busy}
          >
            <Text style={styles.primaryText}>
              {busy ? 'Please wait' : record?.status === 'failed' || record?.status === 'cancelled' ? 'Retry' : updateAvailable ? 'Download update' : 'Download'}
            </Text>
          </TouchableOpacity>
        ) : null}
        {downloaded ? (
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel={'Open offline ' + (record?.title || resource?.title)}
            style={styles.secondaryButton}
            onPress={() => { void handleOpen(); }}
            disabled={busy}
          >
            <Text style={styles.secondaryText}>{busy ? 'Opening' : 'Open'}</Text>
          </TouchableOpacity>
        ) : null}
        {record && (
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel={'Remove local download ' + record.title}
            style={styles.deleteButton}
            onPress={handleDelete}
            disabled={busy || inProgress}
          >
            <Text style={styles.deleteText}>Remove</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: THEME.colors.card,
    borderRadius: THEME.borderRadius.md,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    padding: 14,
    marginBottom: 10,
    gap: 9,
  },
  compactCard: { marginBottom: 8, padding: 12 },
  headingRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  titleWrap: { flex: 1 },
  title: { color: THEME.colors.textPrimary, fontSize: THEME.typography.sizes.sm, fontWeight: '700', lineHeight: 19 },
  meta: { color: THEME.colors.textMuted, fontSize: 10, lineHeight: 15, marginTop: 3 },
  savedBadge: { backgroundColor: THEME.colors.emeraldSoft, borderRadius: 20, paddingHorizontal: 8, paddingVertical: 4 },
  savedBadgeText: { color: THEME.colors.emerald, fontSize: 9, fontWeight: '800' },
  progressWrap: { gap: 4 },
  progressTrack: { height: 6, backgroundColor: THEME.colors.borderLight, borderRadius: 6, overflow: 'hidden' },
  progressFill: { height: 6, backgroundColor: THEME.colors.accent, borderRadius: 6 },
  updateText: { color: '#92400E', fontSize: 10, lineHeight: 15 },
  errorText: { color: '#9F1239', fontSize: 10, lineHeight: 15 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'flex-end', gap: 7 },
  primaryButton: { backgroundColor: THEME.colors.accent, paddingVertical: 8, paddingHorizontal: 13, borderRadius: 8 },
  primaryText: { color: '#FFFFFF', fontSize: 11, fontWeight: '700' },
  secondaryButton: { backgroundColor: THEME.colors.accentSoft, paddingVertical: 8, paddingHorizontal: 13, borderRadius: 8 },
  secondaryText: { color: THEME.colors.accentDark, fontSize: 11, fontWeight: '700' },
  deleteButton: { borderWidth: 1, borderColor: THEME.colors.border, paddingVertical: 7, paddingHorizontal: 11, borderRadius: 8 },
  deleteText: { color: THEME.colors.textSecondary, fontSize: 10, fontWeight: '600' },
});
