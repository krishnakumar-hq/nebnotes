import React, { useEffect, useRef, useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { THEME } from '../theme';
import { mobileStore } from '../store';
import {
  AiTutorContext,
  AiTutorLanguage,
  AiTutorMessage,
  AiTutorMode,
  askAiStudyCompanion,
} from '../services/aiTutor';
import {
  BrandHeader,
  LoadingState,
  PrimaryButton,
  InteractiveMcqCard,
} from '../components/StudioUI';
import { MathRendererMobile } from '../components/MathRendererMobile';

interface TutorScreenProps {
  initialContext?: AiTutorContext;
  initialMode?: AiTutorMode;
  onOpenSearch?: () => void;
}

const MODES: Array<{ id: AiTutorMode; label: string; placeholder: string }> = [
  {
    id: 'explain',
    label: 'Explain Concept',
    placeholder: 'e.g., Explain continuity at a point in simple language',
  },
  {
    id: 'solve',
    label: 'Solve Step by Step',
    placeholder: 'e.g., A flywheel of mass 50 kg and k = 0.5 m rotates at 600 rpm…',
  },
  {
    id: 'lesson',
    label: 'Understand Lesson',
    placeholder: 'Ask anything about the currently selected chapter…',
  },
  {
    id: 'practice',
    label: 'Practice Questions',
    placeholder: 'Topic to generate NEB-style practice questions for…',
  },
  {
    id: 'quiz',
    label: 'Quiz Me',
    placeholder: 'Topic to quiz yourself with instant feedback…',
  },
  {
    id: 'check_answer',
    label: 'Check My Answer',
    placeholder: 'Enter the question you answered…',
  },
  {
    id: 'simplify',
    label: 'Simplify',
    placeholder: 'Paste a difficult definition or derivation to simplify…',
  },
];

const QUICK_GRADES = ['6', '7', '8', '9', '10', '11', '12'];

export const TutorScreen: React.FC<TutorScreenProps> = ({
  initialContext,
  initialMode,
  onOpenSearch,
}) => {
  const scrollRef = useRef<ScrollView>(null);

  const [mode, setMode] = useState<AiTutorMode>(initialMode || 'explain');
  const [language, setLanguage] = useState<AiTutorLanguage>('en');
  const [selectedGrade, setSelectedGrade] = useState(initialContext?.grade || '12');
  const [selectedSubjectId, setSelectedSubjectId] = useState(
    initialContext?.subjectId || 'g12-sci-physics'
  );
  const [contextChapterTitle, setContextChapterTitle] = useState(
    initialContext?.chapterTitle || ''
  );
  const [contextChapterId, setContextChapterId] = useState(
    initialContext?.chapterId || ''
  );
  const [lessonExcerpt, setLessonExcerpt] = useState(
    initialContext?.lessonExcerpt || ''
  );

  const [prompt, setPrompt] = useState('');
  const [studentAnswer, setStudentAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<AiTutorMessage[]>([]);
  const [lastRequest, setLastRequest] = useState<{
    prompt: string;
    studentAnswer?: string;
  } | null>(null);

  useEffect(() => {
    if (initialContext) {
      if (initialContext.grade) setSelectedGrade(initialContext.grade);
      if (initialContext.subjectId) setSelectedSubjectId(initialContext.subjectId);
      setContextChapterTitle(initialContext.chapterTitle || '');
      setContextChapterId(initialContext.chapterId || '');
      setLessonExcerpt(initialContext.lessonExcerpt || '');
      if (initialContext.chapterId) setMode('lesson');
    }
  }, [initialContext]);

  useEffect(() => {
    if (initialMode) setMode(initialMode);
  }, [initialMode]);

  const subjectsForGrade = mobileStore.getSubjects(selectedGrade as any);
  const activeSubject =
    subjectsForGrade.find((s) => s.id === selectedSubjectId) || subjectsForGrade[0];

  const activeModeConfig = MODES.find((m) => m.id === mode) || MODES[0];

  const submitQuestion = async (overridePrompt?: string, overrideAnswer?: string) => {
    const qText = (overridePrompt ?? prompt).trim();
    if (!qText || loading) return;

    const ansText = (overrideAnswer ?? studentAnswer).trim();

    const userMsg: AiTutorMessage = {
      id: `stu-${Date.now()}`,
      role: 'student',
      mode,
      language,
      text:
        mode === 'check_answer' && ansText
          ? `${qText}\n\nMy Answer: ${ansText}`
          : qText,
      createdAt: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setLastRequest({ prompt: qText, studentAnswer: ansText || undefined });
    if (!overridePrompt) {
      setPrompt('');
      setStudentAnswer('');
    }
    setLoading(true);

    const reply = await askAiStudyCompanion({
      prompt: qText,
      mode,
      language,
      studentAnswer: ansText || undefined,
      context: {
        grade: selectedGrade,
        stream: activeSubject?.stream,
        subjectId: activeSubject?.id,
        subjectName: activeSubject?.name,
        chapterId: contextChapterId || undefined,
        chapterTitle: contextChapterTitle || undefined,
        lessonExcerpt: lessonExcerpt || undefined,
      },
    });

    setMessages((prev) => [...prev, reply]);
    setLoading(false);
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: false }), 50);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <BrandHeader
        subtitle="AI Study Companion"
        onPressSearch={onOpenSearch}
        rightActionLabel={messages.length > 0 ? 'New Chat' : undefined}
        onPressRightAction={
          messages.length > 0
            ? () => {
                setMessages([]);
                setLastRequest(null);
              }
            : undefined
        }
      />

      <ScrollView
        ref={scrollRef}
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Active Study Context Panel */}
        <View style={styles.contextPanel}>
          <View style={styles.contextTopRow}>
            <Text style={styles.contextEyebrow}>STUDY CONTEXT</Text>
            <View style={styles.langToggle}>
              <TouchableOpacity
                onPress={() => setLanguage('en')}
                style={[styles.langBtn, language === 'en' && styles.langBtnActive]}
              >
                <Text
                  style={[
                    styles.langBtnText,
                    language === 'en' && styles.langBtnTextActive,
                  ]}
                >
                  English
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setLanguage('ne')}
                style={[styles.langBtn, language === 'ne' && styles.langBtnActive]}
              >
                <Text
                  style={[
                    styles.langBtnText,
                    language === 'ne' && styles.langBtnTextActive,
                  ]}
                >
                  नेपाली
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {contextChapterTitle ? (
            <View style={styles.chapterContextBanner}>
              <Feather name="book-open" size={14} color={THEME.colors.primaryDark} />
              <Text style={styles.chapterContextText} numberOfLines={2}>
                Grade {selectedGrade} •{' '}
                {(activeSubject?.name || '').replace(
                  new RegExp(`\\s*\\(Grade\\s*${selectedGrade}\\)`, 'i'),
                  ''
                )}{' '}
                • {contextChapterTitle}
              </Text>
              <TouchableOpacity
                onPress={() => {
                  setContextChapterId('');
                  setContextChapterTitle('');
                  setLessonExcerpt('');
                }}
                accessibilityLabel="Clear chapter context"
              >
                <Feather name="x" size={15} color={THEME.colors.textMuted} />
              </TouchableOpacity>
            </View>
          ) : null}

          {/* Grade selector row */}
          <View style={styles.chipWrapGrid}>
            {QUICK_GRADES.map((g) => {
              const active = selectedGrade === g;
              return (
                <TouchableOpacity
                  key={g}
                  onPress={() => {
                    setSelectedGrade(g);
                    const firstSub = mobileStore.getSubjects(g as any)[0];
                    if (firstSub) setSelectedSubjectId(firstSub.id);
                    setContextChapterId('');
                    setContextChapterTitle('');
                    setLessonExcerpt('');
                  }}
                  style={[styles.smallChip, active && styles.smallChipActive]}
                >
                  <Text style={[styles.smallChipText, active && styles.smallChipTextActive]}>
                    Class {g}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Subject selector row */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipStrip}
          >
            {[
              ...(activeSubject ? [activeSubject] : []),
              ...subjectsForGrade.filter((s) => s.id !== activeSubject?.id),
            ]
              .slice(0, 8)
              .map((sub) => {
                const active = activeSubject?.id === sub.id;
                const cleanSub = sub.name.replace(new RegExp(`\\s*\\(Grade\\s*${selectedGrade}\\)`, 'i'), '').trim();
                return (
                  <TouchableOpacity
                    key={sub.id}
                    onPress={() => {
                      setSelectedSubjectId(sub.id);
                      setContextChapterId('');
                      setContextChapterTitle('');
                      setLessonExcerpt('');
                    }}
                    style={[styles.smallChip, active && styles.smallChipSaffron]}
                  >
                    <Text
                      style={[
                        styles.smallChipText,
                        active && styles.smallChipSaffronText,
                      ]}
                    >
                      {cleanSub}
                    </Text>
                  </TouchableOpacity>
                );
              })}
          </ScrollView>
        </View>

        {/* Action Mode Selector */}
        <View style={styles.modesWrap}>
          <Text style={styles.modesHeading}>How would you like help?</Text>
          <View style={styles.modesGrid}>
            {MODES.map((m) => {
              const active = mode === m.id;
              return (
                <TouchableOpacity
                  key={m.id}
                  onPress={() => setMode(m.id)}
                  style={[styles.modePill, active && styles.modePillActive]}
                >
                  <Text style={[styles.modePillText, active && styles.modePillTextActive]}>
                    {m.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Empty welcome / starter prompts when conversation is empty */}
        {messages.length === 0 ? (
          <View style={styles.introCard}>
            <Text style={styles.introTitle}>NEB Notes AI Study Companion</Text>
            <Text style={styles.introBody}>
              Ask conceptual questions, request step-by-step numerical working, generate practice questions, or check your own answer. Requests are routed securely through the NEB Notes Nepal server endpoint and grounded in CDC/NEB materials where available.
            </Text>
            <Text style={styles.starterLabel}>EXAMPLE PROMPTS</Text>
            {[
              'Explain rotational kinetic energy and rolling acceleration on an incline.',
              'Solve step by step: A solid cylinder rolls down a 30° incline without slipping.',
              'Explain continuity at a point in simple language.',
            ].map((sample, idx) => (
              <TouchableOpacity
                key={idx}
                onPress={() => setPrompt(sample)}
                style={styles.samplePromptRow}
                activeOpacity={0.75}
              >
                <Feather name="corner-down-right" size={14} color={THEME.colors.primary} />
                <Text style={styles.samplePromptText}>{sample}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <View style={styles.conversationList}>
            {messages.map((msg) =>
              msg.role === 'student' ? (
                <View key={msg.id} style={styles.studentBubble}>
                  <Text style={styles.studentRoleLabel}>YOU • {msg.mode.toUpperCase()}</Text>
                  <Text style={styles.studentText}>{msg.text}</Text>
                </View>
              ) : (
                <AssistantMessageBlock
                  key={msg.id}
                  message={msg}
                  onRetry={
                    lastRequest
                      ? () => submitQuestion(lastRequest.prompt, lastRequest.studentAnswer)
                      : undefined
                  }
                />
              )
            )}
          </View>
        )}

        {loading ? (
          <View style={{ paddingHorizontal: THEME.spacing.screenMargin, marginTop: 12 }}>
            <LoadingState label="Contacting NEB Notes AI Tutor…" />
          </View>
        ) : null}
      </ScrollView>

      {/* Composer Input Bar */}
      <View style={styles.composer}>
        <TextInput
          value={prompt}
          onChangeText={setPrompt}
          placeholder={activeModeConfig.placeholder}
          placeholderTextColor={THEME.colors.textMuted}
          multiline
          maxLength={480}
          style={styles.composerInput}
        />

        {mode === 'check_answer' ? (
          <TextInput
            value={studentAnswer}
            onChangeText={setStudentAnswer}
            placeholder="Paste your answer to check…"
            placeholderTextColor={THEME.colors.textMuted}
            multiline
            maxLength={480}
            style={[styles.composerInput, { minHeight: 54, marginTop: 6 }]}
          />
        ) : null}

        <View style={styles.composerFooter}>
          <Text style={styles.charCount}>{prompt.length}/480</Text>
          <PrimaryButton
            label={loading ? 'Sending…' : 'Ask Tutor'}
            icon="send"
            disabled={loading || !prompt.trim()}
            onPress={() => submitQuestion()}
            style={{ minHeight: 40, paddingHorizontal: 16 }}
          />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

const AssistantMessageBlock: React.FC<{
  message: AiTutorMessage;
  onRetry?: () => void;
}> = ({ message, onRetry }) => {
  const s = message.structured;
  const isConfigMissing = message.sourceKind === 'config_missing';
  const isNetworkError = message.sourceKind === 'network_error';

  return (
    <View style={styles.assistantBlock}>
      <View style={styles.assistantHeader}>
        <Text style={styles.assistantBadge}>
          {message.sourceKind === 'live_ai'
            ? 'LIVE AI TUTOR'
            : message.sourceKind === 'curated_repo'
              ? 'CURRICULUM DATABASE'
              : isConfigMissing
                ? 'SERVER AI KEY REQUIRED'
                : 'CONNECTION ISSUE'}
        </Text>
        {message.sourceCitation ? (
          <Text style={styles.citationPill} numberOfLines={1}>
            {message.sourceCitation}
          </Text>
        ) : null}
      </View>

      {(isConfigMissing || isNetworkError) && (
        <View style={styles.noticeBanner}>
          <Text style={styles.noticeTitle}>
            {isConfigMissing
              ? 'Live Generative AI Not Yet Configured on Server'
              : 'Network or Server Error'}
          </Text>
          <Text style={styles.noticeBody}>{message.text}</Text>
          {isNetworkError && onRetry ? (
            <TouchableOpacity onPress={onRetry} style={styles.retryLink}>
              <Text style={styles.retryLinkText}>Retry Request</Text>
            </TouchableOpacity>
          ) : null}
        </View>
      )}

      {s ? (
        <View style={styles.structuredWrap}>
          {s.identifiedTopic ? (
            <Text style={styles.topicHeading}>{s.identifiedTopic}</Text>
          ) : null}

          {s.conceptOrLaw ? (
            <View style={styles.structSection}>
              <Text style={styles.structLabel}>GOVERNING PRINCIPLE</Text>
              <MathRendererMobile content={s.conceptOrLaw} fontSize={14.5} />
            </View>
          ) : null}

          {s.givenData && s.givenData.length > 0 ? (
            <View style={styles.structSection}>
              <Text style={styles.structLabel}>GIVEN DATA</Text>
              {s.givenData.map((g, idx) => (
                <MathRendererMobile key={idx} content={`- ${g}`} fontSize={14} />
              ))}
            </View>
          ) : null}

          {s.relevantFormula ? (
            <View style={styles.structSection}>
              <Text style={styles.structLabel}>FORMULA</Text>
              <MathRendererMobile content={s.relevantFormula} isBlock fontSize={15} />
            </View>
          ) : null}

          {s.steps && s.steps.length > 0 ? (
            <View style={styles.structSection}>
              <Text style={styles.structLabel}>STEP-BY-STEP EXPLANATION</Text>
              {s.steps.map((st, idx) => (
                <MathRendererMobile key={idx} content={st} fontSize={14.5} />
              ))}
            </View>
          ) : null}

          {s.answerFeedback ? (
            <View style={styles.feedbackBox}>
              <Text style={styles.structLabel}>ANSWER EVALUATION</Text>
              <MathRendererMobile content={s.answerFeedback} fontSize={14.5} />
            </View>
          ) : null}

          {s.finalAnswer ? (
            <View style={styles.finalBox}>
              <Text style={styles.finalLabel}>SUMMARY / FINAL RESULT</Text>
              <MathRendererMobile content={s.finalAnswer} fontSize={14.5} />
              {s.unit ? <Text style={styles.unitLabel}>Unit: {s.unit}</Text> : null}
            </View>
          ) : null}

          {s.practiceQuestions && s.practiceQuestions.length > 0 ? (
            <View style={styles.structSection}>
              <Text style={styles.structLabel}>PRACTICE QUESTIONS</Text>
              {s.practiceQuestions.map((pq, idx) => (
                <MathRendererMobile key={idx} content={`${idx + 1}. ${pq}`} fontSize={14} />
              ))}
            </View>
          ) : null}

          {s.quizItems && s.quizItems.length > 0 ? (
            <View style={styles.structSection}>
              <Text style={styles.structLabel}>INTERACTIVE CHECK</Text>
              {s.quizItems.map((qi, idx) => (
                <InteractiveMcqCard
                  key={idx}
                  numberLabel={`Quiz ${idx + 1}`}
                  question={qi.question}
                  choices={qi.options}
                  acceptedAnswers={[qi.correctIndex]}
                  explanation={qi.explanation}
                  fontSize={14.5}
                />
              ))}
            </View>
          ) : null}

          {s.explanationNote ? (
            <Text style={styles.examTip}>Tip: {s.explanationNote}</Text>
          ) : null}
        </View>
      ) : !isConfigMissing && !isNetworkError ? (
        <MathRendererMobile content={message.text} fontSize={14.5} />
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  contextPanel: {
    paddingHorizontal: THEME.spacing.screenMargin,
    paddingVertical: 12,
    backgroundColor: THEME.colors.canvas,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.borderLight,
    gap: 8,
  },
  contextTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  contextEyebrow: {
    fontSize: 10.5,
    fontWeight: '700',
    color: THEME.colors.textMuted,
    letterSpacing: 0.8,
  },
  langToggle: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: THEME.borderRadius.xs,
    overflow: 'hidden',
  },
  langBtn: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    backgroundColor: THEME.colors.background,
  },
  langBtnActive: {
    backgroundColor: THEME.colors.primary,
  },
  langBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: THEME.colors.textSecondary,
  },
  langBtnTextActive: {
    color: THEME.colors.textInverse,
    fontWeight: '700',
  },
  chapterContextBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 9,
    borderRadius: THEME.borderRadius.sm,
    backgroundColor: THEME.colors.primarySoft,
    borderWidth: 1,
    borderColor: THEME.colors.primaryBorder,
  },
  chapterContextText: {
    flex: 1,
    fontSize: 12.5,
    fontWeight: '600',
    color: THEME.colors.primaryDark,
  },
  chipWrapGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  chipStrip: {
    gap: 6,
  },
  smallChip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: THEME.borderRadius.xs,
    backgroundColor: THEME.colors.background,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  smallChipActive: {
    backgroundColor: THEME.colors.primary,
    borderColor: THEME.colors.primary,
  },
  smallChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: THEME.colors.textSecondary,
  },
  smallChipTextActive: {
    color: THEME.colors.textInverse,
    fontWeight: '700',
  },
  smallChipSaffron: {
    backgroundColor: THEME.colors.saffronSoft,
    borderColor: THEME.colors.saffron,
  },
  smallChipSaffronText: {
    color: THEME.colors.saffronDeep,
    fontWeight: '700',
  },

  modesWrap: {
    paddingTop: 12,
    paddingBottom: 6,
  },
  modesHeading: {
    paddingHorizontal: THEME.spacing.screenMargin,
    fontSize: 12,
    fontWeight: '700',
    color: THEME.colors.textSecondary,
    marginBottom: 8,
  },
  modesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: THEME.spacing.screenMargin,
    gap: 6,
  },
  modePill: {
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: THEME.borderRadius.sm,
    backgroundColor: THEME.colors.canvas,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  modePillActive: {
    backgroundColor: THEME.colors.primary,
    borderColor: THEME.colors.primary,
  },
  modePillText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: THEME.colors.textPrimary,
  },
  modePillTextActive: {
    color: THEME.colors.textInverse,
    fontWeight: '700',
  },

  introCard: {
    margin: THEME.spacing.screenMargin,
    padding: 16,
    backgroundColor: THEME.colors.canvas,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: THEME.borderRadius.md,
  },
  introTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
  },
  introBody: {
    fontSize: 13.5,
    lineHeight: 20,
    color: THEME.colors.textSecondary,
    marginTop: 6,
  },
  starterLabel: {
    fontSize: 10.5,
    fontWeight: '700',
    color: THEME.colors.saffronDeep,
    letterSpacing: 0.7,
    marginTop: 14,
    marginBottom: 6,
  },
  samplePromptRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    paddingVertical: 9,
    borderTopWidth: 1,
    borderTopColor: THEME.colors.borderLight,
  },
  samplePromptText: {
    flex: 1,
    fontSize: 13.5,
    lineHeight: 19,
    color: THEME.colors.primaryDark,
    fontWeight: '600',
  },

  conversationList: {
    paddingHorizontal: THEME.spacing.screenMargin,
    paddingTop: 8,
    gap: 14,
  },
  studentBubble: {
    alignSelf: 'flex-end',
    maxWidth: '90%',
    padding: 13,
    backgroundColor: THEME.colors.primary,
    borderRadius: THEME.borderRadius.md,
  },
  studentRoleLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#CFE8D3',
    letterSpacing: 0.6,
    marginBottom: 3,
  },
  studentText: {
    fontSize: 14.5,
    lineHeight: 21,
    color: THEME.colors.textInverse,
  },

  assistantBlock: {
    padding: 15,
    backgroundColor: THEME.colors.canvas,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: THEME.borderRadius.md,
  },
  assistantHeader: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  assistantBadge: {
    fontSize: 10.5,
    fontWeight: '700',
    color: THEME.colors.primaryDark,
    backgroundColor: THEME.colors.primarySoft,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: THEME.borderRadius.xs,
    letterSpacing: 0.5,
  },
  citationPill: {
    fontSize: 11.5,
    fontWeight: '600',
    color: THEME.colors.saffronDeep,
    flexShrink: 1,
  },
  noticeBanner: {
    padding: 12,
    backgroundColor: THEME.colors.warningSoft,
    borderWidth: 1,
    borderColor: THEME.colors.warningBorder,
    borderRadius: THEME.borderRadius.sm,
    marginBottom: 10,
  },
  noticeTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: THEME.colors.warning,
  },
  noticeBody: {
    fontSize: 12.5,
    lineHeight: 19,
    color: THEME.colors.textPrimary,
    marginTop: 4,
  },
  retryLink: {
    alignSelf: 'flex-start',
    marginTop: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: THEME.borderRadius.xs,
    backgroundColor: THEME.colors.canvas,
    borderWidth: 1,
    borderColor: THEME.colors.warningBorder,
  },
  retryLinkText: {
    fontSize: 12,
    fontWeight: '700',
    color: THEME.colors.warning,
  },

  structuredWrap: {
    gap: 10,
  },
  topicHeading: {
    fontSize: 16.5,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
  },
  structSection: {
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: THEME.colors.borderLight,
  },
  structLabel: {
    fontSize: 10.5,
    fontWeight: '700',
    color: THEME.colors.textMuted,
    letterSpacing: 0.7,
    marginBottom: 4,
  },
  feedbackBox: {
    padding: 11,
    backgroundColor: THEME.colors.saffronSoft,
    borderWidth: 1,
    borderColor: THEME.colors.saffronBorder,
    borderRadius: THEME.borderRadius.sm,
  },
  finalBox: {
    padding: 12,
    backgroundColor: THEME.colors.primarySoft,
    borderWidth: 1,
    borderColor: THEME.colors.primaryBorder,
    borderRadius: THEME.borderRadius.sm,
  },
  finalLabel: {
    fontSize: 10.5,
    fontWeight: '700',
    color: THEME.colors.primaryDark,
    letterSpacing: 0.7,
    marginBottom: 4,
  },
  unitLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: THEME.colors.primaryDark,
    marginTop: 4,
  },
  examTip: {
    fontSize: 12.5,
    lineHeight: 19,
    color: THEME.colors.textSecondary,
  },

  composer: {
    paddingHorizontal: THEME.spacing.screenMargin,
    paddingTop: 10,
    paddingBottom: 10,
    backgroundColor: THEME.colors.canvas,
    borderTopWidth: 1,
    borderTopColor: THEME.colors.border,
  },
  composerInput: {
    backgroundColor: THEME.colors.background,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: THEME.borderRadius.sm,
    paddingHorizontal: 12,
    paddingVertical: 10,
    minHeight: 62,
    maxHeight: 120,
    fontSize: 14.5,
    color: THEME.colors.textPrimary,
    textAlignVertical: 'top',
  },
  composerFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  charCount: {
    fontSize: 11.5,
    color: THEME.colors.textMuted,
  },
});
