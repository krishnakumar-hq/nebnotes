import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { THEME } from '../theme';
import { buildOfflineCatalogue } from '../lib/offlineLibraryCatalog';
import { offlineDownloadManager } from '../lib/offlineDownloadManager';
import { formatBytes, hasDownloadedVersion } from '../lib/offlineLibraryTypes';
import type { OfflineDownloadRecord, OfflineTrack } from '../lib/offlineLibraryTypes';
import { DownloadResourceCard } from '../components/DownloadResourceCard';

export const DownloadsScreen: React.FC = () => {
  const [track, setTrack] = useState<OfflineTrack>('school');
  const [query, setQuery] = useState('');
  const [records, setRecords] = useState<OfflineDownloadRecord[]>([]);
  const [storageBytes, setStorageBytes] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const catalogue = useMemo(() => buildOfflineCatalogue(), []);

  useEffect(() => {
    let active = true;
    let unsubscribe: (() => void) | undefined;
    const refresh = async () => {
      try {
        const [nextRecords, nextBytes] = await Promise.all([
          offlineDownloadManager.getAll(),
          offlineDownloadManager.getStorageUsedBytes(),
        ]);
        if (!active) return;
        setRecords(nextRecords);
        setStorageBytes(nextBytes);
        setError(null);
      } catch (reason) {
        if (active) setError((reason as Error).message || 'Offline library could not be opened.');
      } finally {
        if (active) setLoading(false);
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
  }, []);

  const normalizedQuery = query.trim().toLowerCase();
  const trackCatalogue = catalogue.filter((item) =>
    item.track === track &&
    (!normalizedQuery || (item.title + ' ' + item.subjectName + ' ' + item.courseName + ' ' + item.grade + ' ' + item.unitNumber).toLowerCase().includes(normalizedQuery)),
  );
  const trackRecords = records.filter((record) =>
    record.track === track &&
    (!normalizedQuery || (record.title + ' ' + record.subjectName + ' ' + record.courseName + ' ' + record.grade + ' ' + record.unitNumber).toLowerCase().includes(normalizedQuery)),
  );
  const visibleRecords = trackRecords.filter((record) => record.status !== 'available' || hasDownloadedVersion(record));
  const recordIds = new Set(visibleRecords.map((record) => record.resourceId));
  const notYetListed = trackCatalogue.filter((resource) => !recordIds.has(resource.resourceId));
  const savedCount = records.filter((record) => hasDownloadedVersion(record)).length;
  const downloading = trackRecords.filter((record) => record.status === 'queued' || record.status === 'downloading');
  const completed = visibleRecords.filter((record) => hasDownloadedVersion(record) && record.status !== 'downloading' && record.status !== 'failed' && record.status !== 'cancelled');
  const failed = visibleRecords.filter((record) => record.status === 'failed' || record.status === 'cancelled');

  const confirmClear = () => {
    Alert.alert(
      'Remove all downloads?',
      'All downloaded files and their download records will be removed from this device. Bookmarks, learning progress and account profiles will not be changed.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove all',
          style: 'destructive',
          onPress: () => {
            void offlineDownloadManager.removeAll().catch((reason) => {
              setError((reason as Error).message || 'Downloads could not be cleared.');
            });
          },
        },
      ],
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <View style={styles.header}>
        <Text style={styles.eyebrow}>OFFLINE LEARNING</Text>
        <Text style={styles.title}>Downloads</Text>
        <Text style={styles.subtitle}>Save supported learning materials on this device and open them without an internet connection.</Text>
      </View>

      <View style={styles.summaryCard}>
        <View style={styles.summaryCell}>
          <Text style={styles.summaryLabel}>SAVED FILES</Text>
          <Text style={styles.summaryValue}>{savedCount}</Text>
        </View>
        <View style={styles.summaryDivider} />
        <View style={styles.summaryCell}>
          <Text style={styles.summaryLabel}>STORAGE USED</Text>
          <Text style={styles.summaryValue}>{formatBytes(storageBytes)}</Text>
        </View>
      </View>

      <View style={styles.trackPicker}>
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityState={{ selected: track === 'school' }}
          style={[styles.trackButton, track === 'school' && styles.trackButtonActive]}
          onPress={() => setTrack('school')}
        >
          <Text style={[styles.trackButtonText, track === 'school' && styles.trackButtonTextActive]}>School · Grades 6–12</Text>
        </TouchableOpacity>
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityState={{ selected: track === 'csit' }}
          style={[styles.trackButton, track === 'csit' && styles.trackButtonActive]}
          onPress={() => setTrack('csit')}
        >
          <Text style={[styles.trackButtonText, track === 'csit' && styles.trackButtonTextActive]}>B.Sc. CSIT</Text>
        </TouchableOpacity>
      </View>

      <TextInput
        accessibilityLabel="Search downloadable learning resources"
        value={query}
        onChangeText={setQuery}
        placeholder={track === 'school' ? 'Search grade, subject or document' : 'Search semester, course or unit'}
        placeholderTextColor={THEME.colors.textMuted}
        style={styles.search}
        returnKeyType="search"
      />

      {error ? <View style={styles.errorBox}><Text accessibilityRole="alert" style={styles.errorText}>{error}</Text></View> : null}
      {loading ? <ActivityIndicator color={THEME.colors.accent} style={{ marginTop: 30 }} /> : (
        <>
          {visibleRecords.length > 0 && (
            <View style={styles.section}>
              <View style={styles.sectionHeading}>
                <Text style={styles.sectionTitle}>On this device ({visibleRecords.length})</Text>
                {records.length > 0 && (
                  <TouchableOpacity accessibilityRole="button" onPress={confirmClear}>
                    <Text style={styles.clearText}>Clear all</Text>
                  </TouchableOpacity>
                )}
              </View>
              {downloading.length > 0 && <Text style={styles.groupTitle}>Downloading</Text>}
              {downloading.map((record) => (
                <DownloadResourceCard key={record.resourceId} resource={catalogue.find((item) => item.resourceId === record.resourceId)} savedRecord={record} manageState={false} />
              ))}
              {completed.length > 0 && <Text style={styles.groupTitle}>Completed downloads</Text>}
              {completed.map((record) => (
                <DownloadResourceCard key={record.resourceId} resource={catalogue.find((item) => item.resourceId === record.resourceId)} savedRecord={record} />
              ))}
              {failed.length > 0 && <Text style={styles.groupTitle}>Failed downloads</Text>}
              {failed.map((record) => (
                <DownloadResourceCard key={record.resourceId} resource={catalogue.find((item) => item.resourceId === record.resourceId)} savedRecord={record} />
              ))}
            </View>
          )}

          {notYetListed.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>{track === 'school' ? 'Available school materials' : 'Available CSIT Unit 1 resources'}</Text>
              {track === 'school' ? (
                Object.entries(notYetListed.reduce((groups, item) => {
                  const key = (item.grade || 'Other') + '|' + item.subjectName;
                  (groups[key] ||= []).push(item);
                  return groups;
                }, {} as Record<string, typeof notYetListed>)).sort(([a], [b]) => {
                  const gradeA = Number(a.split('|')[0]);
                  const gradeB = Number(b.split('|')[0]);
                  return gradeA - gradeB || a.localeCompare(b);
                }).map(([group, items]) => (
                  <View key={group}>
                    <Text style={styles.groupTitle}>Grade {group.split('|')[0]} · {items[0]?.subjectName}</Text>
                    {items.map((resource) => <DownloadResourceCard key={resource.resourceId} resource={resource} manageState={false} />)}
                  </View>
                ))
              ) : (
                Object.entries(notYetListed.reduce((groups, item) => {
                  const key = String(item.semester || 0);
                  (groups[key] ||= []).push(item);
                  return groups;
                }, {} as Record<string, typeof notYetListed>)).sort(([a], [b]) => Number(a) - Number(b)).map(([semester, items]) => (
                  <View key={semester}>
                    <Text style={styles.groupTitle}>Semester {semester}</Text>
                    {items.map((resource) => <DownloadResourceCard key={resource.resourceId} resource={resource} />)}
                  </View>
                ))
              )}
            </View>
          )}

          {trackRecords.length === 0 && notYetListed.length === 0 && (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyTitle}>{normalizedQuery ? 'No matching resources' : 'No downloadable resources yet'}</Text>
              <Text style={styles.emptyText}>{normalizedQuery ? 'Try a different grade, subject, course or unit.' : 'Supported materials will appear here when they are available in the curriculum catalogue.'}</Text>
            </View>
          )}
          {track === 'csit' && (
            <Text style={styles.note}>CSIT downloads are limited to published, public Unit 1 content. Units 2–11 remain behind the verified-student online access policy and are not cached by this release.</Text>
          )}
        </>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: THEME.colors.background },
  content: { padding: 16, paddingBottom: 44 },
  header: { marginBottom: 16 },
  eyebrow: { fontSize: 10, fontWeight: '800', letterSpacing: 1, color: THEME.colors.accent, marginBottom: 4 },
  title: { fontSize: THEME.typography.sizes.xxl, fontWeight: '800', color: THEME.colors.textPrimary },
  subtitle: { fontSize: THEME.typography.sizes.xs, lineHeight: 17, color: THEME.colors.textSecondary, marginTop: 5 },
  summaryCard: { backgroundColor: THEME.colors.card, borderRadius: THEME.borderRadius.md, borderWidth: 1, borderColor: THEME.colors.border, padding: 15, flexDirection: 'row', marginBottom: 14 },
  summaryCell: { flex: 1 },
  summaryLabel: { color: THEME.colors.textMuted, fontSize: 9, fontWeight: '800', letterSpacing: 0.5 },
  summaryValue: { color: THEME.colors.textPrimary, fontSize: 24, fontWeight: '800', marginTop: 4 },
  summaryDivider: { width: 1, backgroundColor: THEME.colors.border, marginHorizontal: 14 },
  trackPicker: { flexDirection: 'row', backgroundColor: THEME.colors.borderLight, padding: 4, borderRadius: 11, marginBottom: 12 },
  trackButton: { flex: 1, borderRadius: 8, paddingVertical: 9, alignItems: 'center' },
  trackButtonActive: { backgroundColor: THEME.colors.card, ...THEME.shadows.card },
  trackButtonText: { color: THEME.colors.textSecondary, fontSize: 11, fontWeight: '600' },
  trackButtonTextActive: { color: THEME.colors.accentDark, fontWeight: '800' },
  search: { backgroundColor: THEME.colors.card, borderRadius: 10, paddingHorizontal: 13, paddingVertical: 11, borderColor: THEME.colors.border, borderWidth: 1, color: THEME.colors.textPrimary, fontSize: 13, marginBottom: 18 },
  section: { marginBottom: 20 },
  sectionHeading: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 9 },
  sectionTitle: { fontSize: THEME.typography.sizes.sm, color: THEME.colors.textPrimary, fontWeight: '800', marginBottom: 9 },
  clearText: { fontSize: 10, color: THEME.colors.coral, fontWeight: '700', marginBottom: 9 },
  groupTitle: { color: THEME.colors.textSecondary, fontSize: 12, fontWeight: '800', marginTop: 6, marginBottom: 8 },
  errorBox: { backgroundColor: THEME.colors.coralSoft, borderWidth: 1, borderColor: THEME.colors.coral, borderRadius: 10, padding: 10, marginBottom: 10 },
  errorText: { color: '#9F1239', fontSize: 11, lineHeight: 16 },
  emptyCard: { backgroundColor: THEME.colors.card, borderWidth: 1, borderColor: THEME.colors.border, borderRadius: THEME.borderRadius.md, padding: 24, alignItems: 'center' },
  emptyTitle: { color: THEME.colors.textPrimary, fontWeight: '800', fontSize: THEME.typography.sizes.sm },
  emptyText: { color: THEME.colors.textMuted, textAlign: 'center', marginTop: 5, fontSize: THEME.typography.sizes.xs, lineHeight: 17 },
  note: { color: THEME.colors.textMuted, fontSize: 10, lineHeight: 16, marginBottom: 16 },
});
