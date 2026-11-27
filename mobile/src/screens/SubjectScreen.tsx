import React, { useMemo } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { THEME } from '../theme';
import { mobileStore } from '../store';
import { useStoreHydrated } from '../hooks/useStoreState';
import { PageHeader, EmptyState, SectionHeader } from '../components/StudioUI';
import { SubjectEmblem, resolveSubjectDomain } from '../components/StudioGraphics';
import type { Chapter } from '../../../shared';

interface SubjectScreenProps {
  subjectId: string;
  onBack: () => void;
  onOpenChapter: (subjectId: string, chapterId: string) => void;
  onOpenTutorForSubject: (subjectId: string) => void;
}

function cleanSubjectTitle(name: string, grade: string) {
  return name.replace(new RegExp(`\\s*\\(Grade\\s*${grade}\\)`, 'i'), '').trim();
}

export const SubjectScreen: React.FC<SubjectScreenProps> = ({
  subjectId,
  onBack,
  onOpenChapter,
  onOpenTutorForSubject,
}) => {
  useStoreHydrated();
  const subject = mobileStore.getSubjectById(subjectId);
  const chapters = useMemo(
    () => (subject ? mobileStore.getChapters(subject.id) : []),
    [subject]
  );

  const groupedChapters = useMemo(() => {
    const groups = new Map<string, { title: string; items: Chapter[] }>();
    for (const ch of chapters) {
      const groupTitle = ch.categoryTitle
        ? ch.categoryTitle
        : ch.unitTitle
          ? ch.unitNumber
            ? `Unit ${ch.unitNumber}: ${ch.unitTitle}`
            : ch.unitTitle
          : ch.section || 'Syllabus Chapters';
      if (!groups.has(groupTitle)) {
        groups.set(groupTitle, { title: groupTitle, items: [] });
      }
      groups.get(groupTitle)!.items.push(ch);
    }
    return Array.from(groups.values());
  }, [chapters]);

  if (!subject) {
    return (
      <View style={styles.container}>
        <PageHeader title="Subject Not Found" onBack={onBack} />
        <View style={{ padding: 20 }}>
          <EmptyState
            title="Subject not available"
            description="This subject identifier could not be matched in the curriculum catalog."
            actionLabel="Go Back"
            onAction={onBack}
          />
        </View>
      </View>
    );
  }

  const completion = mobileStore.getSubjectCompletionStats(subject.id);

  return (
    <View style={styles.container}>
      <PageHeader
        eyebrow={`Grade ${subject.grade}${subject.stream ? ` • ${subject.stream}` : ''}`}
        title={cleanSubjectTitle(subject.name, subject.grade)}
        onBack={onBack}
        rightSlot={
          <TouchableOpacity
            onPress={() => onOpenTutorForSubject(subject.id)}
            style={styles.tutorHeaderBtn}
            activeOpacity={0.75}
          >
            <Feather name="message-square" size={15} color={THEME.colors.primary} />
            <Text style={styles.tutorHeaderText}>Ask AI</Text>
          </TouchableOpacity>
        }
      />

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Subject Identity Header */}
        <View style={styles.identityBlock}>
          <View style={styles.identityTop}>
            <SubjectEmblem domain={resolveSubjectDomain(subject.id, subject.name)} size={48} />
            <View style={{ flex: 1 }}>
              <Text style={styles.subjectNepali}>{subject.nepaliName}</Text>
              <Text style={styles.subjectTitle}>
                {cleanSubjectTitle(subject.name, subject.grade)}
              </Text>
              <Text style={styles.subjectCodes}>
                Code: {subject.code}
                {subject.theoryMarks ? ` • Theory ${subject.theoryMarks}M` : ''}
                {subject.practicalMarks ? ` / Practical ${subject.practicalMarks}M` : ''}
              </Text>
            </View>
          </View>

          {subject.description ? (
            <Text style={styles.subjectDesc}>{subject.description}</Text>
          ) : null}

          <View style={styles.metaStrip}>
            <Text style={styles.metaStat}>
              {chapters.length} {chapters.length === 1 ? 'Chapter' : 'Chapters'}
            </Text>
            <Text style={styles.metaDivider}>•</Text>
            <Text style={styles.metaStat}>
              {completion.completed} of {completion.total} completed locally
            </Text>
          </View>
        </View>

        {/* Ordered Units & Chapters */}
        <View style={styles.chaptersWrap}>
          {chapters.length === 0 ? (
            <EmptyState
              title="No chapters listed yet"
              description="Chapters for this subject are being verified against CDC materials."
            />
          ) : (
            groupedChapters.map((group) => (
              <View key={group.title} style={styles.unitGroup}>
                <SectionHeader title={group.title} />
                <View style={styles.chapterList}>
                  {group.items.map((ch, idx) => {
                    const avail = mobileStore.getChapterAvailability(ch.id, subject.id);
                    const done = mobileStore.isChapterCompleted(ch.id);

                    const tags: string[] = [];
                    if (avail.notesCount > 0) tags.push('Notes');
                    if (avail.numericalsCount > 0) tags.push(`${avail.numericalsCount} Examples`);
                    if (avail.exercisesCount > 0) tags.push(`${avail.exercisesCount} Practice`);
                    if (avail.importantCount > 0) tags.push(`${avail.importantCount} Important`);

                    return (
                      <TouchableOpacity
                        key={ch.id}
                        onPress={() => onOpenChapter(subject.id, ch.id)}
                        style={[
                          styles.chapterRow,
                          idx === group.items.length - 1 && styles.chapterRowLast,
                        ]}
                        activeOpacity={0.75}
                      >
                        <View
                          style={[
                            styles.chapterNumBox,
                            done && styles.chapterNumBoxDone,
                          ]}
                        >
                          {done ? (
                            <Feather name="check" size={14} color={THEME.colors.textInverse} />
                          ) : (
                            <Text style={styles.chapterNumText}>{ch.number}</Text>
                          )}
                        </View>

                        <View style={{ flex: 1 }}>
                          <Text style={styles.chapterTitle}>{ch.title}</Text>
                          {ch.nepaliTitle &&
                          ch.nepaliTitle.trim().toLowerCase() !== ch.title.trim().toLowerCase() ? (
                            <Text style={styles.chapterNepali} numberOfLines={1}>
                              {ch.nepaliTitle}
                            </Text>
                          ) : null}
                          <Text style={styles.chapterAvail}>
                            {tags.length > 0 ? tags.join(' • ') : 'Syllabus outline'}
                          </Text>
                        </View>

                        <Feather name="chevron-right" size={18} color={THEME.colors.textMuted} />
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background,
  },
  content: {
    paddingBottom: 40,
  },
  tutorHeaderBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    height: 36,
    borderRadius: THEME.borderRadius.sm,
    backgroundColor: THEME.colors.primarySoft,
    borderWidth: 1,
    borderColor: THEME.colors.primaryBorder,
  },
  tutorHeaderText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: THEME.colors.primary,
  },

  identityBlock: {
    paddingHorizontal: THEME.spacing.screenMargin,
    paddingVertical: 18,
    backgroundColor: THEME.colors.canvas,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.borderLight,
  },
  identityTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  subjectNepali: {
    fontSize: 13,
    lineHeight: 20,
    fontWeight: '600',
    color: THEME.colors.saffronDeep,
  },
  subjectTitle: {
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
    marginTop: 2,
  },
  subjectCodes: {
    fontSize: 12,
    color: THEME.colors.textMuted,
    marginTop: 3,
  },
  subjectDesc: {
    fontSize: 13.5,
    lineHeight: 21,
    color: THEME.colors.textSecondary,
    marginTop: 12,
  },
  metaStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: THEME.colors.borderLight,
  },
  metaStat: {
    fontSize: 12.5,
    fontWeight: '600',
    color: THEME.colors.primaryDark,
  },
  metaDivider: {
    color: THEME.colors.textMuted,
  },

  chaptersWrap: {
    paddingHorizontal: THEME.spacing.screenMargin,
    paddingTop: 20,
  },
  unitGroup: {
    marginBottom: 22,
  },
  chapterList: {
    backgroundColor: THEME.colors.canvas,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: THEME.borderRadius.md,
    overflow: 'hidden',
  },
  chapterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.borderLight,
    minHeight: 64,
  },
  chapterRowLast: {
    borderBottomWidth: 0,
  },
  chapterNumBox: {
    width: 30,
    height: 30,
    borderRadius: THEME.borderRadius.xs,
    backgroundColor: THEME.colors.primarySoft,
    borderWidth: 1,
    borderColor: THEME.colors.primaryBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chapterNumBoxDone: {
    backgroundColor: THEME.colors.primary,
    borderColor: THEME.colors.primary,
  },
  chapterNumText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: THEME.colors.primaryDark,
  },
  chapterTitle: {
    fontSize: 15,
    lineHeight: 21,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
  },
  chapterNepali: {
    fontSize: 12.5,
    lineHeight: 19,
    color: THEME.colors.textSecondary,
    marginTop: 1,
  },
  chapterAvail: {
    fontSize: 11.5,
    color: THEME.colors.textMuted,
    marginTop: 3,
  },
});
