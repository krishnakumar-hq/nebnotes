import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { THEME } from '../theme';
import { generateDeterministicSolution, StructuredSolution } from '../../../shared';

export const SolverScreen: React.FC = () => {
  const [question, setQuestion] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('Physics');
  const [grade, setGrade] = useState('12');
  const [loading, setLoading] = useState(false);
  const [solution, setSolution] = useState<StructuredSolution | null>(null);

  const handleSolve = () => {
    if (!question.trim()) return;
    setLoading(true);
    setTimeout(() => {
      const res = generateDeterministicSolution(question, grade, selectedSubject);
      setSolution(res);
      setLoading(false);
    }, 500);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>AI Curriculum Solver</Text>
        </View>
        <Text style={styles.title}>Step-by-Step Question Solver</Text>
        <Text style={styles.subtitle}>
          Get structured working formatted for Nepal examinations board standards.
        </Text>
      </View>

      {/* Input Box Card */}
      <View style={styles.card}>
        <Text style={styles.inputLabel}>Subject & Question</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.subjectRow}>
          {['Physics', 'Chemistry', 'Accounting', 'Mathematics', 'SEE Science'].map((sub) => (
            <TouchableOpacity
              key={sub}
              onPress={() => setSelectedSubject(sub)}
              style={[
                styles.subjectChip,
                selectedSubject === sub && styles.subjectChipActive,
              ]}
            >
              <Text
                style={[
                  styles.subjectChipText,
                  selectedSubject === sub && styles.subjectChipTextActive,
                ]}
              >
                {sub}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <TextInput
          value={question}
          onChangeText={setQuestion}
          placeholder="Type or paste your question (e.g. 'A flywheel of mass 50 kg rotating at 600 rpm...')"
          placeholderTextColor={THEME.colors.textMuted}
          multiline
          numberOfLines={4}
          style={styles.textArea}
        />

        {/* Quick Presets */}
        <View style={styles.presetsRow}>
          <Text style={styles.presetHeading}>Quick Preset:</Text>
          <TouchableOpacity
            onPress={() => setQuestion('Rolling cylinder acceleration on 30 degree incline')}
            style={styles.presetChip}
          >
            <Text style={styles.presetText}>Rolling Incline</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setQuestion('Accounting for forfeiture of shares and capital reserve')}
            style={styles.presetChip}
          >
            <Text style={styles.presetText}>Share Forfeiture</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          onPress={handleSolve}
          disabled={loading || !question.trim()}
          style={[styles.solveButton, (!question.trim() || loading) && styles.solveButtonDisabled]}
          activeOpacity={0.8}
        >
          {loading ? (
            <ActivityIndicator color="#FFF" size="small" />
          ) : (
            <Text style={styles.solveButtonText}>Generate Step-by-Step Solution ✨</Text>
          )}
        </TouchableOpacity>
      </View>

      {/* Solution Display */}
      {solution && (
        <View style={styles.solutionCard}>
          <View style={styles.solutionHeader}>
            <Text style={styles.topicTag}>TOPIC: {solution.identifiedTopic.toUpperCase()}</Text>
            <Text style={styles.aiLabel}>AI-Assisted</Text>
          </View>

          {/* Governing Concept */}
          <View style={styles.stepBlock}>
            <Text style={styles.stepTitle}>Governing Principle / Law:</Text>
            <Text style={styles.stepBody}>{solution.conceptOrLaw.replace(/\$/g, '')}</Text>
          </View>

          {/* Given Data */}
          {solution.givenData && solution.givenData.length > 0 && (
            <View style={styles.stepBlock}>
              <Text style={styles.stepTitle}>Given Parameters:</Text>
              {solution.givenData.map((g, idx) => (
                <Text key={idx} style={styles.bulletLine}>• {g.replace(/\$/g, '')}</Text>
              ))}
            </View>
          )}

          {/* Step by step working */}
          <View style={styles.stepBlock}>
            <Text style={styles.stepTitle}>Detailed Mathematical Working:</Text>
            {solution.stepByStepWorking.map((st, idx) => (
              <Text key={idx} style={styles.stepBody}>
                {st.replace(/\$/g, '').replace(/\*\*/g, '')}
              </Text>
            ))}
          </View>

          {/* Final Answer Banner */}
          <View style={styles.finalAnswerBox}>
            <Text style={styles.finalAnswerLabel}>Final Result with Units:</Text>
            <Text style={styles.finalAnswerText}>{solution.finalAnswer}</Text>
            {solution.unit && (
              <Text style={styles.unitText}>SI Unit: {solution.unit}</Text>
            )}
          </View>

          <Text style={styles.disclaimerText}>
            Notice: {solution.disclaimer}
          </Text>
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
  header: {
    marginBottom: 16,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: THEME.colors.tealSoft,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: THEME.borderRadius.full,
    marginBottom: 6,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: THEME.colors.teal,
    textTransform: 'uppercase',
  },
  title: {
    fontSize: THEME.typography.sizes.xl,
    fontWeight: '800',
    color: THEME.colors.textPrimary,
  },
  subtitle: {
    fontSize: THEME.typography.sizes.xs,
    color: THEME.colors.textSecondary,
    marginTop: 2,
    lineHeight: 16,
  },
  card: {
    backgroundColor: THEME.colors.card,
    borderRadius: THEME.borderRadius.lg,
    padding: 16,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: THEME.colors.textMuted,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  subjectRow: {
    marginBottom: 10,
  },
  subjectChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: THEME.borderRadius.full,
    backgroundColor: THEME.colors.borderLight,
    marginRight: 6,
  },
  subjectChipActive: {
    backgroundColor: THEME.colors.teal,
  },
  subjectChipText: {
    fontSize: 11,
    fontWeight: '600',
    color: THEME.colors.textSecondary,
  },
  subjectChipTextActive: {
    color: '#FFF',
    fontWeight: '700',
  },
  textArea: {
    backgroundColor: THEME.colors.borderLight,
    borderRadius: THEME.borderRadius.md,
    padding: 12,
    fontSize: THEME.typography.sizes.sm,
    color: THEME.colors.textPrimary,
    minHeight: 90,
    textAlignVertical: 'top',
  },
  presetsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 10,
    flexWrap: 'wrap',
  },
  presetHeading: {
    fontSize: 10,
    color: THEME.colors.textMuted,
    fontWeight: 'bold',
  },
  presetChip: {
    backgroundColor: THEME.colors.borderLight,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  presetText: {
    fontSize: 10,
    color: THEME.colors.tealDark,
    fontWeight: '600',
  },
  solveButton: {
    backgroundColor: THEME.colors.teal,
    borderRadius: THEME.borderRadius.md,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 14,
  },
  solveButtonDisabled: {
    opacity: 0.5,
  },
  solveButtonText: {
    color: '#FFF',
    fontSize: THEME.typography.sizes.sm,
    fontWeight: '700',
  },
  solutionCard: {
    backgroundColor: THEME.colors.card,
    borderRadius: THEME.borderRadius.lg,
    padding: 18,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  solutionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.borderLight,
    paddingBottom: 10,
    marginBottom: 12,
  },
  topicTag: {
    fontSize: 10,
    fontWeight: '800',
    color: THEME.colors.teal,
  },
  aiLabel: {
    fontSize: 10,
    fontWeight: 'bold',
    backgroundColor: THEME.colors.amberSoft,
    color: THEME.colors.amber,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  stepBlock: {
    marginBottom: 12,
  },
  stepTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: THEME.colors.textMuted,
    textTransform: 'uppercase',
    marginBottom: 3,
  },
  stepBody: {
    fontSize: THEME.typography.sizes.xs,
    color: THEME.colors.textPrimary,
    lineHeight: 18,
    marginBottom: 4,
  },
  bulletLine: {
    fontSize: 11,
    color: THEME.colors.textSecondary,
    lineHeight: 16,
  },
  finalAnswerBox: {
    backgroundColor: THEME.colors.emeraldSoft,
    borderRadius: THEME.borderRadius.md,
    padding: 12,
    borderWidth: 1,
    borderColor: '#A7F3D0',
    marginVertical: 10,
  },
  finalAnswerLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: THEME.colors.emerald,
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  finalAnswerText: {
    fontSize: THEME.typography.sizes.sm,
    fontWeight: 'bold',
    color: '#064E3B',
    lineHeight: 18,
  },
  unitText: {
    fontSize: 10,
    color: THEME.colors.emerald,
    marginTop: 2,
    fontWeight: '600',
  },
  disclaimerText: {
    fontSize: 9,
    color: THEME.colors.textMuted,
    marginTop: 6,
    fontStyle: 'italic',
  },
});
