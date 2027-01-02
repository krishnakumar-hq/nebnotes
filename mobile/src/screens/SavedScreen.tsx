import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { THEME } from '../theme';
import { mobileStore, type MobileBookmark, type CompletedLearningItem } from '../store';

interface SavedScreenProps {
  onOpenResource: (resourceId: string, type: string) => void;
  onOpenDownloads: () => void;
}

export const SavedScreen: React.FC<SavedScreenProps> = ({ onOpenResource, onOpenDownloads }) => {
  const [bookmarks, setBookmarks] = useState<MobileBookmark[]>([]);
  const [completed, setCompleted] = useState<CompletedLearningItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    let unsubscribe: (() => void) | undefined;
    const refresh = async () => {
      try {
        const [nextBookmarks, nextCompleted] = await Promise.all([
          mobileStore.getBookmarks(),
          mobileStore.getCompletedItems(),
        ]);
        if (!active) return;
        setBookmarks(nextBookmarks);
        setCompleted(nextCompleted);
        setError(null);
      } catch (reason) {
        if (active) setError((reason as Error).message || 'Saved learning data could not be loaded.');
      } finally {
        if (active) setLoading(false);
      }
    };
    void refresh();
    void mobileStore.subscribe(() => { void refresh(); }).then((stop) => {
      if (active) unsubscribe = stop;
      else stop();
    }).catch((reason) => {
      if (active) setError((reason as Error).message || 'Local learning storage is unavailable.');
    });
    return () => {
      active = false;
      unsubscribe?.();
    };
  }, []);

  const handleRemove = async (item: MobileBookmark) => {
    try {
      await mobileStore.toggleBookmark({
        resourceId: item.resourceId,
        title: item.title,
        type: item.type,
        context: item.context,
      });
    } catch (reason) {
      setError((reason as Error).message || 'Could not remove the saved item.');
    }
  };

  const handleUncomplete = async (item: CompletedLearningItem) => {
    try {
      if (item.resourceType === 'chapter') {
        await mobileStore.toggleChapterCompleted(item.resourceId, item.context);
      } else {
        await mobileStore.toggleUnitCompleted(item.resourceId, item.context);
      }
    } catch (reason) {
      setError((reason as Error).message || 'Could not update learning progress.');
    }
  };

  const contextLabel = (context: CompletedLearningItem['context']) => {
    if (context.track === 'csit') {
      return `CSIT · Semester ${context.semester || '—'}`;
    }
    return context.grade ? `Class ${context.grade}${context.stream ? ` · ${context.stream}` : ''}` : 'School learning';
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>YOUR LEARNING</Text>
        <Text style={styles.title}>Saved items & progress</Text>
        <Text style={styles.subtitle}>Bookmarks and completion records are stored on this device. They are kept separate for guest sessions and each Firebase account.</Text>
        <TouchableOpacity accessibilityRole="button" accessibilityLabel="Open offline Downloads library" style={styles.downloadsButton} onPress={onOpenDownloads}>
          <Text style={styles.downloadsButtonText}>Open Downloads</Text>
        </TouchableOpacity>
      </View>

      {error && <View style={styles.errorCard}><Text style={styles.errorText}>{error}</Text></View>}

      <View style={styles.progressCard}>
        <Text style={styles.progressLabel}>COMPLETED CHAPTERS & UNITS</Text>
        <Text style={styles.progressValue}>{completed.length}</Text>
        <Text style={styles.progressNote}>School and CSIT learning contexts are tracked separately.</Text>
      </View>

      {loading ? (
        <ActivityIndicator color={THEME.colors.accent} style={styles.loading} />
      ) : (
        <>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Bookmarked items ({bookmarks.length})</Text>
            {bookmarks.length === 0 ? (
              <View style={styles.emptyCard}>
                <Text style={styles.emptyTitle}>No saved items yet</Text>
                <Text style={styles.emptyText}>Use “Save Note” while reading to add a bookmark here.</Text>
              </View>
            ) : (
              <View style={styles.list}>
                {bookmarks.map((item) => (
                  <View key={item.id} style={styles.itemCard}>
                    <View style={styles.itemMain}>
                      <Text style={styles.itemType}>{item.type.toUpperCase()}</Text>
                      <Text style={styles.itemTitle}>{item.title}</Text>
                      <Text style={styles.itemMeta}>Saved {new Date(item.savedAt).toLocaleDateString()}</Text>
                      {item.context.track === 'csit' && <Text style={styles.itemMeta}>CSIT · Semester {item.context.semester || '—'}</Text>}
                      {item.context.track === 'school' && item.context.grade && <Text style={styles.itemMeta}>Class {item.context.grade} · {item.context.stream || 'General'}</Text>}
                    </View>
                    <View style={styles.actions}>
                      <TouchableOpacity style={styles.openButton} onPress={() => onOpenResource(item.resourceId, item.type)}>
                        <Text style={styles.openText}>Open</Text>
                      </TouchableOpacity>
                      <TouchableOpacity style={styles.removeButton} onPress={() => { void handleRemove(item); }}>
                        <Text style={styles.removeText}>Remove</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                ))}
              </View>
            )}
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Completed learning ({completed.length})</Text>
            {completed.length === 0 ? (
              <View style={styles.emptyCard}>
                <Text style={styles.emptyTitle}>No completed chapters yet</Text>
                <Text style={styles.emptyText}>Mark a chapter as completed in the reader to track it here.</Text>
              </View>
            ) : (
              <View style={styles.list}>
                {completed.map((item) => (
                  <View key={item.id} style={styles.itemCard}>
                    <View style={styles.itemMain}>
                      <Text style={styles.itemType}>{item.resourceType.toUpperCase()}</Text>
                      <Text style={styles.itemTitle}>{item.title}</Text>
                      <Text style={styles.itemMeta}>{contextLabel(item.context)}</Text>
                      {item.completedAt && <Text style={styles.itemMeta}>Completed {new Date(item.completedAt).toLocaleDateString()}</Text>}
                    </View>
                    <View style={styles.actions}>
                      {item.resourceType === 'chapter' && (
                        <TouchableOpacity style={styles.openButton} onPress={() => onOpenResource(`note-${item.resourceId}`, 'notes')}>
                          <Text style={styles.openText}>Open</Text>
                        </TouchableOpacity>
                      )}
                      <TouchableOpacity style={styles.removeButton} onPress={() => { void handleUncomplete(item); }}>
                        <Text style={styles.removeText}>Mark undone</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                ))}
              </View>
            )}
          </View>
        </>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: THEME.colors.background },
  content: { padding: 16, paddingBottom: 40 },
  header: { marginBottom: 16 },
  downloadsButton: { alignSelf: 'flex-start', backgroundColor: THEME.colors.accent, paddingHorizontal: 14, paddingVertical: 9, borderRadius: 9, marginTop: 10 },
  downloadsButtonText: { color: '#FFFFFF', fontSize: 11, fontWeight: '700' },
  eyebrow: { color: THEME.colors.accent, fontSize: 10, fontWeight: '800', letterSpacing: 1, marginBottom: 5 },
  title: { fontSize: THEME.typography.sizes.xl, fontWeight: '800', color: THEME.colors.textPrimary },
  subtitle: { fontSize: THEME.typography.sizes.xs, color: THEME.colors.textSecondary, marginTop: 4, lineHeight: 17 },
  progressCard: { backgroundColor: '#0F172A', borderRadius: THEME.borderRadius.lg, padding: 17, marginBottom: 18 },
  progressLabel: { fontSize: 9, fontWeight: '800', color: '#CBD5E1', letterSpacing: 0.5 },
  progressValue: { fontSize: 32, fontWeight: '800', color: '#FFFFFF', marginTop: 3 },
  progressNote: { fontSize: 10, color: '#CBD5E1', marginTop: 5 },
  loading: { marginTop: 28 },
  section: { marginTop: 4, marginBottom: 16 },
  sectionTitle: { fontSize: THEME.typography.sizes.sm, fontWeight: '800', color: THEME.colors.textPrimary, marginBottom: 10 },
  list: { gap: 10 },
  itemCard: { backgroundColor: THEME.colors.card, borderRadius: THEME.borderRadius.md, padding: 14, borderWidth: 1, borderColor: THEME.colors.border, gap: 9 },
  itemMain: { flex: 1 },
  itemType: { fontSize: 9, fontWeight: '800', color: THEME.colors.accent, marginBottom: 3 },
  itemTitle: { fontSize: THEME.typography.sizes.sm, fontWeight: '700', color: THEME.colors.textPrimary, lineHeight: 19 },
  itemMeta: { fontSize: 9, color: THEME.colors.textMuted, marginTop: 4 },
  actions: { flexDirection: 'row', alignItems: 'center', gap: 8, justifyContent: 'flex-end' },
  openButton: { backgroundColor: THEME.colors.accentSoft, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 7 },
  openText: { fontSize: 11, fontWeight: '700', color: THEME.colors.accentDark },
  removeButton: { borderWidth: 1, borderColor: THEME.colors.border, paddingHorizontal: 10, paddingVertical: 7, borderRadius: 7 },
  removeText: { fontSize: 10, fontWeight: '600', color: THEME.colors.textSecondary },
  emptyCard: { backgroundColor: THEME.colors.card, borderRadius: THEME.borderRadius.md, padding: 22, alignItems: 'center', borderWidth: 1, borderColor: THEME.colors.border },
  emptyTitle: { fontSize: THEME.typography.sizes.sm, fontWeight: '800', color: THEME.colors.textPrimary, marginBottom: 4 },
  emptyText: { fontSize: THEME.typography.sizes.xs, color: THEME.colors.textMuted, textAlign: 'center', lineHeight: 17 },
  errorCard: { backgroundColor: THEME.colors.coralSoft, borderColor: THEME.colors.coral, borderWidth: 1, padding: 10, borderRadius: 10, marginBottom: 10 },
  errorText: { color: '#9F1239', fontSize: 11, lineHeight: 16 },
});
