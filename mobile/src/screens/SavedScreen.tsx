import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { THEME } from '../theme';
import { mobileStore, MobileBookmark } from '../store';

interface SavedScreenProps {
  onOpenResource: (resourceId: string, type: string) => void;
}

export const SavedScreen: React.FC<SavedScreenProps> = ({ onOpenResource }) => {
  const [bookmarks, setBookmarks] = useState<MobileBookmark[]>(mobileStore.getBookmarks());
  const completedCount = mobileStore.getCompletedCount();

  const handleRemove = (item: MobileBookmark) => {
    mobileStore.toggleBookmark({
      resourceId: item.resourceId,
      title: item.title,
      type: item.type,
    });
    setBookmarks([...mobileStore.getBookmarks()]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Offline Study Vault</Text>
        </View>
        <Text style={styles.title}>Saved Items & Progress</Text>
        <Text style={styles.subtitle}>
          Study your bookmarked formulas, solutions, and chapter notes without needing an internet connection.
        </Text>
      </View>

      {/* Progress Card */}
      <View style={styles.progressCard}>
        <View style={styles.progressRow}>
          <View>
            <Text style={styles.progressLabel}>COMPLETED CHAPTERS</Text>
            <Text style={styles.progressValue}>{completedCount} Syllabus Units</Text>
          </View>
          <View style={styles.progressBadge}>
            <Text style={styles.progressBadgeText}>Active Goal: 45 min/day</Text>
          </View>
        </View>
      </View>

      {/* Bookmarks List */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Bookmarked Items ({bookmarks.length})</Text>

        {bookmarks.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>No saved items yet</Text>
            <Text style={styles.emptyText}>
              Bookmark questions or chapter notes while studying to access them offline anytime.
            </Text>
          </View>
        ) : (
          <View style={styles.list}>
            {bookmarks.map((bm) => (
              <View key={bm.id} style={styles.bookmarkItem}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.bookmarkType}>{bm.type.toUpperCase()}</Text>
                  <Text style={styles.bookmarkTitle}>{bm.title}</Text>
                  <Text style={styles.bookmarkDate}>
                    Saved {new Date(bm.savedAt).toLocaleDateString()}
                  </Text>
                </View>

                <View style={styles.actionsRow}>
                  <TouchableOpacity
                    style={styles.openBtn}
                    onPress={() => onOpenResource(bm.resourceId, bm.type)}
                  >
                    <Text style={styles.openBtnText}>Open ›</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.removeBtn}
                    onPress={() => handleRemove(bm)}
                  >
                    <Text style={styles.removeBtnText}>✕</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background,
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 16,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: THEME.colors.tealSoft,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: THEME.borderRadius.full,
    marginBottom: 6,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: THEME.colors.teal,
    textTransform: 'uppercase',
  },
  title: {
    fontSize: THEME.typography.sizes.xl,
    fontWeight: '800',
    color: THEME.colors.textPrimary,
  },
  subtitle: {
    fontSize: THEME.typography.sizes.xs,
    color: THEME.colors.textSecondary,
    marginTop: 2,
    lineHeight: 16,
  },
  progressCard: {
    backgroundColor: '#0F172A',
    borderRadius: THEME.borderRadius.lg,
    padding: 16,
    marginBottom: 20,
  },
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressLabel: {
    fontSize: 9,
    fontWeight: '700',
    color: '#94A3B8',
  },
  progressValue: {
    fontSize: THEME.typography.sizes.base,
    fontWeight: '800',
    color: '#FFF',
    marginTop: 2,
  },
  progressBadge: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: THEME.borderRadius.sm,
  },
  progressBadgeText: {
    fontSize: 10,
    color: '#FFF',
    fontWeight: '600',
  },
  section: {
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: THEME.typography.sizes.sm,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
    marginBottom: 10,
  },
  list: {
    gap: 10,
  },
  bookmarkItem: {
    backgroundColor: THEME.colors.card,
    borderRadius: THEME.borderRadius.md,
    padding: 14,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
  },
  bookmarkType: {
    fontSize: 9,
    fontWeight: '800',
    color: THEME.colors.teal,
    marginBottom: 2,
  },
  bookmarkTitle: {
    fontSize: THEME.typography.sizes.xs,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
    lineHeight: 16,
  },
  bookmarkDate: {
    fontSize: 9,
    color: THEME.colors.textMuted,
    marginTop: 4,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginLeft: 8,
  },
  openBtn: {
    backgroundColor: THEME.colors.tealSoft,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },
  openBtnText: {
    fontSize: 11,
    fontWeight: '700',
    color: THEME.colors.tealDark,
  },
  removeBtn: {
    padding: 6,
  },
  removeBtnText: {
    fontSize: 12,
    color: THEME.colors.textMuted,
  },
  emptyCard: {
    backgroundColor: THEME.colors.card,
    borderRadius: THEME.borderRadius.md,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  emptyTitle: {
    fontSize: THEME.typography.sizes.sm,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
    marginBottom: 4,
  },
  emptyText: {
    fontSize: THEME.typography.sizes.xs,
    color: THEME.colors.textMuted,
    textAlign: 'center',
    lineHeight: 16,
  },
});
