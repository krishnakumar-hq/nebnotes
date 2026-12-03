import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { THEME } from '../theme';
import { useLocalSearchParams } from 'expo-router';
import { mobileStore } from '../store';
import { ChapterNote } from '../../../shared';
import { MathRendererMobile } from '../components/MathRendererMobile';
import { trackMobileEvent } from '../lib/analytics';

interface NotesScreenProps {
  initialSubjectId?: string;
}

export const NotesScreen: React.FC<NotesScreenProps> = ({ initialSubjectId = 'g12-sci-physics' }) => {
  // Retrieve navigation params
  const { gradeId, subjectId } = useLocalSearchParams();
  // If a specific subjectId is provided via route, override initialSubjectId
  const effectiveSubjectId = subjectId ?? initialSubjectId;

  const [selectedSubjectId, setSelectedSubjectId] = useState(initialSubjectId);
  const currentSubject = mobileStore.getSubjectById(selectedSubjectId);
  const activeGrade = currentSubject?.grade || '12';
  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(null);

  useEffect(() => {
    setSelectedSubjectId(initialSubjectId);
    const subChapters = mobileStore.getChapters(initialSubjectId);
    setSelectedChapterId(subChapters[0]?.id || null);
  }, [initialSubjectId]);

  const subjects = mobileStore.getSubjects(activeGrade);
  const chapters = mobileStore.getChapters(selectedSubjectId);
  const activeChapterNote = selectedChapterId ? mobileStore.getChapterNote(selectedChapterId) : null;
  const isSaved = activeChapterNote ? mobileStore.isBookmarked(activeChapterNote.id) : false;
  const isDone = selectedChapterId ? mobileStore.isChapterCompleted(selectedChapterId) : false;

  const [savedState, setSavedState] = useState(isSaved);
  const [doneState, setDoneState] = useState(isDone);

  const handleToggleBookmark = () => {
    if (!activeChapterNote) return;
    const newState = mobileStore.toggleBookmark({
      resourceId: activeChapterNote.id,
      title: activeChapterNote.title,
      type: 'notes',
    });
    setSavedState(newState);
  };

  const handleToggleDone = () => {
    if (!selectedChapterId) return;
    const newState = mobileStore.toggleChapterCompleted(selectedChapterId);
    setDoneState(newState);
    if (newState) {
      void trackMobileEvent({
        eventType: 'lesson_completed',
        subjectId: selectedSubjectId,
        unitId: selectedChapterId,
        lessonId: selectedChapterId,
        grade: activeGrade,
        progressPercent: 100,
      });
    }
  };

  return (
    <View style={styles.container}>
      {/* Subject Tab Scroll */}
      <View style={styles.subjectTabs}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.subjectTabsContent}>
          {subjects.map((s) => (
            <TouchableOpacity
              key={s.id}
              onPress={() => {
                setSelectedSubjectId(s.id);
                const subChapters = mobileStore.getChapters(s.id);
                setSelectedChapterId(subChapters[0]?.id || null);
              }}
              style={[
                styles.subjectTabPill,
                selectedSubjectId === s.id && styles.subjectTabPillActive,
              ]}
            >
              <Text
                style={[
                  styles.subjectTabPillText,
                  selectedSubjectId === s.id && styles.subjectTabPillTextActive,
                ]}
              >
                {s.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView style={styles.scrollArea} contentContainerStyle={styles.scrollContent}>
        {/* Chapter Selector Dropdown / Row */}
        <View style={styles.chapterSelectorRow}>
          <Text style={styles.sectionHeading}>Units & Chapters</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 6 }}>
            {chapters.map((c) => (
              <TouchableOpacity
                key={c.id}
                onPress={() => {
                  setSelectedChapterId(c.id);
                  setSavedState(mobileStore.isBookmarked(`note-${c.id}`));
                  setDoneState(mobileStore.isChapterCompleted(c.id));
                }}
                style={[
                  styles.chapterPill,
                  selectedChapterId === c.id && styles.chapterPillActive,
                ]}
              >
                <Text
                  style={[
                    styles.chapterPillText,
                    selectedChapterId === c.id && styles.chapterPillTextActive,
                  ]}
                >
                  Unit {c.number}: {c.title.split(':')[0]}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {activeChapterNote ? (
          <View style={styles.readerCard}>
            {/* Action Bar */}
            <View style={styles.actionBar}>
              <TouchableOpacity
                style={[styles.actionBtn, doneState && styles.actionBtnActive]}
                onPress={handleToggleDone}
              >
                <Text style={[styles.actionBtnText, doneState && styles.actionBtnTextActive]}>
                  {doneState ? '✓ Completed' : '○ Mark Done'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.actionBtn, savedState && styles.actionBtnActive]}
                onPress={handleToggleBookmark}
              >
                <Text style={[styles.actionBtnText, savedState && styles.actionBtnTextActive]}>
                  {savedState ? '★ Saved Offline' : '☆ Save Note'}
                </Text>
              </TouchableOpacity>
            </View>

            {/* Title */}
            <Text style={styles.noteTitle}>{activeChapterNote.title}</Text>
            <Text style={styles.verifiedTag}>
              Verified Status: {activeChapterNote.status.toUpperCase()} • CDC Curriculum
            </Text>

            {/* Summary */}
            <View style={styles.summaryBox}>
              <Text style={styles.summaryLabel}>CHAPTER SUMMARY</Text>
              <Text style={styles.summaryText}>{activeChapterNote.summary}</Text>
            </View>

            {/* Introduction */}
            <View style={styles.sectionBlock}>
              <Text style={styles.sectionTitle}>1. Introduction</Text>
              <MathRendererMobile content={activeChapterNote.introduction} />
            </View>

            {/* Definitions */}
            {activeChapterNote.definitions.length > 0 && (
              <View style={styles.sectionBlock}>
                <Text style={styles.sectionTitle}>2. Key Definitions</Text>
                {activeChapterNote.definitions.map((def, idx) => (
                  <View key={idx} style={styles.definitionItem}>
                    <Text style={styles.defTerm}>
                      • {def.term} {def.nepaliTerm ? `(${def.nepaliTerm})` : ''}
                    </Text>
                    <MathRendererMobile content={def.definition} />
                  </View>
                ))}
              </View>
            )}

            {/* Essential Formulas */}
            {activeChapterNote.formulas.length > 0 && (
              <View style={styles.sectionBlock}>
                <Text style={styles.sectionTitle}>3. Mathematical Relations</Text>
                {activeChapterNote.formulas.map((f, idx) => (
                  <View key={idx} style={styles.formulaItem}>
                    <Text style={styles.formulaName}>[ {f.name} ]</Text>
                    <MathRendererMobile content={f.latex} isBlock />
                    <MathRendererMobile content={f.explanation} />
                  </View>
                ))}
              </View>
            )}

            {/* Step-by-Step Example */}
            {activeChapterNote.stepByStepExamples.length > 0 && (
              <View style={styles.sectionBlock}>
                <Text style={styles.sectionTitle}>4. Model Solved Problem</Text>
                {activeChapterNote.stepByStepExamples.map((ex, idx) => (
                  <View key={idx} style={styles.exampleBox}>
                    <MathRendererMobile content={ex.problemStatement} />
                    <View style={styles.exampleSteps}>
                      <Text style={styles.exampleStepsLabel}>Working Solution Steps:</Text>
                      {ex.solutionSteps.map((st, sIdx) => (
                        <MathRendererMobile key={sIdx} content={st} />
                      ))}
                    </View>
                    <View style={styles.exampleAnswerBox}>
                      <Text style={styles.exampleAnswerText}>Answer: {ex.finalAnswer}</Text>
                    </View>
                  </View>
                ))}
              </View>
            )}

            {/* Attribution / Provenance */}
            <View style={styles.provenanceBox}>
              <Text style={styles.provenanceTitle}>Content Provenance & Verification</Text>
              <Text style={styles.provenanceText}>
                Author: {activeChapterNote.author}{'\n'}
                Verified By: {activeChapterNote.verifiedBy}{'\n'}
                Curriculum: CDC Nepal Class 12 Syllabus
              </Text>
            </View>
          </View>
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>
              Notes for this chapter are currently in editorial verification queue.
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background,
  },
  subjectTabs: {
    backgroundColor: THEME.colors.card,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border,
    paddingVertical: 8,
  },
  subjectTabsContent: {
    paddingHorizontal: 12,
    gap: 8,
  },
  subjectTabPill: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: THEME.borderRadius.full,
    backgroundColor: THEME.colors.borderLight,
  },
  subjectTabPillActive: {
    backgroundColor: THEME.colors.teal,
  },
  subjectTabPillText: {
    fontSize: THEME.typography.sizes.xs,
    fontWeight: '600',
    color: THEME.colors.textSecondary,
  },
  subjectTabPillTextActive: {
    color: '#FFF',
    fontWeight: '700',
  },
  scrollArea: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  chapterSelectorRow: {
    marginBottom: 16,
  },
  sectionHeading: {
    fontSize: THEME.typography.sizes.sm,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
  },
  chapterPill: {
    backgroundColor: THEME.colors.card,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: THEME.borderRadius.md,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    marginRight: 8,
  },
  chapterPillActive: {
    backgroundColor: THEME.colors.tealSoft,
    borderColor: THEME.colors.teal,
  },
  chapterPillText: {
    fontSize: THEME.typography.sizes.xs,
    color: THEME.colors.textSecondary,
    fontWeight: '600',
  },
  chapterPillTextActive: {
    color: THEME.colors.tealDark,
    fontWeight: '700',
  },
  readerCard: {
    backgroundColor: THEME.colors.card,
    borderRadius: THEME.borderRadius.lg,
    padding: 18,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  actionBar: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
    marginBottom: 12,
  },
  actionBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: THEME.borderRadius.sm,
    backgroundColor: THEME.colors.borderLight,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  actionBtnActive: {
    backgroundColor: THEME.colors.emeraldSoft,
    borderColor: THEME.colors.emerald,
  },
  actionBtnText: {
    fontSize: 11,
    fontWeight: '700',
    color: THEME.colors.textSecondary,
  },
  actionBtnTextActive: {
    color: THEME.colors.emerald,
  },
  noteTitle: {
    fontSize: THEME.typography.sizes.lg,
    fontWeight: '800',
    color: THEME.colors.textPrimary,
    lineHeight: 24,
  },
  verifiedTag: {
    fontSize: 10,
    color: THEME.colors.teal,
    fontWeight: '700',
    marginTop: 4,
    marginBottom: 14,
  },
  summaryBox: {
    backgroundColor: THEME.colors.tealSoft,
    padding: 12,
    borderRadius: THEME.borderRadius.md,
    borderLeftWidth: 3,
    borderLeftColor: THEME.colors.teal,
    marginBottom: 16,
  },
  summaryLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: THEME.colors.tealDark,
    marginBottom: 4,
  },
  summaryText: {
    fontSize: THEME.typography.sizes.xs,
    color: THEME.colors.textPrimary,
    lineHeight: 18,
  },
  sectionBlock: {
    marginTop: 16,
    borderTopWidth: 1,
    borderTopColor: THEME.colors.borderLight,
    paddingTop: 14,
  },
  sectionTitle: {
    fontSize: THEME.typography.sizes.base,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
    marginBottom: 8,
  },
  bodyText: {
    fontSize: THEME.typography.sizes.xs,
    color: THEME.colors.textSecondary,
    lineHeight: 19,
  },
  definitionItem: {
    backgroundColor: THEME.colors.borderLight,
    padding: 10,
    borderRadius: THEME.borderRadius.sm,
    marginBottom: 8,
  },
  defTerm: {
    fontSize: THEME.typography.sizes.xs,
    fontWeight: '700',
    color: THEME.colors.tealDark,
  },
  defText: {
    fontSize: 11,
    color: THEME.colors.textSecondary,
    marginTop: 2,
    lineHeight: 16,
  },
  formulaItem: {
    backgroundColor: THEME.colors.amberSoft,
    padding: 12,
    borderRadius: THEME.borderRadius.md,
    marginBottom: 8,
  },
  formulaName: {
    fontSize: 11,
    fontWeight: '800',
    color: '#B45309',
  },
  formulaEquationBox: {
    backgroundColor: '#FFF',
    padding: 8,
    borderRadius: 6,
    marginVertical: 4,
    alignItems: 'center',
  },
  formulaEquationText: {
    fontFamily: 'monospace',
    fontWeight: 'bold',
    fontSize: 13,
    color: THEME.colors.textPrimary,
  },
  formulaDesc: {
    fontSize: 10,
    color: THEME.colors.textSecondary,
  },
  exampleBox: {
    backgroundColor: THEME.colors.borderLight,
    padding: 12,
    borderRadius: THEME.borderRadius.md,
  },
  exampleProblem: {
    fontSize: THEME.typography.sizes.xs,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
    lineHeight: 17,
  },
  exampleSteps: {
    marginVertical: 8,
    padding: 8,
    backgroundColor: '#FFF',
    borderRadius: 6,
  },
  exampleStepsLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: THEME.colors.textMuted,
    marginBottom: 4,
  },
  exampleStepLine: {
    fontSize: 11,
    color: THEME.colors.textSecondary,
    lineHeight: 16,
    marginBottom: 3,
  },
  exampleAnswerBox: {
    backgroundColor: THEME.colors.emeraldSoft,
    padding: 8,
    borderRadius: 6,
  },
  exampleAnswerText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: THEME.colors.emerald,
  },
  provenanceBox: {
    marginTop: 20,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: THEME.colors.border,
  },
  provenanceTitle: {
    fontSize: 10,
    fontWeight: 'bold',
    color: THEME.colors.textMuted,
    textTransform: 'uppercase',
  },
  provenanceText: {
    fontSize: 10,
    color: THEME.colors.textSecondary,
    marginTop: 4,
    lineHeight: 14,
  },
  emptyState: {
    padding: 30,
    alignItems: 'center',
  },
  emptyStateText: {
    fontSize: THEME.typography.sizes.sm,
    color: THEME.colors.textMuted,
    textAlign: 'center',
  },
});
