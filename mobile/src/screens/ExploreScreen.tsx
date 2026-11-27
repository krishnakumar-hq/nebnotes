import React, { useState, useMemo } from 'react';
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
import { BrandHeader, SearchField, SectionHeader, EmptyState } from '../components/StudioUI';
import { SubjectEmblem, resolveSubjectDomain } from '../components/StudioGraphics';
import type { GradeId, StreamId } from '../../../shared';

interface ExploreScreenProps {
  initialGradeId?: string;
  initialStreamId?: string;
  onOpenSearch: () => void;
  onOpenSubject: (subjectId: string) => void;
  onOpenFlashcards: () => void;
}

const STREAM_LABELS: Record<string, string> = {
  all: 'All Streams',
  science: 'Science',
  management: 'Management',
  humanities: 'Humanities',
  education: 'Education',
  law: 'Law',
  general: 'Compulsory',
};

export const ExploreScreen: React.FC<ExploreScreenProps> = ({
  initialGradeId,
  initialStreamId,
  onOpenSearch,
  onOpenSubject,
  onOpenFlashcards,
}) => {
  useStoreHydrated();
  const grades = mobileStore.getGrades();
  const [selectedGrade, setSelectedGrade] = useState<GradeId>(
    (initialGradeId as GradeId) || '12'
  );
  const [selectedStream, setSelectedStream] = useState<string>(initialStreamId || 'all');
  const [filterText, setFilterText] = useState('');

  const isHigherSec = selectedGrade === '11' || selectedGrade === '12';
  const gradeInfo = mobileStore.getGradeById(selectedGrade);
  const availableStreams = useMemo(
    () => (isHigherSec ? mobileStore.getStreamsForGrade(selectedGrade) : []),
    [isHigherSec, selectedGrade]
  );

  const subjects = useMemo(() => {
    const raw = mobileStore.getSubjects(
      selectedGrade,
      isHigherSec && selectedStream !== 'all' ? (selectedStream as StreamId) : undefined
    );
    const q = filterText.trim().toLowerCase();
    if (!q) return raw;
    return raw.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.nepaliName.toLowerCase().includes(q) ||
        s.code.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q)
    );
  }, [selectedGrade, isHigherSec, selectedStream, filterText]);

  const compulsorySubjects = subjects.filter((s) => s.category === 'compulsory');
  const coreAndElectives = subjects.filter((s) => s.category !== 'compulsory');

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <BrandHeader
        subtitle="Explore Grades, Streams & Subjects"
        onPressSearch={onOpenSearch}
      />

      {/* Quick Filter / Full Search Trigger */}
      <View style={styles.topControls}>
        <SearchField
          value={filterText}
          onChangeText={setFilterText}
          placeholder={`Filter Grade ${selectedGrade} subjects or tap Search icon…`}
        />

        {/* Grade Horizontal Bar */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.gradeTabs}
        >
          {grades.map((g) => {
            const active = selectedGrade === g.id;
            return (
              <TouchableOpacity
                key={g.id}
                onPress={() => {
                  setSelectedGrade(g.id);
                  setSelectedStream('all');
                }}
                style={[styles.gradeTab, active && styles.gradeTabActive]}
                activeOpacity={0.75}
              >
                <Text style={[styles.gradeTabText, active && styles.gradeTabTextActive]}>
                  Grade {g.id}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Stream Selector (only where applicable: Grade 11 & 12) */}
        {isHigherSec ? (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.streamTabs}
          >
            <TouchableOpacity
              onPress={() => setSelectedStream('all')}
              style={[styles.streamPill, selectedStream === 'all' && styles.streamPillActive]}
            >
              <Text
                style={[
                  styles.streamPillText,
                  selectedStream === 'all' && styles.streamPillTextActive,
                ]}
              >
                All Streams
              </Text>
            </TouchableOpacity>
            {availableStreams.map((st) => {
              const active = selectedStream === st.id;
              return (
                <TouchableOpacity
                  key={st.id}
                  onPress={() => setSelectedStream(st.id)}
                  style={[styles.streamPill, active && styles.streamPillActive]}
                >
                  <Text style={[styles.streamPillText, active && styles.streamPillTextActive]}>
                    {STREAM_LABELS[st.id] || st.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        ) : null}
      </View>

      {/* Grade Overview Header */}
      {gradeInfo ? (
        <View style={styles.gradeSummary}>
          <Text style={styles.gradeEyebrow}>
            {gradeInfo.level} • {gradeInfo.nepaliName}
          </Text>
          <Text style={styles.gradeTitle}>{gradeInfo.name}</Text>
          <Text style={styles.gradeDesc}>{gradeInfo.description}</Text>
        </View>
      ) : null}

      {/* Subject Directory */}
      <View style={styles.section}>
        {subjects.length === 0 ? (
          <EmptyState
            title="No matching subjects"
            description="Try clearing the filter or switching streams to view all subjects for this grade."
            actionLabel="Reset Filters"
            onAction={() => {
              setFilterText('');
              setSelectedStream('all');
            }}
          />
        ) : (
          <>
            {compulsorySubjects.length > 0 ? (
              <View style={styles.groupBlock}>
                <SectionHeader
                  eyebrow="COMPULSORY"
                  title="Compulsory Subjects"
                />
                {compulsorySubjects.map((sub) => (
                  <SubjectDirectoryRow
                    key={sub.id}
                    subject={sub}
                    onPress={() => onOpenSubject(sub.id)}
                  />
                ))}
              </View>
            ) : null}

            {coreAndElectives.length > 0 ? (
              <View style={styles.groupBlock}>
                <SectionHeader
                  eyebrow={isHigherSec ? 'STREAM & ELECTIVES' : 'OPTIONAL & TECHNICAL'}
                  title={
                    isHigherSec
                      ? `${STREAM_LABELS[selectedStream] || 'Stream'} & Elective Subjects`
                      : 'Optional & Stream Subjects'
                  }
                />
                {coreAndElectives.map((sub) => (
                  <SubjectDirectoryRow
                    key={sub.id}
                    subject={sub}
                    onPress={() => onOpenSubject(sub.id)}
                  />
                ))}
              </View>
            ) : null}
          </>
        )}
      </View>

      {/* Practice Tools Entry */}
      <View style={styles.section}>
        <TouchableOpacity
          onPress={onOpenFlashcards}
          style={styles.practiceRow}
          activeOpacity={0.8}
        >
          <View style={styles.practiceIcon}>
            <Feather name="layers" size={18} color={THEME.colors.saffronDeep} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.practiceTitle}>Active Recall Flashcards & Quick Quiz</Text>
            <Text style={styles.practiceSub}>
              Review definitions, formulas, and board MCQs across subjects
            </Text>
          </View>
          <Feather name="chevron-right" size={18} color={THEME.colors.textMuted} />
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const SubjectDirectoryRow: React.FC<{
  subject: ReturnType<typeof mobileStore.getSubjects>[number];
  onPress: () => void;
}> = ({ subject, onPress }) => {
  const chapters = mobileStore.getChapters(subject.id);
  const stats = mobileStore.getSubjectCompletionStats(subject.id);

  return (
    <TouchableOpacity onPress={onPress} style={styles.subjectRow} activeOpacity={0.75}>
      <SubjectEmblem domain={resolveSubjectDomain(subject.id, subject.name)} size={42} />
      <View style={{ flex: 1 }}>
        <View style={styles.subjectTitleRow}>
          <Text style={styles.subjectName} numberOfLines={1}>
            {subject.name}
          </Text>
          <Text style={styles.subjectCode}>{subject.code}</Text>
        </View>
        <Text style={styles.subjectNepali} numberOfLines={1}>
          {subject.nepaliName}
        </Text>
        <Text style={styles.subjectCounts}>
          {chapters.length > 0
            ? `${chapters.length} ${chapters.length === 1 ? 'chapter' : 'chapters'}`
            : 'Syllabus overview'}
          {stats.completed > 0 ? ` • ${stats.completed} completed` : ''}
          {subject.theoryMarks ? ` • ${subject.theoryMarks}M theory` : ''}
        </Text>
      </View>
      <Feather name="chevron-right" size={18} color={THEME.colors.textMuted} />
    </TouchableOpacity>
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
  topControls: {
    paddingHorizontal: THEME.spacing.screenMargin,
    paddingTop: 12,
    gap: 10,
  },
  gradeTabs: {
    gap: 8,
    paddingVertical: 2,
  },
  gradeTab: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: THEME.borderRadius.sm,
    backgroundColor: THEME.colors.canvas,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  gradeTabActive: {
    backgroundColor: THEME.colors.primary,
    borderColor: THEME.colors.primary,
  },
  gradeTabText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
  },
  gradeTabTextActive: {
    color: THEME.colors.textInverse,
  },
  streamTabs: {
    gap: 8,
    paddingBottom: 4,
  },
  streamPill: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: THEME.borderRadius.pill,
    backgroundColor: THEME.colors.surfaceMuted,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  streamPillActive: {
    backgroundColor: THEME.colors.saffronSoft,
    borderColor: THEME.colors.saffron,
  },
  streamPillText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: THEME.colors.textSecondary,
  },
  streamPillTextActive: {
    color: THEME.colors.saffronDeep,
    fontWeight: '700',
  },

  gradeSummary: {
    marginTop: 14,
    paddingHorizontal: THEME.spacing.screenMargin,
    paddingVertical: 14,
    backgroundColor: THEME.colors.canvas,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: THEME.colors.borderLight,
  },
  gradeEyebrow: {
    fontSize: 11,
    fontWeight: '700',
    color: THEME.colors.primary,
    letterSpacing: 0.6,
  },
  gradeTitle: {
    fontSize: 21,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
    marginTop: 2,
  },
  gradeDesc: {
    fontSize: 13.5,
    lineHeight: 20,
    color: THEME.colors.textSecondary,
    marginTop: 4,
  },

  section: {
    paddingHorizontal: THEME.spacing.screenMargin,
    paddingTop: 20,
  },
  groupBlock: {
    marginBottom: 20,
  },
  subjectRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 13,
    marginBottom: 8,
    backgroundColor: THEME.colors.canvas,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: THEME.borderRadius.md,
  },
  subjectTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  subjectName: {
    flex: 1,
    fontSize: 15,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
  },
  subjectCode: {
    fontSize: 11,
    fontWeight: '700',
    color: THEME.colors.primary,
    backgroundColor: THEME.colors.primarySoft,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: THEME.borderRadius.xs,
  },
  subjectNepali: {
    fontSize: 12.5,
    lineHeight: 19,
    color: THEME.colors.textSecondary,
    marginTop: 1,
  },
  subjectCounts: {
    fontSize: 11.5,
    color: THEME.colors.textMuted,
    marginTop: 3,
  },

  practiceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 15,
    backgroundColor: THEME.colors.saffronSoft,
    borderWidth: 1,
    borderColor: THEME.colors.saffronBorder,
    borderRadius: THEME.borderRadius.md,
  },
  practiceIcon: {
    width: 40,
    height: 40,
    borderRadius: THEME.borderRadius.sm,
    backgroundColor: THEME.colors.canvas,
    borderWidth: 1,
    borderColor: THEME.colors.saffronBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  practiceTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
  },
  practiceSub: {
    fontSize: 12,
    color: THEME.colors.textSecondary,
    marginTop: 2,
  },
});
