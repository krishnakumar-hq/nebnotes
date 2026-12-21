import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { THEME } from '../theme';

export const SolverScreen: React.FC = () => {
  const [question, setQuestion] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('Physics');

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>AI Curriculum Solver</Text>
        </View>
        <Text style={styles.title}>Step-by-Step Question Solver</Text>
        <Text style={styles.subtitle}>
          This tool requires a configured AI answer service.
        </Text>
      </View>

      <View style={styles.unavailableNotice} accessibilityRole="alert">
        <Text style={styles.unavailableTitle}>AI solver unavailable</Text>
        <Text style={styles.unavailableText}>
          No answer service is configured in this mobile app. It will not generate a solution. Published learning materials remain available.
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
          disabled
          accessibilityState={{ disabled: true }}
          style={[styles.solveButton, styles.solveButtonDisabled]}
        >
          <Text style={styles.solveButtonText}>AI solver unavailable</Text>
        </TouchableOpacity>
      </View>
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
  unavailableNotice: {
    backgroundColor: THEME.colors.amberSoft,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: THEME.borderRadius.md,
    padding: 12,
    marginBottom: 14,
  },
  unavailableTitle: {
    fontSize: 12,
    fontWeight: '800',
    color: THEME.colors.amber,
    marginBottom: 4,
  },
  unavailableText: {
    fontSize: THEME.typography.sizes.xs,
    color: THEME.colors.textPrimary,
    lineHeight: 17,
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
});
