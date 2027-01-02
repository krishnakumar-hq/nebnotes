import React, { useState, useEffect, useMemo } from 'react';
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
import { MathRendererMobile } from '../components/MathRendererMobile';
import { trackMobileEvent } from '../lib/analytics';
import { getSchoolResourcesForSubject } from '../lib/offlineLibraryCatalog';
import { DownloadResourceCard } from '../components/DownloadResourceCard';

interface NotesScreenProps {
  initialSubjectId?: string;
}

export const NotesScreen: React.FC<NotesScreenProps> = ({ initialSubjectId = 'g12-sci-physics' }) => {
  const { subjectId } = useLocalSearchParams();
  const routeSubjectId = typeof subjectId === 'string' ? subjectId : initialSubjectId;
  const [selectedSubjectId, setSelectedSubjectId] = useState(routeSubjectId);
  const currentSubject = mobileStore.getSubjectById(selectedSubjectId);
  const activeGrade = currentSubject?.grade || '12';
  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(null);
  const [savedState, setSavedState] = useState(false);
  const [doneState, setDoneState] = useState(false);
  const [actionBusy, setActionBusy] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  useEffect(() => {
    setSelectedSubjectId(routeSubjectId);
    const subChapters = mobileStore.getChapters(routeSubjectId);
    setSelectedChapterId(subChapters[0]?.id || null);
  }, [routeSubjectId]);

  const subjects = mobileStore.getSubjects(activeGrade);
  const chapters = mobileStore.getChapters(selectedSubjectId);
  const downloadableResources = useMemo(() => getSchoolResourcesForSubject(selectedSubjectId), [selectedSubjectId]);
  const activeChapterNote = selectedChapterId ? mobileStore.getChapterNote(selectedChapterId) : null;
  const noteResourceId = selectedChapterId ? `note-${selectedChapterId}` : null;
  const academicContext = {
    track: 'school' as const,
    grade: activeGrade,
    stream: currentSubject?.stream,
    subjectId: selectedSubjectId,
    chapterId: selectedChapterId || undefined,
    title: activeChapterNote?.title || (selectedChapterId ? mobileStore.getChapterTitle(selectedChapterId) : ''),
  };

  useEffect(() => {
    let active = true;
    let unsubscribe: (() => void) | undefined;
    const refresh = async () => {
      if (!selectedChapterId || !noteResourceId) {
        if (active) {
          setSavedState(false);
          setDoneState(false);
        }
        return;
      }
      try {
        const [saved, done] = await Promise.all([
          mobileStore.isBookmarked(noteResourceId),
          mobileStore.isChapterCompleted(selectedChapterId),
        ]);
        if (active) {
          setSavedState(saved);
          setDoneState(done);
        }
      } catch (error) {
        if (active) setActionError((error as Error).message || 'Learning state could not be loaded.');
      }
    };
    void refresh();
    void mobileStore.subscribe(() => { void refresh(); }).then((stop) => {
      if (active) unsubscribe = stop;
      else stop();
    }).catch((error) => {
      if (active) setActionError((error as Error).message || 'Learning storage is unavailable.');
    });
    if (selectedChapterId && activeChapterNote && noteResourceId) {
      void mobileStore.recordLastOpened({
        resourceId: noteResourceId,
        resourceType: 'notes',
        title: activeChapterNote.title,
        context: academicContext,
      }).catch((error) => {
        if (active) setActionError((error as Error).message || 'Could not update last-opened resource.');
      });
    }
    return () => {
      active = false;
      unsubscribe?.();
    };
  }, [selectedChapterId, selectedSubjectId, noteResourceId, activeChapterNote?.title]);

  const handleToggleBookmark = async () => {
    if (!activeChapterNote || !noteResourceId) return;
    setActionBusy(true);
    setActionError(null);
    try {
      const next = await mobileStore.toggleBookmark({
        resourceId: noteResourceId,
        title: activeChapterNote.title,
        type: 'notes',
        context: academicContext,
      });
      setSavedState(next);
    } catch (error) {
      setActionError((error as Error).message || 'Could not update this bookmark.');
    } finally {
      setActionBusy(false);
    }
  };

  const handleToggleDone = async () => {
    if (!selectedChapterId) return;
    setActionBusy(true);
    setActionError(null);
    try {
      const next = await mobileStore.toggleChapterCompleted(selectedChapterId, academicContext);
      setDoneState(next);
      if (next) {
        void trackMobileEvent({
          eventType: 'lesson_completed',
          subjectId: selectedSubjectId,
          unitId: selectedChapterId,
          lessonId: selectedChapterId,
          grade: activeGrade,
          progressPercent: 100,
        });
      }
    } catch (error) {
      setActionError((error as Error).message || 'Could not update chapter completion.');
    } finally {
      setActionBusy(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.subjectTabs}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.subjectTabsContent}>
          {subjects.map((subject) => (
            <TouchableOpacity
              key={subject.id}
              onPress={() => {
                setSelectedSubjectId(subject.id);
                const subjectChapters = mobileStore.getChapters(subject.id);
                setSelectedChapterId(subjectChapters[0]?.id || null);
              }}
              style={[
                styles.subjectTabPill,
                selectedSubjectId === subject.id && styles.subjectTabPillActive,
              ]}
            >
              <Text style={[
                styles.subjectTabPillText,
                selectedSubjectId === subject.id && styles.subjectTabPillTextActive,
              ]}>
                {subject.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView style={styles.scrollArea} contentContainerStyle={styles.scrollContent}>
        <View style={styles.chapterSelectorRow}>
          <Text style={styles.sectionHeading}>Units & Chapters</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 6 }}>
            {chapters.map((chapter) => (
              <TouchableOpacity
                key={chapter.id}
                onPress={() => setSelectedChapterId(chapter.id)}
                style={[
                  styles.chapterPill,
                  selectedChapterId === chapter.id && styles.chapterPillActive,
                ]}
              >
                <Text style={[
                  styles.chapterPillText,
                  selectedChapterId === chapter.id && styles.chapterPillTextActive,
                ]}>
                  Unit {chapter.number}: {chapter.title.split(':')[0]}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {activeChapterNote ? (
          <View style={styles.readerCard}>
            <View style={styles.actionBar}>
              <TouchableOpacity
                style={[styles.actionBtn, doneState && styles.actionBtnActive]}
                onPress={() => { void handleToggleDone(); }}
                disabled={actionBusy}
              >
                <Text style={[styles.actionBtnText, doneState && styles.actionBtnTextActive]}>
                  {doneState ? '✓ Completed' : '○ Mark Done'}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.actionBtn, savedState && styles.actionBtnActive]}
                onPress={() => { void handleToggleBookmark(); }}
                disabled={actionBusy}
              >
                <Text style={[styles.actionBtnText, savedState && styles.actionBtnTextActive]}>
                  {savedState ? '★ Saved' : '☆ Save Note'}
                </Text>
              </TouchableOpacity>
            </View>
            {actionError && <Text accessibilityRole="alert" style={{ color: '#9F1239', fontSize: 11, marginBottom: 10 }}>{actionError}</Text>}
            <Text style={styles.noteTitle}>{activeChapterNote.title}</Text>
            <Text style={styles.verifiedTag}>
              Verified Status: {activeChapterNote.status.toUpperCase()} • CDC Curriculum
            </Text>
            <View style={styles.summaryBox}>
              <Text style={styles.summaryLabel}>CHAPTER SUMMARY</Text>
              <Text style={styles.summaryText}>{activeChapterNote.summary}</Text>
            </View>
            <View style={styles.sectionBlock}>
              <Text style={styles.sectionTitle}>1. Introduction</Text>
              <MathRendererMobile content={activeChapterNote.introduction} />
            </View>
            {activeChapterNote.definitions.length > 0 && (
              <View style={styles.sectionBlock}>
                <Text style={styles.sectionTitle}>2. Key Definitions</Text>
                {activeChapterNote.definitions.map((definition, index) => (
                  <View key={index} style={styles.definitionItem}>
                    <Text style={styles.defTerm}>
                      • {definition.term} {definition.nepaliTerm ? `(${definition.nepaliTerm})` : ''}
                    </Text>
                    <MathRendererMobile content={definition.definition} />
                  </View>
                ))}
              </View>
            )}
            {activeChapterNote.formulas.length > 0 && (
              <View style={styles.sectionBlock}>
                <Text style={styles.sectionTitle}>3. Mathematical Relations</Text>
                {activeChapterNote.formulas.map((formula, index) => (
                  <View key={index} style={styles.formulaItem}>
                    <Text style={styles.formulaName}>[ {formula.name} ]</Text>
                    <MathRendererMobile content={formula.latex} isBlock />
                    <MathRendererMobile content={formula.explanation} />
                  </View>
                ))}
              </View>
            )}
            {activeChapterNote.stepByStepExamples.length > 0 && (
              <View style={styles.sectionBlock}>
                <Text style={styles.sectionTitle}>4. Model Solved Problem</Text>
                {activeChapterNote.stepByStepExamples.map((example, index) => (
                  <View key={index} style={styles.exampleBox}>
                    <MathRendererMobile content={example.problemStatement} />
                    <View style={styles.exampleSteps}>
                      <Text style={styles.exampleStepsLabel}>Working Solution Steps:</Text>
                      {example.solutionSteps.map((step, stepIndex) => (
                        <MathRendererMobile key={stepIndex} content={step} />
                      ))}
                    </View>
                    <View style={styles.exampleAnswerBox}>
                      <Text style={styles.exampleAnswerText}>Answer: {example.finalAnswer}</Text>
                    </View>
                  </View>
                ))}
              </View>
            )}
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

        {downloadableResources.length > 0 && (
          <View style={styles.sectionBlock}>
            <Text style={styles.sectionTitle}>Offline subject materials</Text>
            <Text style={styles.bodyText}>Save trusted PDF documents to this device for offline access.</Text>
            {downloadableResources.map((resource) => (
              <DownloadResourceCard key={resource.resourceId} resource={resource} compact />
            ))}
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
