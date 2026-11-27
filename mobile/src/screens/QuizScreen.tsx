import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { THEME } from '../theme';
import { mobileStore } from '../store';
import { PageHeader, InteractiveMcqCard, EmptyState } from '../components/StudioUI';
import { MathRendererMobile } from '../components/MathRendererMobile';

interface QuizScreenProps {
  onBack: () => void;
}

export const QuizScreen: React.FC<QuizScreenProps> = ({ onBack }) => {
  const [mode, setMode] = useState<'quiz' | 'flashcards'>('quiz');
  const [fcIndex, setFcIndex] = useState(0);
  const [fcFlipped, setFcFlipped] = useState(false);

  const mcqQuestions = mobileStore
    .getQuestions()
    .filter((q) => q.type === 'mcq' && q.options && q.options.length > 0)
    .slice(0, 15);
  const flashcards = mobileStore.getFlashcards();
  const currentFc = flashcards[fcIndex];

  return (
    <View style={styles.container}>
      <PageHeader
        eyebrow="ACTIVE PRACTICE"
        title="Quiz & Flashcards"
        onBack={onBack}
      />
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.modeTabs}>
          <TouchableOpacity
            onPress={() => setMode('quiz')}
            style={[styles.modeTab, mode === 'quiz' && styles.modeTabActive]}
          >
            <Text style={[styles.modeTabText, mode === 'quiz' && styles.modeTabTextActive]}>
              Practice MCQs ({mcqQuestions.length})
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setMode('flashcards')}
            style={[styles.modeTab, mode === 'flashcards' && styles.modeTabActive]}
          >
            <Text
              style={[
                styles.modeTabText,
                mode === 'flashcards' && styles.modeTabTextActive,
              ]}
            >
              Flashcards ({flashcards.length})
            </Text>
          </TouchableOpacity>
        </View>

        {mode === 'quiz' ? (
          mcqQuestions.length === 0 ? (
            <EmptyState
              title="No quiz questions available"
              description="Open any chapter in Explore to practice chapter-specific MCQs."
            />
          ) : (
            <View style={styles.card}>
              {mcqQuestions.map((q, idx) => {
                const correctIdx =
                  q.options?.findIndex((o) => o.key === q.correctOptionKey) ?? 0;
                return (
                  <InteractiveMcqCard
                    key={q.id}
                    numberLabel={`Question ${idx + 1}`}
                    question={q.questionText}
                    choices={q.options?.map((o) => o.text) || []}
                    acceptedAnswers={[correctIdx >= 0 ? correctIdx : 0]}
                    explanation={q.mcqExplanation || q.finalAnswer}
                  />
                );
              })}
            </View>
          )
        ) : currentFc ? (
          <View style={styles.card}>
            <View style={styles.fcHeader}>
              <Text style={styles.fcCategory}>{currentFc.category.toUpperCase()}</Text>
              <Text style={styles.fcCounter}>
                Card {fcIndex + 1} of {flashcards.length}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.fcBody}
              onPress={() => setFcFlipped((f) => !f)}
              activeOpacity={0.85}
            >
              <Text style={styles.fcInstruction}>
                {fcFlipped ? 'ANSWER' : 'TAP TO REVEAL ANSWER'}
              </Text>
              <MathRendererMobile
                content={fcFlipped ? currentFc.back : currentFc.front}
                fontSize={16}
              />
              {!fcFlipped && currentFc.hint ? (
                <Text style={styles.hintText}>Hint: {currentFc.hint}</Text>
              ) : null}
            </TouchableOpacity>

            <View style={styles.fcNavRow}>
              <TouchableOpacity
                style={styles.fcFlipBtn}
                onPress={() => setFcFlipped((f) => !f)}
              >
                <Text style={styles.fcFlipBtnText}>
                  {fcFlipped ? 'Show Prompt' : 'Reveal Answer'}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.fcNextBtn}
                onPress={() => {
                  setFcFlipped(false);
                  setFcIndex((i) => (i + 1) % flashcards.length);
                }}
              >
                <Text style={styles.fcNextBtnText}>Next Card</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : null}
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
    padding: THEME.spacing.screenMargin,
    paddingBottom: 40,
  },
  modeTabs: {
    flexDirection: 'row',
    backgroundColor: THEME.colors.surfaceMuted,
    padding: 4,
    borderRadius: THEME.borderRadius.sm,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    marginBottom: 16,
  },
  modeTab: {
    flex: 1,
    paddingVertical: 9,
    alignItems: 'center',
    borderRadius: THEME.borderRadius.xs,
  },
  modeTabActive: {
    backgroundColor: THEME.colors.primary,
  },
  modeTabText: {
    fontSize: 13,
    fontWeight: '600',
    color: THEME.colors.textSecondary,
  },
  modeTabTextActive: {
    color: THEME.colors.textInverse,
    fontWeight: '700',
  },
  card: {
    backgroundColor: THEME.colors.canvas,
    borderRadius: THEME.borderRadius.md,
    padding: 16,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  fcHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  fcCategory: {
    fontSize: 11,
    fontWeight: '700',
    color: THEME.colors.primary,
  },
  fcCounter: {
    fontSize: 12,
    color: THEME.colors.textMuted,
    fontWeight: '600',
  },
  fcBody: {
    backgroundColor: THEME.colors.background,
    borderRadius: THEME.borderRadius.sm,
    padding: 20,
    minHeight: 170,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  fcInstruction: {
    fontSize: 10.5,
    fontWeight: '700',
    color: THEME.colors.saffronDeep,
    letterSpacing: 0.7,
    marginBottom: 10,
  },
  hintText: {
    fontSize: 12,
    color: THEME.colors.textMuted,
    marginTop: 12,
    textAlign: 'center',
  },
  fcNavRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 14,
  },
  fcFlipBtn: {
    flex: 1,
    height: 42,
    backgroundColor: THEME.colors.background,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: THEME.borderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fcFlipBtnText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
  },
  fcNextBtn: {
    flex: 1,
    height: 42,
    backgroundColor: THEME.colors.primary,
    borderRadius: THEME.borderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fcNextBtnText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: THEME.colors.textInverse,
  },
});
