import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { THEME } from '../theme';
import { mobileStore } from '../store';
import { trackMobileMcqAttempt } from '../lib/analytics';

export const QuizScreen: React.FC = () => {
  const [mode, setMode] = useState<'quiz' | 'flashcards'>('quiz');
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [fcIndex, setFcIndex] = useState(0);
  const [fcFlipped, setFcFlipped] = useState(false);
  const questionStartRef = useRef<number>(Date.now());

  const questions = mobileStore.getQuestions().filter((q) => q.type === 'mcq' && q.options);
  const currentQ = questions[0];

  const flashcards = mobileStore.getFlashcards();
  const currentFc = flashcards[fcIndex];

  const handleSelectOption = (key: string) => {
    if (answered || !currentQ) return;
    setSelectedOption(key);
    setAnswered(true);
    if (key === currentQ.correctOptionKey) {
      setScore((s) => s + 1);
    }
    void trackMobileMcqAttempt({
      questionId: currentQ.id,
      selectedOption: key,
      timeTakenMs: Date.now() - questionStartRef.current,
      subjectId: currentQ.subjectId,
      chapterId: currentQ.chapterId,
      grade: currentQ.grade,
      topicTitle: currentQ.topicTitle,
    });
  };

  const handleNextFc = () => {
    setFcFlipped(false);
    setFcIndex((prev) => (prev + 1) % flashcards.length);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Mode Switcher */}
      <View style={styles.modeTabs}>
        <TouchableOpacity
          onPress={() => setMode('quiz')}
          style={[styles.modeTab, mode === 'quiz' && styles.modeTabActive]}
        >
          <Text style={[styles.modeTabText, mode === 'quiz' && styles.modeTabTextActive]}>
            Practice Quiz
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setMode('flashcards')}
          style={[styles.modeTab, mode === 'flashcards' && styles.modeTabActive]}
        >
          <Text style={[styles.modeTabText, mode === 'flashcards' && styles.modeTabTextActive]}>
            Flashcard Deck ({flashcards.length})
          </Text>
        </TouchableOpacity>
      </View>

      {/* MODE 1: PRACTICE QUIZ */}
      {mode === 'quiz' && (
        <View style={styles.card}>
          <View style={styles.quizHeader}>
            <Text style={styles.quizTag}>MCQ Practice • 1 Mark</Text>
            <Text style={styles.scoreText}>Score: {score}</Text>
          </View>

          {currentQ ? (
            <>
              <Text style={styles.questionText}>
                {currentQ.questionText.replace(/\$/g, '')}
              </Text>

              {/* Options */}
              <View style={styles.optionsList}>
                {currentQ.options?.map((opt) => {
                  const isSelected = selectedOption === opt.key;
                  const isCorrect = opt.key === currentQ.correctOptionKey;

                  let optStyle: any = styles.optionItem;
                  let optTextStyle: any = styles.optionItemText;

                  if (answered) {
                    if (isCorrect) {
                      optStyle = [styles.optionItem, styles.optionCorrect];
                      optTextStyle = [styles.optionItemText, styles.optionTextCorrect];
                    } else if (isSelected) {
                      optStyle = [styles.optionItem, styles.optionWrong];
                      optTextStyle = [styles.optionItemText, styles.optionTextWrong];
                    }
                  }

                  return (
                    <TouchableOpacity
                      key={opt.key}
                      disabled={answered}
                      onPress={() => handleSelectOption(opt.key)}
                      style={optStyle}
                      activeOpacity={0.7}
                    >
                      <View style={styles.keyBadge}>
                        <Text style={styles.keyBadgeText}>{opt.key}</Text>
                      </View>
                      <Text style={optTextStyle}>{opt.text.replace(/\$/g, '')}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              {/* Explanation after answering */}
              {answered && (
                <View style={styles.explanationBox}>
                  <Text style={styles.explanationTitle}>✓ Conceptual Reason:</Text>
                  <Text style={styles.explanationText}>
                    {currentQ.mcqExplanation?.replace(/\$/g, '') || currentQ.finalAnswer}
                  </Text>
                </View>
              )}
            </>
          ) : (
            <Text style={styles.emptyText}>No quiz items available.</Text>
          )}
        </View>
      )}

      {/* MODE 2: ACTIVE RECALL FLASHCARDS */}
      {mode === 'flashcards' && currentFc && (
        <View style={styles.card}>
          <View style={styles.fcHeader}>
            <Text style={styles.fcCategory}>{currentFc.category.toUpperCase()}</Text>
            <Text style={styles.fcCounter}>
              Card {fcIndex + 1} of {flashcards.length}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.fcBody}
            onPress={() => setFcFlipped(!fcFlipped)}
            activeOpacity={0.9}
          >
            <Text style={styles.fcInstruction}>
              {fcFlipped ? 'REVEALED ANSWER' : 'TAP CARD TO FLIP'}
            </Text>
            <Text style={styles.fcText}>
              {fcFlipped
                ? currentFc.back.replace(/\$/g, '')
                : currentFc.front.replace(/\$/g, '')}
            </Text>
            {!fcFlipped && currentFc.hint && (
              <Text style={styles.hintText}>💡 Hint: {currentFc.hint}</Text>
            )}
          </TouchableOpacity>

          <View style={styles.fcNavRow}>
            <TouchableOpacity
              style={styles.fcFlipBtn}
              onPress={() => setFcFlipped(!fcFlipped)}
            >
              <Text style={styles.fcFlipBtnText}>
                {fcFlipped ? 'Show Question' : 'Flip to Answer'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.fcNextBtn} onPress={handleNextFc}>
              <Text style={styles.fcNextBtnText}>Next Card ›</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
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
  modeTabs: {
    flexDirection: 'row',
    backgroundColor: THEME.colors.borderLight,
    padding: 4,
    borderRadius: THEME.borderRadius.md,
    marginBottom: 16,
  },
  modeTab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: THEME.borderRadius.sm,
  },
  modeTabActive: {
    backgroundColor: THEME.colors.card,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  modeTabText: {
    fontSize: THEME.typography.sizes.xs,
    fontWeight: '600',
    color: THEME.colors.textSecondary,
  },
  modeTabTextActive: {
    color: THEME.colors.teal,
    fontWeight: '700',
  },
  card: {
    backgroundColor: THEME.colors.card,
    borderRadius: THEME.borderRadius.lg,
    padding: 18,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  quizHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  quizTag: {
    fontSize: 10,
    fontWeight: '800',
    color: THEME.colors.teal,
    textTransform: 'uppercase',
  },
  scoreText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: THEME.colors.textPrimary,
  },
  questionText: {
    fontSize: THEME.typography.sizes.base,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
    lineHeight: 22,
    marginBottom: 16,
  },
  optionsList: {
    gap: 8,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: THEME.borderRadius.md,
    backgroundColor: THEME.colors.borderLight,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  optionCorrect: {
    backgroundColor: THEME.colors.emeraldSoft,
    borderColor: THEME.colors.emerald,
  },
  optionWrong: {
    backgroundColor: THEME.colors.coralSoft,
    borderColor: THEME.colors.coral,
  },
  keyBadge: {
    width: 24,
    height: 24,
    borderRadius: 6,
    backgroundColor: '#FFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  keyBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
  },
  optionItemText: {
    fontSize: THEME.typography.sizes.xs,
    color: THEME.colors.textPrimary,
    flex: 1,
  },
  optionTextCorrect: {
    fontWeight: '700',
    color: THEME.colors.emerald,
  },
  optionTextWrong: {
    color: THEME.colors.coral,
  },
  explanationBox: {
    marginTop: 14,
    backgroundColor: THEME.colors.tealSoft,
    padding: 12,
    borderRadius: THEME.borderRadius.md,
    borderLeftWidth: 3,
    borderLeftColor: THEME.colors.teal,
  },
  explanationTitle: {
    fontSize: 11,
    fontWeight: '800',
    color: THEME.colors.tealDark,
    marginBottom: 2,
  },
  explanationText: {
    fontSize: 11,
    color: THEME.colors.textSecondary,
    lineHeight: 16,
  },
  emptyText: {
    fontSize: THEME.typography.sizes.xs,
    color: THEME.colors.textMuted,
  },
  fcHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  fcCategory: {
    fontSize: 10,
    fontWeight: '800',
    color: THEME.colors.teal,
  },
  fcCounter: {
    fontSize: 10,
    color: THEME.colors.textMuted,
    fontWeight: 'bold',
  },
  fcBody: {
    backgroundColor: THEME.colors.borderLight,
    borderRadius: THEME.borderRadius.md,
    padding: 20,
    minHeight: 180,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  fcInstruction: {
    fontSize: 9,
    fontWeight: '700',
    color: THEME.colors.textMuted,
    marginBottom: 10,
  },
  fcText: {
    fontSize: THEME.typography.sizes.base,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
    textAlign: 'center',
    lineHeight: 22,
  },
  hintText: {
    fontSize: 10,
    color: '#B45309',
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
    paddingVertical: 10,
    backgroundColor: THEME.colors.borderLight,
    borderRadius: THEME.borderRadius.md,
    alignItems: 'center',
  },
  fcFlipBtnText: {
    fontSize: THEME.typography.sizes.xs,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
  },
  fcNextBtn: {
    flex: 1,
    paddingVertical: 10,
    backgroundColor: THEME.colors.teal,
    borderRadius: THEME.borderRadius.md,
    alignItems: 'center',
  },
  fcNextBtnText: {
    fontSize: THEME.typography.sizes.xs,
    fontWeight: '700',
    color: '#FFF',
  },
});
