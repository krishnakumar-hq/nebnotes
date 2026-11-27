import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { THEME } from '../theme';
import { mobileStore } from '../store';
import { useStoreHydrated } from '../hooks/useStoreState';
import {
  HeroStudioIllustration,
  SubjectEmblem,
  resolveSubjectDomain,
} from '../components/StudioGraphics';
import {
  BrandHeader,
  SectionHeader,
  PrimaryButton,
  SecondaryButton,
} from '../components/StudioUI';
import type { GradeId, StreamId } from '../../../shared';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface HomeScreenProps {
  onOpenSearch: () => void;
  onOpenExplore: (gradeId?: string, streamId?: string) => void;
  onOpenGrade: (gradeId: string, streamId?: string) => void;
  onOpenSubject: (subjectId: string) => void;
  onOpenChapter: (subjectId: string, chapterId: string) => void;
  onOpenTutor: (preset?: { mode?: string; prompt?: string }) => void;
}

const GRADE_ITEMS: Array<{
  id: GradeId;
  shortLabel: string;
  boardTag: string;
  nepaliLabel: string;
}> = [
  { id: '12', shortLabel: 'Grade 12', boardTag: 'NEB Board', nepaliLabel: 'कक्षा १२' },
  { id: '11', shortLabel: 'Grade 11', boardTag: 'NEB Foundation', nepaliLabel: 'कक्षा ११' },
  { id: '10', shortLabel: 'Grade 10', boardTag: 'SEE Board', nepaliLabel: 'कक्षा १०' },
  { id: '9', shortLabel: 'Grade 9', boardTag: 'Secondary', nepaliLabel: 'कक्षा ९' },
  { id: '8', shortLabel: 'Grade 8', boardTag: 'BLE Board', nepaliLabel: 'कक्षा ८' },
  { id: '7', shortLabel: 'Grade 7', boardTag: 'Basic Level', nepaliLabel: 'कक्षा ७' },
  { id: '6', shortLabel: 'Grade 6', boardTag: 'Basic Level', nepaliLabel: 'कक्षा ६' },
];

const HIGHER_SEC_STREAMS: Array<{ id: StreamId; label: string; summary: string }> = [
  { id: 'science', label: 'Science', summary: 'Physics, Chemistry, Biology, Math, CS' },
  { id: 'management', label: 'Management', summary: 'Accounting, Economics, Business Math' },
  { id: 'humanities', label: 'Humanities', summary: 'Sociology, Mass Comm, Political Science' },
  { id: 'education', label: 'Education', summary: 'Pedagogy, Psychology, Child Development' },
  { id: 'law', label: 'Law', summary: 'Jurisprudence, Constitutional & Legal System' },
];

