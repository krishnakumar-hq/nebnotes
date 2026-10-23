import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { THEME } from '../theme';
import { mobileStore } from '../store';

interface HomeScreenProps {
  onSelectGrade: (gradeId: string) => void;
  onSelectSubject: (subjectId: string) => void;
  onNavigateToTab: (tab: string) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  onSelectGrade,
  onSelectSubject,
  onNavigateToTab,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const grades = mobileStore.getGrades();
  const subjects = mobileStore.getSubjects('12').slice(0, 4);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Brand & Mission Banner */}
      <View style={styles.heroBanner}>
        <View style={styles.tagPill}>
          <Text style={styles.tagPillText}>CDC & NEB Aligned • Grades 6–12</Text>
        </View>
        <Text style={styles.heroTitle}>NEB Notes Nepal</Text>
        <Text style={styles.heroSubtitle}>
          Learn Clearly. Practice Smartly. Achieve More.
        </Text>

        {/* Search Field */}
        <View style={styles.searchContainer}>
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search class, subject, chapter..."
            placeholderTextColor={THEME.colors.textMuted}
            style={styles.searchInput}
          />
        </View>
      </View>

      {/* Grade Selector Strip */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Select Your Grade</Text>
          <Text style={styles.sectionSubtitle}>CDC Nepal Curriculum</Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.gradeScroll}>
          {grades.map((g) => {
            const badgeText =
              g.id === '12' ? 'NEB 12' :
              g.id === '11' ? 'NEB 11' :
              g.id === '10' ? 'SEE 10' :
              g.id === '8' ? 'BLE 8' :
              g.id === '9' ? 'Class 9' : 'Basic';

            return (
              <TouchableOpacity
                key={g.id}
                onPress={() => onSelectGrade(g.id)}
                style={styles.gradeCard}
                activeOpacity={0.7}
              >
                <Text style={styles.gradeCardLevel}>{badgeText}</Text>
                <Text style={styles.gradeCardName}>{g.name}</Text>
                <Text style={styles.gradeCardNepali}>{g.nepaliName}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Dedicated Stream Entry Points */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Higher Secondary Streams (Class 11 & 12)</Text>
        <View style={styles.streamRow}>
          {/* Science */}
          <TouchableOpacity
            style={[styles.streamCard, { borderColor: '#99F6E4' }]}
            onPress={() => onSelectSubject('g12-sci-physics')}
            activeOpacity={0.8}
          >
            <View style={[styles.streamIcon, { backgroundColor: THEME.colors.teal }]}>
              <Text style={styles.streamIconText}>⚛</Text>
            </View>
            <Text style={styles.streamTitle}>Science Stream</Text>
            <Text style={styles.streamDesc}>Physics, Chemistry, Biology, Math & CS</Text>
          </TouchableOpacity>

          {/* Management */}
          <TouchableOpacity
            style={[styles.streamCard, { borderColor: '#FDE68A' }]}
            onPress={() => onSelectSubject('g12-mgmt-acc')}
            activeOpacity={0.8}
          >
            <View style={[styles.streamIcon, { backgroundColor: THEME.colors.amber }]}>
              <Text style={styles.streamIconText}>📊</Text>
            </View>
            <Text style={styles.streamTitle}>Management Stream</Text>
            <Text style={styles.streamDesc}>Accounting, Economics & Business Math</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Popular Subjects */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Featured Class 12 Subjects</Text>
        <View style={styles.subjectList}>
          {subjects.map((sub) => (
            <TouchableOpacity
              key={sub.id}
              style={styles.subjectItem}
              onPress={() => onSelectSubject(sub.id)}
              activeOpacity={0.7}
            >
              <View style={{ flex: 1 }}>
                <View style={styles.subjectMeta}>
                  <Text style={styles.subjectCode}>{sub.code}</Text>
                  <Text style={styles.subjectCredits}>{sub.creditHours} Credits</Text>
                </View>
                <Text style={styles.subjectName}>{sub.name}</Text>
                <Text style={styles.subjectNepali}>{sub.nepaliName}</Text>
              </View>
              <Text style={styles.chevronArrow}>›</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Quick Launch Tools Banner */}
      <View style={styles.toolsBanner}>
        <Text style={styles.toolsBannerTitle}>Smart Study Tools</Text>
        <Text style={styles.toolsBannerText}>
          Practice timed quizzes, recall formulas with flashcards, or ask our step-by-step AI question solver.
        </Text>
        <View style={styles.toolsBtnRow}>
          <TouchableOpacity
            style={styles.toolBtnPrimary}
            onPress={() => onNavigateToTab('solver')}
          >
            <Text style={styles.toolBtnPrimaryText}>AI Solver ✨</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.toolBtnSecondary}
            onPress={() => onNavigateToTab('quiz')}
          >
            <Text style={styles.toolBtnSecondaryText}>Practice Quiz 📝</Text>
          </TouchableOpacity>
        </View>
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
    paddingBottom: 40,
  },
  heroBanner: {
    backgroundColor: THEME.colors.tealSoft,
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#CCFBF1',
  },
  tagPill: {
    alignSelf: 'flex-start',
    backgroundColor: '#CCFBF1',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: THEME.borderRadius.full,
    marginBottom: 8,
  },
  tagPillText: {
    color: THEME.colors.tealDark,
    fontSize: THEME.typography.sizes.xs,
    fontWeight: '700',
  },
  heroTitle: {
    fontSize: THEME.typography.sizes.xxl,
    fontWeight: '800',
    color: THEME.colors.textPrimary,
  },
  heroSubtitle: {
    fontSize: THEME.typography.sizes.sm,
    color: THEME.colors.textSecondary,
    marginTop: 4,
  },
  searchContainer: {
    marginTop: 16,
    backgroundColor: THEME.colors.card,
    borderRadius: THEME.borderRadius.md,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  searchInput: {
    fontSize: THEME.typography.sizes.sm,
    color: THEME.colors.textPrimary,
  },
  section: {
    marginTop: 20,
    paddingHorizontal: 16,
  },
  sectionHeader: {
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: THEME.typography.sizes.base,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
    marginBottom: 2,
  },
  sectionSubtitle: {
    fontSize: THEME.typography.sizes.xs,
    color: THEME.colors.textMuted,
  },
  gradeScroll: {
    marginTop: 6,
  },
  gradeCard: {
    backgroundColor: THEME.colors.card,
    width: 105,
    padding: 12,
    borderRadius: THEME.borderRadius.md,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    marginRight: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
  },
  gradeCardLevel: {
    fontSize: 9,
    color: THEME.colors.teal,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  gradeCardName: {
    fontSize: THEME.typography.sizes.sm,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
    marginTop: 4,
  },
  gradeCardNepali: {
    fontSize: 10,
    color: THEME.colors.textMuted,
    marginTop: 2,
  },
  streamRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  streamCard: {
    flex: 1,
    backgroundColor: THEME.colors.card,
    padding: 14,
    borderRadius: THEME.borderRadius.lg,
    borderWidth: 1.5,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  streamIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  streamIconText: {
    fontSize: 18,
    color: '#FFF',
  },
  streamTitle: {
    fontSize: THEME.typography.sizes.sm,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
  },
  streamDesc: {
    fontSize: 10,
    color: THEME.colors.textSecondary,
    marginTop: 4,
    lineHeight: 14,
  },
  subjectList: {
    marginTop: 8,
    gap: 8,
  },
  subjectItem: {
    backgroundColor: THEME.colors.card,
    padding: 14,
    borderRadius: THEME.borderRadius.md,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  subjectMeta: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 2,
  },
  subjectCode: {
    fontSize: 10,
    fontWeight: '700',
    color: THEME.colors.teal,
    backgroundColor: THEME.colors.tealSoft,
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 4,
  },
  subjectCredits: {
    fontSize: 10,
    color: THEME.colors.textMuted,
  },
  subjectName: {
    fontSize: THEME.typography.sizes.sm,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
  },
  subjectNepali: {
    fontSize: 11,
    color: THEME.colors.textMuted,
  },
  chevronArrow: {
    fontSize: 22,
    color: THEME.colors.teal,
    fontWeight: 'bold',
  },
  toolsBanner: {
    margin: 16,
    marginTop: 24,
    backgroundColor: '#0F172A',
    borderRadius: THEME.borderRadius.lg,
    padding: 18,
  },
  toolsBannerTitle: {
    color: '#FFF',
    fontSize: THEME.typography.sizes.base,
    fontWeight: '700',
  },
  toolsBannerText: {
    color: '#94A3B8',
    fontSize: THEME.typography.sizes.xs,
    marginTop: 4,
    lineHeight: 17,
  },
  toolsBtnRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 14,
  },
  toolBtnPrimary: {
    backgroundColor: THEME.colors.teal,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: THEME.borderRadius.md,
  },
  toolBtnPrimaryText: {
    color: '#FFF',
    fontSize: THEME.typography.sizes.xs,
    fontWeight: '700',
  },
  toolBtnSecondary: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: THEME.borderRadius.md,
  },
  toolBtnSecondaryText: {
    color: '#FFF',
    fontSize: THEME.typography.sizes.xs,
    fontWeight: '700',
  },
});
