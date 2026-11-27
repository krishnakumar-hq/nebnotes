import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { THEME, READING_FONT_SCALE, ReadingTextSize } from '../theme';
import { mobileStore } from '../store';
import { useStoreHydrated } from '../hooks/useStoreState';
import {
  PageHeader,
  EmptyState,
  InteractiveMcqCard,
} from '../components/StudioUI';
import { MathRendererMobile } from '../components/MathRendererMobile';
import { EducationalFigureCard } from '../components/EducationalDiagrams';

type ReaderModule = 'notes' | 'numericals' | 'exercises' | 'important';

interface ChapterReaderScreenProps {
  subjectId: string;
  chapterId: string;
  onBack: () => void;
  onNavigateChapter: (subjectId: string, chapterId: string) => void;
  onAskAiAboutChapter: (context: {
    grade: string;
    stream?: string;
    subjectId: string;
    subjectName: string;
    chapterId: string;
    chapterTitle: string;
    lessonExcerpt: string;
  }) => void;
}

const SIZE_ORDER: ReadingTextSize[] = ['small', 'standard', 'large', 'xlarge'];

export const ChapterReaderScreen: React.FC<ChapterReaderScreenProps> = ({
  subjectId,
  chapterId,
  onBack,
  onNavigateChapter,
  onAskAiAboutChapter,
}) => {
  useStoreHydrated();
  const scrollRef = useRef<ScrollView>(null);

  const subject = mobileStore.getSubjectById(subjectId);
  const chapter = mobileStore.getChapterById(chapterId, subjectId);
  const allChapters = useMemo(
    () => (subject ? mobileStore.getChapters(subject.id) : []),
    [subject]
  );
  const bundle = useMemo(
    () => mobileStore.getChapterBundle(chapterId, subject?.id || subjectId),
    [chapterId, subject?.id, subjectId]
  );

  const [activeTab, setActiveTab] = useState<ReaderModule>('notes');
  const [showContents, setShowContents] = useState(false);

  const textSize = mobileStore.getReadingTextSize();
  const bodyFontSize = READING_FONT_SCALE[textSize];

  const isSaved = mobileStore.isBookmarked(chapterId);
  const isCompleted = mobileStore.isChapterCompleted(chapterId);

  // Record real local learning history whenever student opens a chapter
  useEffect(() => {
    if (subject && chapter) {
      mobileStore.recordChapterVisit({
        chapterId: chapter.id,
        subjectId: subject.id,
        grade: subject.grade,
        stream: subject.stream,
        chapterTitle: chapter.title,
        subjectName: subject.name,
      });
      setActiveTab('notes');
      scrollRef.current?.scrollTo({ y: 0, animated: false });
    }
  }, [subject?.id, chapter?.id]);

  const currentIdx = allChapters.findIndex((c) => c.id === chapterId);
  const prevChapter = currentIdx > 0 ? allChapters[currentIdx - 1] : null;
  const nextChapter =
    currentIdx >= 0 && currentIdx < allChapters.length - 1
      ? allChapters[currentIdx + 1]
      : null;

  if (!bundle || !chapter) {
    return (
      <View style={styles.container}>
        <PageHeader title="Chapter Not Found" onBack={onBack} />
        <View style={{ padding: 20 }}>
          <EmptyState
            title="Lesson not found"
            description="This chapter could not be loaded from the curriculum archive."
            actionLabel="Go Back"
            onAction={onBack}
          />
        </View>
      </View>
    );
  }

  const hasNotes =
    bundle.noteSections.length > 0 ||
    Boolean(bundle.introduction) ||
    bundle.definitions.length > 0 ||
    bundle.formulas.length > 0 ||
    bundle.diagrams.length > 0;
  const hasNumericals = bundle.numericals.length > 0;
  const hasExercises =
    bundle.mcqs.length > 0 ||
    bundle.writtenQuestions.length > 0 ||
    bundle.activities.length > 0;
  const hasImportant =
    bundle.importantQuestions.length > 0 || bundle.quickRevisionPoints.length > 0;

  const tabs: Array<{ id: ReaderModule; label: string; count?: number }> = [
    { id: 'notes', label: 'Notes' },
    ...(hasNumericals
      ? [{ id: 'numericals' as const, label: 'Numericals', count: bundle.numericals.length }]
      : []),
    ...(hasExercises
      ? [
          {
            id: 'exercises' as const,
            label: 'Exercises',
            count: bundle.mcqs.length + bundle.writtenQuestions.length + bundle.activities.length,
          },
        ]
      : []),
    ...(hasImportant
      ? [
          {
            id: 'important' as const,
            label: 'Important',
            count: bundle.importantQuestions.length || undefined,
          },
        ]
      : []),
  ];

  const cycleTextSize = () => {
    const idx = SIZE_ORDER.indexOf(textSize);
    const next = SIZE_ORDER[(idx + 1) % SIZE_ORDER.length];
    mobileStore.setReadingTextSize(next);
  };

  const handleToggleBookmark = () => {
    mobileStore.toggleBookmark({
      resourceId: chapter.id,
      chapterId: chapter.id,
      subjectId: subject?.id || subjectId,
      grade: subject?.grade || '',
      title: bundle.title,
      subtitle: `${subject ? `Grade ${subject.grade} ${subject.name}` : subjectId} • Ch. ${chapter.number}`,
      type: 'chapter',
    });
  };

  const handleAskAi = () => {
    onAskAiAboutChapter({
      grade: subject?.grade || '12',
      stream: subject?.stream,
      subjectId: subject?.id || subjectId,
      subjectName: subject?.name || 'Subject',
      chapterId: chapter.id,
      chapterTitle: bundle.title,
      lessonExcerpt: mobileStore.getChapterAiContext(chapter.id, subject?.id || subjectId),
    });
  };

  const cleanSubjectName = subject
    ? subject.name.replace(new RegExp(`\\s*\\(Grade\\s*${subject.grade}\\)`, 'i'), '').trim()
    : '';

  return (
    <View style={styles.container}>
      <PageHeader
        eyebrow={
          subject
            ? `Grade ${subject.grade} • ${cleanSubjectName} • Ch. ${chapter.number}`
            : `Chapter ${chapter.number}`
        }
        title={bundle.title}
        onBack={onBack}
        rightSlot={
          <View style={styles.readerHeaderActions}>
            <TouchableOpacity
              onPress={cycleTextSize}
              style={styles.textSizeBtn}
              accessibilityLabel={`Change reading text size, current ${textSize}`}
            >
              <Text style={styles.textSizeBtnLabel}>Aa</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleToggleBookmark}
              style={[styles.toolIconBtn, isSaved && styles.toolIconBtnActive]}
              accessibilityLabel={isSaved ? 'Remove bookmark' : 'Bookmark lesson'}
            >
              <Feather
                name="bookmark"
                size={16}
                color={isSaved ? THEME.colors.textInverse : THEME.colors.primary}
              />
            </TouchableOpacity>
          </View>
        }
      />

      {/* Contextual Action Bar + Module Tabs */}
      <View style={styles.subHeader}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.moduleTabsRow}
        >
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <TouchableOpacity
                key={tab.id}
                onPress={() => {
                  setActiveTab(tab.id);
                  scrollRef.current?.scrollTo({ y: 0, animated: false });
                }}
                style={[styles.moduleTab, active && styles.moduleTabActive]}
              >
                <Text style={[styles.moduleTabText, active && styles.moduleTabTextActive]}>
                  {tab.label}
                  {tab.count ? ` (${tab.count})` : ''}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <View style={styles.contextBar}>
          <TouchableOpacity onPress={handleAskAi} style={styles.askAiBtn} activeOpacity={0.8}>
            <Feather name="message-square" size={14} color={THEME.colors.textInverse} />
            <Text style={styles.askAiBtnText}>Ask AI about this chapter</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => mobileStore.toggleChapterCompleted(chapter.id)}
            style={[styles.doneBtn, isCompleted && styles.doneBtnActive]}
            activeOpacity={0.8}
          >
            <Feather
              name={isCompleted ? 'check-circle' : 'circle'}
              size={14}
              color={isCompleted ? THEME.colors.success : THEME.colors.textSecondary}
            />
            <Text style={[styles.doneBtnText, isCompleted && styles.doneBtnTextActive]}>
              {isCompleted ? 'Completed' : 'Mark Done'}
            </Text>
          </TouchableOpacity>

          {allChapters.length > 1 ? (
            <TouchableOpacity
              onPress={() => setShowContents((v) => !v)}
              style={styles.tocBtn}
              activeOpacity={0.8}
            >
              <Feather name="list" size={14} color={THEME.colors.textPrimary} />
              <Text style={styles.tocBtnText}>Contents</Text>
            </TouchableOpacity>
          ) : null}
        </View>

        {showContents ? (
          <ScrollView style={styles.tocDrawer} nestedScrollEnabled>
            {allChapters.map((c) => {
              const current = c.id === chapterId;
              return (
                <TouchableOpacity
                  key={c.id}
                  onPress={() => {
                    setShowContents(false);
                    onNavigateChapter(subject?.id || subjectId, c.id);
                  }}
                  style={[styles.tocItem, current && styles.tocItemActive]}
                >
                  <Text
                    style={[styles.tocItemText, current && styles.tocItemTextActive]}
                    numberOfLines={1}
                  >
                    Ch. {c.number}: {c.title}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        ) : null}
      </View>

      {/* Main Reading Canvas */}
      <ScrollView
        ref={scrollRef}
        style={styles.readingScroll}
        contentContainerStyle={styles.readingContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Title & Summary */}
        <View style={styles.lessonIntroBlock}>
          <View style={styles.statusRow}>
            <Text style={styles.statusText}>{bundle.statusLabel}</Text>
            <Text style={styles.sizeHint}>Text: {textSize}</Text>
          </View>
          <Text style={styles.lessonTitle}>{bundle.title}</Text>
          {bundle.nepaliTitle ? (
            <Text style={styles.lessonNepaliTitle}>{bundle.nepaliTitle}</Text>
          ) : null}
          {bundle.summary ? (
            <View style={styles.summaryCallout}>
              <Text style={styles.summaryEyebrow}>OVERVIEW</Text>
              <MathRendererMobile content={bundle.summary} fontSize={bodyFontSize - 0.5} />
            </View>
          ) : null}
        </View>

        {/* MODULE 1: NOTES */}
        {activeTab === 'notes' && (
          <View style={styles.moduleBody}>
            {!hasNotes ? (
              <EmptyState
                title="Notes in preparation"
                description="Detailed notes for this chapter are not yet published. Check Numericals, Exercises, or ask the AI Tutor."
              />
            ) : (
              <>
                {bundle.introduction ? (
                  <View style={styles.proseSection}>
                    <Text style={styles.sectionHeading}>Introduction</Text>
                    <MathRendererMobile content={bundle.introduction} fontSize={bodyFontSize} />
                  </View>
                ) : null}

                {bundle.diagrams.map((diag) => (
                  <EducationalFigureCard key={diag.id} diagram={diag} />
                ))}

                {bundle.noteSections.map((sec) => (
                  <View key={sec.id} style={styles.proseSection}>
                    <Text style={styles.sectionHeading}>{sec.title}</Text>
                    {sec.summary ? (
                      <Text style={styles.sectionSummary}>{sec.summary}</Text>
                    ) : null}
                    {sec.learningOutcomes && sec.learningOutcomes.length > 0 ? (
                      <View style={styles.outcomesBox}>
                        <Text style={styles.outcomesTitle}>Learning Outcomes</Text>
                        {sec.learningOutcomes.map((lo, idx) => (
                          <Text key={idx} style={styles.outcomeItem}>
                            • {lo}
                          </Text>
                        ))}
                      </View>
                    ) : null}
                    <MathRendererMobile content={sec.body} fontSize={bodyFontSize} />
                    {sec.callout ? (
                      <View style={styles.calloutBox}>
                        <Text style={styles.calloutTitle}>{sec.callout.title}</Text>
                        <MathRendererMobile
                          content={sec.callout.text}
                          fontSize={bodyFontSize - 1}
                        />
                      </View>
                    ) : null}
                  </View>
                ))}

                {bundle.definitions.length > 0 ? (
                  <View style={styles.proseSection}>
                    <Text style={styles.sectionHeading}>Key Definitions</Text>
                    {bundle.definitions.map((def, idx) => (
                      <View key={idx} style={styles.definitionRow}>
                        <Text style={styles.definitionTerm}>
                          {def.term}
                          {def.nepaliTerm ? ` (${def.nepaliTerm})` : ''}
                        </Text>
                        <MathRendererMobile content={def.definition} fontSize={bodyFontSize - 0.5} />
                      </View>
                    ))}
                  </View>
                ) : null}

                {bundle.formulas.length > 0 ? (
                  <View style={styles.proseSection}>
                    <Text style={styles.sectionHeading}>Essential Formulas</Text>
                    {bundle.formulas.map((f, idx) => (
                      <View key={idx} style={styles.formulaBlock}>
                        <Text style={styles.formulaTitle}>{f.name}</Text>
                        <MathRendererMobile content={f.latex} isBlock fontSize={bodyFontSize} />
                        <MathRendererMobile
                          content={f.explanation}
                          fontSize={bodyFontSize - 1}
                        />
                        {f.units ? (
                          <Text style={styles.formulaUnit}>Units: {f.units}</Text>
                        ) : null}
                      </View>
                    ))}
                  </View>
                ) : null}
              </>
            )}
          </View>
        )}

        {/* MODULE 2: NUMERICALS & WORKED EXAMPLES */}
        {activeTab === 'numericals' && (
          <View style={styles.moduleBody}>
            {bundle.numericals.map((ex, idx) => (
              <View key={ex.id} style={styles.workedBlock}>
                <Text style={styles.workedEyebrow}>WORKED EXAMPLE {idx + 1}</Text>
                <Text style={styles.workedTitle}>{ex.title}</Text>
                {ex.problem ? (
                  <View style={{ marginTop: 6 }}>
                    <MathRendererMobile content={ex.problem} fontSize={bodyFontSize} />
                  </View>
                ) : null}

                {ex.given.length > 0 ? (
                  <View style={styles.subBlock}>
                    <Text style={styles.subBlockLabel}>Given</Text>
                    {ex.given.map((g, gIdx) => (
                      <MathRendererMobile
                        key={gIdx}
                        content={`- ${g}`}
                        fontSize={bodyFontSize - 1}
                      />
                    ))}
                  </View>
                ) : null}

                {ex.formula ? (
                  <View style={styles.subBlock}>
                    <Text style={styles.subBlockLabel}>Formula</Text>
                    <MathRendererMobile content={ex.formula} isBlock fontSize={bodyFontSize} />
                  </View>
                ) : null}

                {ex.steps.length > 0 ? (
                  <View style={styles.subBlock}>
                    <Text style={styles.subBlockLabel}>Solution Steps</Text>
                    {ex.steps.map((st, sIdx) => (
                      <MathRendererMobile key={sIdx} content={st} fontSize={bodyFontSize - 0.5} />
                    ))}
                  </View>
                ) : null}

                {ex.answer ? (
                  <View style={styles.answerCallout}>
                    <Text style={styles.answerCalloutLabel}>Final Answer</Text>
                    <MathRendererMobile content={ex.answer} fontSize={bodyFontSize - 0.5} />
                  </View>
                ) : null}

                {ex.check ? (
                  <View style={styles.checkNote}>
                    <Text style={styles.checkNoteLabel}>Note / Check</Text>
                    <MathRendererMobile content={ex.check} fontSize={bodyFontSize - 1} />
                  </View>
                ) : null}
              </View>
            ))}
          </View>
        )}

        {/* MODULE 3: EXERCISES & PRACTICE */}
        {activeTab === 'exercises' && (
          <View style={styles.moduleBody}>
            {bundle.mcqs.length > 0 ? (
              <View style={styles.proseSection}>
                <Text style={styles.sectionHeading}>
                  Multiple Choice Questions ({bundle.mcqs.length})
                </Text>
                {bundle.mcqs.map((mcq) => (
                  <InteractiveMcqCard
                    key={mcq.id}
                    numberLabel={mcq.numberLabel}
                    question={mcq.question}
                    choices={mcq.choices}
                    acceptedAnswers={mcq.acceptedAnswers}
                    explanation={mcq.explanation}
                    fontSize={bodyFontSize}
                  />
                ))}
              </View>
            ) : null}

            {bundle.writtenQuestions.length > 0 ? (
              <View style={styles.proseSection}>
                <Text style={styles.sectionHeading}>
                  Written Exercises & Solutions ({bundle.writtenQuestions.length})
                </Text>
                {bundle.writtenQuestions.map((wq) => (
                  <View key={wq.id} style={styles.writtenBlock}>
                    <View style={styles.writtenHeader}>
                      <Text style={styles.writtenNumber}>{wq.numberLabel}</Text>
                      {wq.category ? (
                        <Text style={styles.writtenCat}>{wq.category}</Text>
                      ) : null}
                    </View>
                    {wq.title ? <Text style={styles.writtenTitle}>{wq.title}</Text> : null}
                    <MathRendererMobile content={wq.question} fontSize={bodyFontSize} />

                    {wq.given && wq.given.length > 0 ? (
                      <View style={styles.subBlock}>
                        <Text style={styles.subBlockLabel}>Given</Text>
                        {wq.given.map((g, gIdx) => (
                          <MathRendererMobile
                            key={gIdx}
                            content={`- ${g}`}
                            fontSize={bodyFontSize - 1}
                          />
                        ))}
                      </View>
                    ) : null}

                    {wq.formula ? (
                      <MathRendererMobile content={wq.formula} isBlock fontSize={bodyFontSize} />
                    ) : null}

                    {wq.steps && wq.steps.length > 0 ? (
                      <View style={styles.subBlock}>
                        <Text style={styles.subBlockLabel}>Working</Text>
                        {wq.steps.map((st, sIdx) => (
                          <MathRendererMobile key={sIdx} content={st} fontSize={bodyFontSize - 0.5} />
                        ))}
                      </View>
                    ) : null}

                    {wq.answer || wq.result ? (
                      <View style={styles.answerCallout}>
                        <Text style={styles.answerCalloutLabel}>Answer</Text>
                        <MathRendererMobile
                          content={wq.answer || wq.result || ''}
                          fontSize={bodyFontSize - 0.5}
                        />
                      </View>
                    ) : null}

                    {/* Separate visual block for every source subpart (a)–(e) */}
                    {wq.subparts && wq.subparts.length > 0 ? (
                      <View style={styles.subpartsContainer}>
                        {wq.subparts.map((sp, spIdx) => (
                          <View key={spIdx} style={styles.subpartCard}>
                            <Text style={styles.subpartLabel}>Part {sp.label}</Text>
                            <MathRendererMobile
                              content={sp.prompt}
                              fontSize={bodyFontSize - 0.5}
                            />
                            {sp.steps && sp.steps.length > 0 ? (
                              <View style={{ marginTop: 6 }}>
                                {sp.steps.map((st, stIdx) => (
                                  <MathRendererMobile
                                    key={stIdx}
                                    content={st}
                                    fontSize={bodyFontSize - 1}
                                  />
                                ))}
                              </View>
                            ) : null}
                            <View style={styles.subpartAnswer}>
                              <Text style={styles.subpartAnswerLabel}>Solution:</Text>
                              <MathRendererMobile
                                content={sp.answer || sp.result || ''}
                                fontSize={bodyFontSize - 1}
                              />
                            </View>
                          </View>
                        ))}
                      </View>
                    ) : null}

                    {wq.explanation ? (
                      <View style={styles.checkNote}>
                        <Text style={styles.checkNoteLabel}>Note</Text>
                        <MathRendererMobile content={wq.explanation} fontSize={bodyFontSize - 1} />
                      </View>
                    ) : null}
                  </View>
                ))}
              </View>
            ) : null}

            {/* Activities & Interactive Learning separated inside Exercises per AGENTS.md */}
            {bundle.activities.length > 0 ? (
              <View style={styles.proseSection}>
                <Text style={styles.sectionHeading}>
                  Activities & Interactive Learning ({bundle.activities.length})
                </Text>
                {bundle.activities.map((act) => (
                  <View key={act.id} style={styles.activityCard}>
                    <Text style={styles.writtenNumber}>{act.title}</Text>
                    <MathRendererMobile content={act.question} fontSize={bodyFontSize - 0.5} />
                    <View style={styles.answerCallout}>
                      <Text style={styles.answerCalloutLabel}>Discussion / Observation</Text>
                      <MathRendererMobile content={act.answer} fontSize={bodyFontSize - 1} />
                    </View>
                  </View>
                ))}
              </View>
            ) : null}
          </View>
        )}

        {/* MODULE 4: IMPORTANT QUESTIONS & REVISION */}
        {activeTab === 'important' && (
          <View style={styles.moduleBody}>
            {bundle.quickRevisionPoints.length > 0 ? (
              <View style={styles.proseSection}>
                <Text style={styles.sectionHeading}>Quick Revision Points</Text>
                {bundle.quickRevisionPoints.map((pt, idx) => (
                  <MathRendererMobile
                    key={idx}
                    content={`- ${pt}`}
                    fontSize={bodyFontSize - 0.5}
                  />
                ))}
              </View>
            ) : null}

            {bundle.commonMistakes.length > 0 ? (
              <View style={styles.proseSection}>
                <Text style={styles.sectionHeading}>Common Exam Pitfalls</Text>
                {bundle.commonMistakes.map((cm, idx) => (
                  <View key={idx} style={styles.mistakeCard}>
                    <Text style={styles.mistakeLabel}>Avoid: {cm.mistake}</Text>
                    <MathRendererMobile
                      content={`**Correction:** ${cm.correction}`}
                      fontSize={bodyFontSize - 1}
                    />
                    <Text style={styles.mistakeWhy}>{cm.why}</Text>
                  </View>
                ))}
              </View>
            ) : null}

            {bundle.importantQuestions.map((iq, idx) => (
              <View key={iq.id} style={styles.writtenBlock}>
                <View style={styles.writtenHeader}>
                  <Text style={styles.writtenNumber}>Important Question {idx + 1}</Text>
                  {iq.marks ? <Text style={styles.writtenCat}>{iq.marks} Marks</Text> : null}
                </View>
                {iq.title ? <Text style={styles.writtenTitle}>{iq.title}</Text> : null}
                <MathRendererMobile content={iq.question} fontSize={bodyFontSize} />
                <View style={styles.answerCallout}>
                  <Text style={styles.answerCalloutLabel}>Model Answer</Text>
                  <MathRendererMobile content={iq.answer} fontSize={bodyFontSize - 0.5} />
                </View>
                {iq.basis ? <Text style={styles.writtenNote}>Basis: {iq.basis}</Text> : null}
              </View>
            ))}
          </View>
        )}

        {/* Source Attribution & Prev/Next Chapter Footer */}
        <View style={styles.footerBlock}>
          <Text style={styles.sourceLabel}>CURRICULUM SOURCE</Text>
          <Text style={styles.sourceText}>{bundle.sourceCitations.join(' • ')}</Text>

          <View style={styles.prevNextRow}>
            {prevChapter ? (
              <TouchableOpacity
                onPress={() => onNavigateChapter(subject?.id || subjectId, prevChapter.id)}
                style={styles.prevNextBtn}
                activeOpacity={0.8}
              >
                <Feather name="arrow-left" size={14} color={THEME.colors.primary} />
                <Text style={styles.prevNextText} numberOfLines={1}>
                  Ch. {prevChapter.number}: {prevChapter.title}
                </Text>
              </TouchableOpacity>
            ) : (
              <View style={{ flex: 1 }} />
            )}

            {nextChapter ? (
              <TouchableOpacity
                onPress={() => onNavigateChapter(subject?.id || subjectId, nextChapter.id)}
                style={[styles.prevNextBtn, { justifyContent: 'flex-end' }]}
                activeOpacity={0.8}
              >
                <Text style={styles.prevNextText} numberOfLines={1}>
                  Ch. {nextChapter.number}: {nextChapter.title}
                </Text>
                <Feather name="arrow-right" size={14} color={THEME.colors.primary} />
              </TouchableOpacity>
            ) : null}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.canvas,
  },
  readerHeaderActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  toolIconBtn: {
    width: 36,
    height: 36,
    borderRadius: THEME.borderRadius.sm,
    borderWidth: 1,
    borderColor: THEME.colors.primaryBorder,
    backgroundColor: THEME.colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toolIconBtnActive: {
    backgroundColor: THEME.colors.primary,
    borderColor: THEME.colors.primary,
  },
  textSizeBtn: {
    width: 36,
    height: 36,
    borderRadius: THEME.borderRadius.sm,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    backgroundColor: THEME.colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textSizeBtnLabel: {
    fontSize: 13.5,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
  },

  subHeader: {
    backgroundColor: THEME.colors.background,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.borderLight,
    paddingBottom: 10,
  },
  moduleTabsRow: {
    paddingHorizontal: THEME.spacing.screenMargin,
    paddingTop: 10,
    gap: 6,
  },
  moduleTab: {
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: THEME.borderRadius.sm,
    backgroundColor: THEME.colors.canvas,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  moduleTabActive: {
    backgroundColor: THEME.colors.primary,
    borderColor: THEME.colors.primary,
  },
  moduleTabText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: THEME.colors.textSecondary,
  },
  moduleTabTextActive: {
    color: THEME.colors.textInverse,
  },

  contextBar: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: THEME.spacing.screenMargin,
    marginTop: 10,
  },
  askAiBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    height: 34,
    borderRadius: THEME.borderRadius.sm,
    backgroundColor: THEME.colors.primary,
  },
  askAiBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: THEME.colors.textInverse,
  },
  doneBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    height: 34,
    borderRadius: THEME.borderRadius.sm,
    backgroundColor: THEME.colors.canvas,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  doneBtnActive: {
    backgroundColor: THEME.colors.successSoft,
    borderColor: THEME.colors.successBorder,
  },
  doneBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: THEME.colors.textSecondary,
  },
  doneBtnTextActive: {
    color: THEME.colors.success,
    fontWeight: '700',
  },
  tocBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    height: 34,
    borderRadius: THEME.borderRadius.sm,
    backgroundColor: THEME.colors.canvas,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  tocBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: THEME.colors.textPrimary,
  },
  tocDrawer: {
    maxHeight: 190,
    marginHorizontal: THEME.spacing.screenMargin,
    marginTop: 8,
    borderRadius: THEME.borderRadius.sm,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    backgroundColor: THEME.colors.canvas,
  },
  tocItem: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.borderLight,
  },
  tocItemActive: {
    backgroundColor: THEME.colors.primarySoft,
  },
  tocItemText: {
    fontSize: 13,
    color: THEME.colors.textPrimary,
  },
  tocItemTextActive: {
    fontWeight: '700',
    color: THEME.colors.primaryDark,
  },

  readingScroll: {
    flex: 1,
    backgroundColor: THEME.colors.canvas,
  },
  readingContent: {
    paddingHorizontal: THEME.spacing.screenMargin,
    paddingTop: 18,
    paddingBottom: 48,
  },
  lessonIntroBlock: {
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.borderLight,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
    color: THEME.colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 0.7,
  },
  sizeHint: {
    fontSize: 11,
    color: THEME.colors.textMuted,
    textTransform: 'capitalize',
  },
  lessonTitle: {
    fontSize: 22,
    lineHeight: 30,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
  },
  lessonNepaliTitle: {
    fontSize: 14.5,
    lineHeight: 24,
    fontWeight: '600',
    color: THEME.colors.saffronDeep,
    marginTop: 3,
  },
  summaryCallout: {
    marginTop: 12,
    padding: 13,
    borderLeftWidth: 3,
    borderLeftColor: THEME.colors.primary,
    backgroundColor: THEME.colors.background,
    borderRadius: THEME.borderRadius.xs,
  },
  summaryEyebrow: {
    fontSize: 10.5,
    fontWeight: '700',
    color: THEME.colors.primaryDark,
    letterSpacing: 0.7,
    marginBottom: 4,
  },

  moduleBody: {
    paddingTop: 8,
  },
  proseSection: {
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.borderLight,
  },
  sectionHeading: {
    fontSize: 17.5,
    lineHeight: 25,
    fontWeight: '700',
    color: THEME.colors.primaryDark,
    marginBottom: 8,
  },
  sectionSummary: {
    fontSize: 13.5,
    lineHeight: 20,
    color: THEME.colors.textSecondary,
    marginBottom: 8,
  },
  outcomesBox: {
    padding: 11,
    backgroundColor: THEME.colors.background,
    borderWidth: 1,
    borderColor: THEME.colors.borderLight,
    borderRadius: THEME.borderRadius.sm,
    marginBottom: 10,
  },
  outcomesTitle: {
    fontSize: 11.5,
    fontWeight: '700',
    color: THEME.colors.primary,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  outcomeItem: {
    fontSize: 13,
    lineHeight: 19,
    color: THEME.colors.textSecondary,
    marginTop: 2,
  },
  calloutBox: {
    marginTop: 10,
    padding: 12,
    backgroundColor: THEME.colors.saffronSoft,
    borderLeftWidth: 3,
    borderLeftColor: THEME.colors.saffron,
    borderRadius: THEME.borderRadius.xs,
  },
  calloutTitle: {
    fontSize: 12.5,
    fontWeight: '700',
    color: THEME.colors.saffronDeep,
    marginBottom: 4,
  },

  definitionRow: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.borderLight,
  },
  definitionTerm: {
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '700',
    color: THEME.colors.primaryDark,
    marginBottom: 3,
  },

  formulaBlock: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.borderLight,
  },
  formulaTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: THEME.colors.saffronDeep,
  },
  formulaUnit: {
    fontSize: 12,
    color: THEME.colors.textMuted,
    marginTop: 4,
  },

  workedBlock: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.borderLight,
  },
  workedEyebrow: {
    fontSize: 11,
    fontWeight: '700',
    color: THEME.colors.saffronDeep,
    letterSpacing: 0.7,
  },
  workedTitle: {
    fontSize: 16.5,
    lineHeight: 23,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
    marginTop: 2,
  },
  subBlock: {
    marginTop: 10,
  },
  subBlockLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: THEME.colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: 4,
  },
  answerCallout: {
    marginTop: 10,
    padding: 12,
    backgroundColor: THEME.colors.primarySoft,
    borderWidth: 1,
    borderColor: THEME.colors.primaryBorder,
    borderRadius: THEME.borderRadius.sm,
  },
  answerCalloutLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: THEME.colors.primaryDark,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: 4,
  },
  checkNote: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: THEME.colors.borderLight,
  },
  checkNoteLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: THEME.colors.textSecondary,
  },

  writtenBlock: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.borderLight,
  },
  writtenHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  writtenNumber: {
    fontSize: 12,
    fontWeight: '700',
    color: THEME.colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  writtenCat: {
    fontSize: 11.5,
    fontWeight: '600',
    color: THEME.colors.saffronDeep,
  },
  writtenTitle: {
    fontSize: 15.5,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
    marginBottom: 4,
  },
  writtenNote: {
    fontSize: 12,
    lineHeight: 18,
    color: THEME.colors.textMuted,
    marginTop: 8,
  },

  subpartsContainer: {
    marginTop: 10,
    gap: 10,
  },
  subpartCard: {
    padding: 12,
    backgroundColor: THEME.colors.background,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: THEME.borderRadius.sm,
  },
  subpartLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: THEME.colors.primaryDark,
    marginBottom: 4,
  },
  subpartAnswer: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: THEME.colors.borderLight,
  },
  subpartAnswerLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: THEME.colors.saffronDeep,
    marginBottom: 2,
  },

  activityCard: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.borderLight,
  },
  mistakeCard: {
    padding: 12,
    backgroundColor: THEME.colors.errorSoft,
    borderWidth: 1,
    borderColor: THEME.colors.errorBorder,
    borderRadius: THEME.borderRadius.sm,
    marginBottom: 10,
  },
  mistakeLabel: {
    fontSize: 13.5,
    fontWeight: '700',
    color: THEME.colors.error,
    marginBottom: 4,
  },
  mistakeWhy: {
    fontSize: 12.5,
    color: THEME.colors.textSecondary,
    marginTop: 4,
  },

  footerBlock: {
    marginTop: 22,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: THEME.colors.border,
  },
  sourceLabel: {
    fontSize: 10.5,
    fontWeight: '700',
    color: THEME.colors.textMuted,
    letterSpacing: 0.7,
  },
  sourceText: {
    fontSize: 12,
    lineHeight: 18,
    color: THEME.colors.textSecondary,
    marginTop: 3,
  },
  prevNextRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
  },
  prevNextBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 11,
    borderRadius: THEME.borderRadius.sm,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    backgroundColor: THEME.colors.background,
  },
  prevNextText: {
    flex: 1,
    fontSize: 12.5,
    fontWeight: '700',
    color: THEME.colors.primaryDark,
  },
});