export const HomeScreen: React.FC<HomeScreenProps> = ({
  onOpenSearch,
  onOpenExplore,
  onOpenGrade,
  onOpenSubject,
  onOpenChapter,
  onOpenTutor,
}) => {
  useStoreHydrated();
  const [selectedGrade, setSelectedGrade] = useState<GradeId>('12');
  const [selectedStream, setSelectedStream] = useState<StreamId>('science');

  const isHigherSec = selectedGrade === '11' || selectedGrade === '12';
  const subjectsForSelection = mobileStore
    .getSubjects(selectedGrade, isHigherSec ? selectedStream : undefined)
    .slice(0, 6);

  const recentChapter = mobileStore.getMostRecentChapter();
  const recentHistory = mobileStore.getHistory().slice(0, 4);

  const heroIllustrationWidth = Math.min(SCREEN_WIDTH - 48, 340);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* A. Brand Header */}
      <BrandHeader
        subtitle="Modern Learning Studio • Grades 6–12"
        onPressSearch={onOpenSearch}
        rightActionLabel="Explore"
        onPressRightAction={() => onOpenExplore()}
      />

      {/* Search Trigger Row */}
      <View style={styles.searchStrip}>
        <TouchableOpacity
          onPress={onOpenSearch}
          style={styles.searchBarButton}
          activeOpacity={0.8}
          accessibilityRole="button"
          accessibilityLabel="Search curriculum notes, chapters, and questions"
        >
          <Feather name="search" size={16} color={THEME.colors.textMuted} />
          <Text style={styles.searchBarPlaceholder}>
            Search grades, subjects, chapters, or notes…
          </Text>
        </TouchableOpacity>
      </View>

      {/* B. Hero Section */}
      <View style={styles.heroSection}>
        <Text style={styles.heroEyebrow}>CDC & NEB NEPAL ALIGNED</Text>
        <Text style={styles.heroHeadline}>
          Clear notes and solved practice for daily study.
        </Text>
        <Text style={styles.heroBody}>
          Structured chapter notes, worked numericals, textbook solutions, and contextual AI help for Grades 6 through 12—available offline anytime.
        </Text>

        <View style={styles.heroIllustrationWrap}>
          <HeroStudioIllustration
            width={heroIllustrationWidth}
            height={Math.round(heroIllustrationWidth * 0.46)}
          />
        </View>

        <View style={styles.heroActions}>
          <PrimaryButton
            label="Explore Learning"
            icon="compass"
            onPress={() => onOpenExplore(selectedGrade, isHigherSec ? selectedStream : undefined)}
            style={{ flex: 1 }}
          />
          <SecondaryButton
            label="AI Study Companion"
            icon="message-square"
            onPress={() => onOpenTutor()}
            style={{ flex: 1 }}
          />
        </View>
      </View>

      {/* C. Continue Learning (Honest local history or first-time recommendation) */}
      <View style={styles.section}>
        <SectionHeader
          eyebrow={recentChapter ? 'CONTINUE LEARNING' : 'RECOMMENDED START'}
          title={recentChapter ? 'Pick up where you left off' : 'Begin with a core chapter'}
        />

        {recentChapter ? (
          <TouchableOpacity
            onPress={() => onOpenChapter(recentChapter.subjectId, recentChapter.chapterId)}
            style={styles.continuePanel}
            activeOpacity={0.8}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.continueMeta}>
                Grade {recentChapter.grade}
                {recentChapter.stream ? ` • ${recentChapter.stream}` : ''} •{' '}
                {recentChapter.subjectName}
              </Text>
              <Text style={styles.continueTitle} numberOfLines={2}>
                {recentChapter.chapterTitle}
              </Text>
            </View>
            <View style={styles.continueCta}>
              <Text style={styles.continueCtaText}>Resume</Text>
              <Feather name="arrow-right" size={14} color={THEME.colors.textInverse} />
            </View>
          </TouchableOpacity>
        ) : (
          <View style={styles.starterPanel}>
            <View style={{ flex: 1 }}>
              <Text style={styles.continueMeta}>FIRST-TIME GUIDE • GRADE 11 & 12</Text>
              <Text style={styles.continueTitle}>
                Start with Grade 11 Physics: Physical Quantities or Grade 12 Rotational Dynamics
              </Text>
              <View style={styles.starterLinks}>
                <TouchableOpacity
                  onPress={() => onOpenChapter('g11-sci-physics', 'g11-phy-c01')}
                  style={styles.starterChip}
                >
                  <Text style={styles.starterChipText}>G11 Physics Ch. 1</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => onOpenChapter('g12-sci-physics', 'g12-phy-c01')}
                  style={styles.starterChip}
                >
                  <Text style={styles.starterChipText}>G12 Physics Ch. 1</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => onOpenGrade('10')}
                  style={styles.starterChip}
                >
                  <Text style={styles.starterChipText}>SEE Grade 10</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      </View>

      {/* D. Browse by Grade & Higher Secondary Streams */}
      <View style={styles.section}>
        <SectionHeader
          eyebrow="CURRICULUM DIRECTORY"
          title="Browse by Grade"
          actionLabel="All Grades"
          onAction={() => onOpenExplore()}
        />

        <View style={styles.gradeList}>
          {GRADE_ITEMS.map((g) => {
            const active = selectedGrade === g.id;
            return (
              <TouchableOpacity
                key={g.id}
                onPress={() => setSelectedGrade(g.id)}
                style={[styles.gradePill, active && styles.gradePillActive]}
                activeOpacity={0.75}
              >
                <Text style={[styles.gradePillTitle, active && styles.gradePillTitleActive]}>
                  {g.shortLabel}
                </Text>
                <Text style={[styles.gradePillSub, active && styles.gradePillSubActive]}>
                  {g.boardTag}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {isHigherSec ? (
          <View style={styles.streamBlock}>
            <Text style={styles.streamPrompt}>
              Grade {selectedGrade} Streams — Select your faculty:
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.streamRow}
            >
              {HIGHER_SEC_STREAMS.map((st) => {
                const active = selectedStream === st.id;
                return (
                  <TouchableOpacity
                    key={st.id}
                    onPress={() => setSelectedStream(st.id)}
                    style={[styles.streamChip, active && styles.streamChipActive]}
                    activeOpacity={0.75}
                  >
                    <Text style={[styles.streamChipText, active && styles.streamChipTextActive]}>
                      {st.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>
        ) : null}
      </View>

      {/* E. Explore Subjects for Selected Grade / Stream */}
      <View style={styles.section}>
        <SectionHeader
          eyebrow={
            isHigherSec
              ? `GRADE ${selectedGrade} • ${selectedStream.toUpperCase()}`
              : `GRADE ${selectedGrade} CURRICULUM`
          }
          title="Subjects"
          actionLabel="Open Grade"
          onAction={() =>
            onOpenGrade(selectedGrade, isHigherSec ? selectedStream : undefined)
          }
        />

        <View style={styles.subjectList}>
          {subjectsForSelection.map((sub, idx) => (
            <TouchableOpacity
              key={sub.id}
              onPress={() => onOpenSubject(sub.id)}
              style={[
                styles.subjectRow,
                idx === subjectsForSelection.length - 1 && styles.subjectRowLast,
              ]}
              activeOpacity={0.75}
            >
              <SubjectEmblem domain={resolveSubjectDomain(sub.id, sub.name)} size={40} />
              <View style={styles.subjectInfo}>
                <Text style={styles.subjectName} numberOfLines={1}>
                  {sub.name}
                </Text>
                <Text style={styles.subjectMeta} numberOfLines={1}>
                  {sub.nepaliName} • {sub.code}
                </Text>
              </View>
              <View style={styles.subjectRight}>
                <Text style={styles.subjectChaptersCount}>
                  {mobileStore.getChapters(sub.id).length} ch
                </Text>
                <Feather name="chevron-right" size={16} color={THEME.colors.textMuted} />
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* F. AI Study Companion Entry Point */}
      <View style={styles.section}>
        <View style={styles.aiStudioPanel}>
          <View style={styles.aiHeaderRow}>
            <View style={styles.aiIconBox}>
              <Feather name="cpu" size={18} color={THEME.colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.aiEyebrow}>AI STUDY COMPANION</Text>
              <Text style={styles.aiTitle}>Ask a question or practice with guidance</Text>
            </View>
          </View>
          <Text style={styles.aiBody}>
            Get step-by-step solutions, simpler explanations, quiz prompts, and answer checks grounded in Nepal CDC & NEB topics.
          </Text>
          <View style={styles.aiQuickActions}>
            {[
              { label: 'Explain a concept', mode: 'explain' },
              { label: 'Solve step by step', mode: 'solve' },
              { label: 'Quiz me', mode: 'quiz' },
              { label: 'नेपाली / English', mode: 'simplify' },
            ].map((item) => (
              <TouchableOpacity
                key={item.label}
                onPress={() => onOpenTutor({ mode: item.mode })}
                style={styles.aiQuickChip}
                activeOpacity={0.75}
              >
                <Text style={styles.aiQuickChipText}>{item.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <PrimaryButton
            label="Open AI Tutor"
            icon="arrow-right"
            onPress={() => onOpenTutor()}
            style={{ marginTop: 12 }}
          />
        </View>
      </View>

      {/* G. Recently Viewed Lessons (Only shown if real local history exists) */}
      {recentHistory.length > 1 ? (
        <View style={styles.section}>
          <SectionHeader eyebrow="RECENTLY VIEWED" title="Your study trail" />
          <View style={styles.historyList}>
            {recentHistory.slice(1).map((item) => (
              <TouchableOpacity
                key={`${item.subjectId}:${item.chapterId}`}
                onPress={() => onOpenChapter(item.subjectId, item.chapterId)}
                style={styles.historyRow}
                activeOpacity={0.75}
              >
                <Feather name="book-open" size={15} color={THEME.colors.primary} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.historyTitle} numberOfLines={1}>
                    {item.chapterTitle}
                  </Text>
                  <Text style={styles.historyMeta} numberOfLines={1}>
                    Grade {item.grade} • {item.subjectName}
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
    paddingBottom: 36,
  },
  searchStrip: {
    paddingHorizontal: THEME.spacing.screenMargin,
    paddingTop: 12,
  },
  searchBarButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 46,
    paddingHorizontal: 14,
    backgroundColor: THEME.colors.canvas,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: THEME.borderRadius.md,
  },
  searchBarPlaceholder: {
    fontSize: 14,
    color: THEME.colors.textMuted,
    flex: 1,
  },

  heroSection: {
    paddingHorizontal: THEME.spacing.screenMargin,
    paddingTop: 20,
    paddingBottom: 22,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.borderLight,
  },
  heroEyebrow: {
    fontSize: 11,
    fontWeight: '700',
    color: THEME.colors.primary,
    letterSpacing: 0.9,
    marginBottom: 6,
  },
  heroHeadline: {
    fontSize: 27,
    lineHeight: 34,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
    letterSpacing: -0.4,
  },
  heroBody: {
    fontSize: 14.5,
    lineHeight: 22,
    color: THEME.colors.textSecondary,
    marginTop: 8,
  },
  heroIllustrationWrap: {
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 16,
  },
  heroActions: {
    flexDirection: 'row',
    gap: 10,
  },

  section: {
    paddingHorizontal: THEME.spacing.screenMargin,
    paddingTop: 24,
  },
  continuePanel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    backgroundColor: THEME.colors.primarySoft,
    borderWidth: 1,
    borderColor: THEME.colors.primaryBorder,
    borderRadius: THEME.borderRadius.md,
  },
  continueMeta: {
    fontSize: 11.5,
    fontWeight: '700',
    color: THEME.colors.primaryDark,
    marginBottom: 3,
  },
  continueTitle: {
    fontSize: 15.5,
    lineHeight: 22,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
  },
  continueCta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: THEME.colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: THEME.borderRadius.sm,
  },
  continueCtaText: {
    fontSize: 13,
    fontWeight: '700',
    color: THEME.colors.textInverse,
  },
  starterPanel: {
    padding: 16,
    backgroundColor: THEME.colors.canvas,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: THEME.borderRadius.md,
  },
  starterLinks: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12,
  },
  starterChip: {
    paddingHorizontal: 11,
    paddingVertical: 7,
    backgroundColor: THEME.colors.primarySoft,
    borderWidth: 1,
    borderColor: THEME.colors.primaryBorder,
    borderRadius: THEME.borderRadius.sm,
  },
  starterChipText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: THEME.colors.primaryDark,
  },

  gradeList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  gradePill: {
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: THEME.borderRadius.sm,
    backgroundColor: THEME.colors.canvas,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    minWidth: 94,
  },
  gradePillActive: {
    backgroundColor: THEME.colors.primary,
    borderColor: THEME.colors.primary,
  },
  gradePillTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
  },
  gradePillTitleActive: {
    color: THEME.colors.textInverse,
  },
  gradePillSub: {
    fontSize: 10.5,
    color: THEME.colors.textMuted,
    marginTop: 1,
  },
  gradePillSubActive: {
    color: '#DCEEE0',
  },

  streamBlock: {
    marginTop: 14,
  },
  streamPrompt: {
    fontSize: 12.5,
    fontWeight: '600',
    color: THEME.colors.textSecondary,
    marginBottom: 8,
  },
  streamRow: {
    gap: 8,
  },
  streamChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: THEME.borderRadius.pill,
    backgroundColor: THEME.colors.surfaceMuted,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  streamChipActive: {
    backgroundColor: THEME.colors.saffronSoft,
    borderColor: THEME.colors.saffron,
  },
  streamChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: THEME.colors.textSecondary,
  },
  streamChipTextActive: {
    color: THEME.colors.saffronDeep,
    fontWeight: '700',
  },

  subjectList: {
    backgroundColor: THEME.colors.canvas,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: THEME.borderRadius.md,
    overflow: 'hidden',
  },
  subjectRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.borderLight,
    minHeight: 62,
  },
  subjectRowLast: {
    borderBottomWidth: 0,
  },
  subjectInfo: {
    flex: 1,
  },
  subjectName: {
    fontSize: 15,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
  },
  subjectMeta: {
    fontSize: 12,
    lineHeight: 18,
    color: THEME.colors.textMuted,
    marginTop: 2,
  },
  subjectRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  subjectChaptersCount: {
    fontSize: 12,
    fontWeight: '600',
    color: THEME.colors.textSecondary,
  },

  aiStudioPanel: {
    padding: 18,
    backgroundColor: THEME.colors.canvas,
    borderWidth: 1,
    borderColor: THEME.colors.primaryBorder,
    borderRadius: THEME.borderRadius.md,
  },
  aiHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
  aiIconBox: {
    width: 40,
    height: 40,
    borderRadius: THEME.borderRadius.sm,
    backgroundColor: THEME.colors.primarySoft,
    borderWidth: 1,
    borderColor: THEME.colors.primaryBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  aiEyebrow: {
    fontSize: 10.5,
    fontWeight: '700',
    color: THEME.colors.saffronDeep,
    letterSpacing: 0.8,
  },
  aiTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
    marginTop: 1,
  },
  aiBody: {
    fontSize: 13.5,
    lineHeight: 20,
    color: THEME.colors.textSecondary,
  },
  aiQuickActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12,
  },
  aiQuickChip: {
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: THEME.borderRadius.sm,
    backgroundColor: THEME.colors.background,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  aiQuickChipText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: THEME.colors.textPrimary,
  },

  historyList: {
    borderTopWidth: 1,
    borderTopColor: THEME.colors.borderLight,
  },
  historyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.borderLight,
  },
  historyTitle: {
    fontSize: 14.5,
    fontWeight: '600',
    color: THEME.colors.textPrimary,
  },
  historyMeta: {
    fontSize: 12,
    color: THEME.colors.textMuted,
    marginTop: 1,
  },
});
