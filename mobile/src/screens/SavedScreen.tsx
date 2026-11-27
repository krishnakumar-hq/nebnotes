import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { THEME, ReadingTextSize } from '../theme';
import { mobileStore } from '../store';
import { useStoreHydrated } from '../hooks/useStoreState';
import { BrandHeader, SectionHeader, EmptyState } from '../components/StudioUI';

interface SavedScreenProps {
  onOpenSearch: () => void;
  onOpenChapter: (subjectId: string, chapterId: string) => void;
  onOpenExplore: () => void;
}

const SIZE_OPTIONS: Array<{ id: ReadingTextSize; label: string }> = [
  { id: 'small', label: 'Small' },
  { id: 'standard', label: 'Standard' },
  { id: 'large', label: 'Large' },
  { id: 'xlarge', label: 'XL' },
];

export const SavedScreen: React.FC<SavedScreenProps> = ({
  onOpenSearch,
  onOpenChapter,
  onOpenExplore,
}) => {
  useStoreHydrated();
  const bookmarks = mobileStore.getBookmarks();
  const history = mobileStore.getHistory();
  const completedCount = mobileStore.getCompletedCount();
  const textSize = mobileStore.getReadingTextSize();

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <BrandHeader
        subtitle="Saved Lessons, History & Reading Preferences"
        onPressSearch={onOpenSearch}
      />

      {/* Honest Local Study Summary (Only calculated from actual local actions) */}
      <View style={styles.section}>
        <View style={styles.summaryRow}>
          <View style={styles.statCell}>
            <Text style={styles.statValue}>{bookmarks.length}</Text>
            <Text style={styles.statLabel}>Saved Lessons</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statCell}>
            <Text style={styles.statValue}>{history.length}</Text>
            <Text style={styles.statLabel}>Opened Chapters</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statCell}>
            <Text style={styles.statValue}>{completedCount}</Text>
            <Text style={styles.statLabel}>Marked Done</Text>
          </View>
        </View>
      </View>

      {/* Persistent Reading Text Size Preference */}
      <View style={styles.section}>
        <SectionHeader eyebrow="PREFERENCES" title="Reading Text Size" />
        <View style={styles.sizeRow}>
          {SIZE_OPTIONS.map((opt) => {
            const active = textSize === opt.id;
            return (
              <TouchableOpacity
                key={opt.id}
                onPress={() => mobileStore.setReadingTextSize(opt.id)}
                style={[styles.sizeBtn, active && styles.sizeBtnActive]}
                activeOpacity={0.75}
              >
                <Text style={[styles.sizeBtnText, active && styles.sizeBtnTextActive]}>
                  {opt.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Saved Bookmarks */}
      <View style={styles.section}>
        <SectionHeader
          eyebrow="BOOKMARKS"
          title={`Saved for Offline Reading (${bookmarks.length})`}
        />

        {bookmarks.length === 0 ? (
          <EmptyState
            title="No saved lessons yet"
            description="Tap the bookmark icon while reading any chapter to keep it handy here—saved locally across app restarts."
            actionLabel="Explore Chapters"
            onAction={onOpenExplore}
          />
        ) : (
          <View style={styles.listCard}>
            {bookmarks.map((bm, idx) => (
              <View
                key={bm.id}
                style={[styles.row, idx === bookmarks.length - 1 && styles.rowLast]}
              >
                <TouchableOpacity
                  onPress={() => onOpenChapter(bm.subjectId, bm.chapterId)}
                  style={{ flex: 1 }}
                  activeOpacity={0.75}
                >
                  <Text style={styles.rowEyebrow}>{bm.subtitle}</Text>
                  <Text style={styles.rowTitle} numberOfLines={2}>
                    {bm.title}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() =>
                    mobileStore.toggleBookmark({
                      resourceId: bm.resourceId,
                      chapterId: bm.chapterId,
                      subjectId: bm.subjectId,
                      grade: bm.grade,
                      title: bm.title,
                      subtitle: bm.subtitle,
                    })
                  }
                  style={styles.removeBtn}
                  accessibilityLabel={`Remove bookmark ${bm.title}`}
                >
                  <Feather name="trash-2" size={15} color={THEME.colors.textMuted} />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}
      </View>

      {/* Recently Accessed Lessons */}
      {history.length > 0 ? (
        <View style={styles.section}>
          <SectionHeader eyebrow="LEARNING HISTORY" title="Recently Accessed" />
          <View style={styles.listCard}>
            {history.slice(0, 8).map((item, idx) => (
              <TouchableOpacity
                key={`${item.subjectId}:${item.chapterId}`}
                onPress={() => onOpenChapter(item.subjectId, item.chapterId)}
                style={[
                  styles.row,
                  idx === Math.min(history.length, 8) - 1 && styles.rowLast,
                ]}
                activeOpacity={0.75}
              >
                <Feather name="clock" size={15} color={THEME.colors.primary} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.rowEyebrow}>
                    Grade {item.grade} • {item.subjectName}
                  </Text>
                  <Text style={styles.rowTitle} numberOfLines={1}>
                    {item.chapterTitle}
                  </Text>
                </View>
                <Feather name="chevron-right" size={16} color={THEME.colors.textMuted} />
              </TouchableOpacity>
            ))}
          </View>
        </View>
      ) : null}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background,
  },
  content: {
    paddingBottom: 44,
  },
  section: {
    paddingHorizontal: THEME.spacing.screenMargin,
    paddingTop: 22,
  },
  summaryRow: {
    flexDirection: 'row',
    backgroundColor: THEME.colors.canvas,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: THEME.borderRadius.md,
    paddingVertical: 14,
  },
  statCell: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    backgroundColor: THEME.colors.borderLight,
  },
  statValue: {
    fontSize: 21,
    fontWeight: '700',
    color: THEME.colors.primary,
  },
  statLabel: {
    fontSize: 11.5,
    color: THEME.colors.textMuted,
    marginTop: 2,
  },

  sizeRow: {
    flexDirection: 'row',
    gap: 8,
  },
  sizeBtn: {
    flex: 1,
    height: 40,
    borderRadius: THEME.borderRadius.sm,
    backgroundColor: THEME.colors.canvas,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sizeBtnActive: {
    backgroundColor: THEME.colors.primary,
    borderColor: THEME.colors.primary,
  },
  sizeBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: THEME.colors.textPrimary,
  },
  sizeBtnTextActive: {
    color: THEME.colors.textInverse,
    fontWeight: '700',
  },

  listCard: {
    backgroundColor: THEME.colors.canvas,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: THEME.borderRadius.md,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.borderLight,
  },
  rowLast: {
    borderBottomWidth: 0,
  },
  rowEyebrow: {
    fontSize: 11.5,
    fontWeight: '600',
    color: THEME.colors.primary,
  },
  rowTitle: {
    fontSize: 14.5,
    lineHeight: 20,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
    marginTop: 2,
  },
  removeBtn: {
    width: 36,
    height: 36,
    borderRadius: THEME.borderRadius.xs,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
