import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Animated,
  Easing,
  Dimensions,
} from 'react-native';
import { THEME } from '../theme';
import { mobileStore } from '../store';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface HomeScreenProps {
  onSelectGrade: (gradeId: string) => void;
  onSelectSubject: (subjectId: string) => void;
  onNavigateToTab: (tab: string) => void;
}

// Rotating words shown in the hero (matches website animated text)
const ROTATING_WORDS = ['Clearly', 'Smartly', 'Confidently'];

export const HomeScreen: React.FC<HomeScreenProps> = ({
  onSelectGrade,
  onSelectSubject,
  onNavigateToTab,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const grades = mobileStore.getGrades();
  // Featured subjects: Grade 12 science + management, first 6
  const featuredSubjects = [
    ...mobileStore.getSubjects('12').slice(0, 3),
    ...mobileStore.getSubjects('11').slice(0, 3),
  ];

  // Animated values
  const heroOpacity = useRef(new Animated.Value(0)).current;
  const heroTranslateY = useRef(new Animated.Value(24)).current;
  const wordOpacity = useRef(new Animated.Value(1)).current;

  // Fade-in on mount
  useEffect(() => {
    Animated.parallel([
      Animated.timing(heroOpacity, {
        toValue: 1,
        duration: 700,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(heroTranslateY, {
        toValue: 0,
        duration: 700,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  // Rotating word animation every 2s
  useEffect(() => {
    const interval = setInterval(() => {
      Animated.sequence([
        Animated.timing(wordOpacity, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.timing(wordOpacity, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start();
      setWordIndex((i) => (i + 1) % ROTATING_WORDS.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  const gradeCards = [
    { label: 'BLE 8', grade: '8', sublabel: 'Grade 8' },
    { label: 'SEE 10', grade: '10', sublabel: 'Grade 10' },
    { label: 'NEB 11', grade: '11', sublabel: 'Grade 11' },
    { label: 'NEB 12', grade: '12', sublabel: 'Grade 12' },
    { label: 'Class 6', grade: '6', sublabel: 'Grade 6' },
    { label: 'Class 7', grade: '7', sublabel: 'Grade 7' },
    { label: 'Class 9', grade: '9', sublabel: 'Grade 9' },
  ];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* ── Hero Banner ── */}
      <Animated.View
        style={[
          styles.heroBanner,
          { opacity: heroOpacity, transform: [{ translateY: heroTranslateY }] },
        ]}
      >
        <View style={styles.tagRow}>
          <View style={styles.tagPill}>
            <Text style={styles.tagPillText}>CDC & NEB Aligned • Grades 6–12</Text>
          </View>
        </View>

        <Text style={styles.heroTitle}>NEB Notes Nepal</Text>

        <View style={styles.heroSubtitleRow}>
          <Text style={styles.heroSubtitleStatic}>Learn </Text>
          <Animated.Text style={[styles.heroSubtitleAnimated, { opacity: wordOpacity }]}>
            {ROTATING_WORDS[wordIndex]}
          </Animated.Text>
        </View>

        <Text style={styles.heroBody}>
          CDC-verified notes, solved questions, and practice quizzes for every grade.
        </Text>

        {/* Search */}
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search subject, chapter, lesson…"
            placeholderTextColor={THEME.colors.textMuted}
            style={styles.searchInput}
            returnKeyType="search"
          />
        </View>
      </Animated.View>

      {/* ── Grade Selector ── */}
      <View style={styles.section}>
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Select Your Grade</Text>
          <Text style={styles.sectionChip}>CDC Nepal</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.gradeScroll}
        >
          {gradeCards.map((g) => (
            <TouchableOpacity
              key={g.grade}
              onPress={() => onSelectGrade(g.grade)}
              style={styles.gradeCard}
              activeOpacity={0.75}
            >
              <Text style={styles.gradeCardBadge}>{g.label}</Text>
              <Text style={styles.gradeCardSub}>{g.sublabel}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* ── Higher Secondary Streams ── */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Higher Secondary Streams</Text>
        <Text style={styles.sectionSubtitle}>Class 11 & 12 — NEB Board</Text>

        <View style={styles.streamRow}>
          {/* Science */}
          <TouchableOpacity
            style={[styles.streamCard, styles.streamCardScience]}
            onPress={() => onSelectSubject('g12-sci-physics')}
            activeOpacity={0.8}
          >
            <Text style={styles.streamEmoji}>⚛️</Text>
            <Text style={styles.streamCardTitle}>Science</Text>
            <Text style={styles.streamCardDesc}>Physics, Chemistry, Biology, Math</Text>
          </TouchableOpacity>

          {/* Management */}
          <TouchableOpacity
            style={[styles.streamCard, styles.streamCardMgmt]}
            onPress={() => onSelectSubject('g12-mgmt-acc')}
            activeOpacity={0.8}
          >
            <Text style={styles.streamEmoji}>📊</Text>
            <Text style={styles.streamCardTitle}>Management</Text>
            <Text style={styles.streamCardDesc}>Accounting, Economics, Business</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* ── Featured Subjects ── */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Featured Subjects</Text>
        {featuredSubjects.map((sub) => (
          <TouchableOpacity
            key={sub.id}
            style={styles.subjectCard}
            onPress={() => onSelectSubject(sub.id)}
            activeOpacity={0.75}
          >
            <View style={styles.subjectCardLeft}>
              <View style={styles.subjectCodePill}>
                <Text style={styles.subjectCodeText}>{sub.code}</Text>
              </View>
              <View>
                <Text style={styles.subjectName}>{sub.name}</Text>
                <Text style={styles.subjectNepali}>{sub.nepaliName}</Text>
              </View>
            </View>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* ── Study Tools Banner ── */}
      <View style={styles.toolsBanner}>
        <Text style={styles.toolsTitle}>Smart Study Tools</Text>
        <Text style={styles.toolsBody}>
          Timed quizzes, flashcards, and step-by-step problem solving.
        </Text>
        <View style={styles.toolsBtnRow}>
          <TouchableOpacity
            style={styles.toolBtnPrimary}
            onPress={() => onNavigateToTab('quiz')}
            activeOpacity={0.8}
          >
            <Text style={styles.toolBtnPrimaryText}>Practice Quiz</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.toolBtnSecondary}
            onPress={() => onNavigateToTab('notes')}
            activeOpacity={0.8}
          >
            <Text style={styles.toolBtnSecondaryText}>Browse Notes</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: THEME.colors.background },
  content: { paddingBottom: 48 },

  // Hero
  heroBanner: {
    backgroundColor: THEME.colors.canvas,
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 24,
    borderBottomWidth: 0.5,
    borderBottomColor: THEME.colors.border,
    ...THEME.shadows.card,
  },
  tagRow: { marginBottom: 10 },
  tagPill: {
    alignSelf: 'flex-start',
    backgroundColor: THEME.colors.accentSoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: THEME.borderRadius.full,
  },
  tagPillText: {
    color: THEME.colors.accent,
    fontSize: THEME.typography.sizes.xs,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  heroTitle: {
    fontSize: THEME.typography.sizes.xxxl,
    fontWeight: '800',
    color: THEME.colors.textPrimary,
    letterSpacing: -0.8,
    marginBottom: 6,
  },
  heroSubtitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  heroSubtitleStatic: {
    fontSize: THEME.typography.sizes.xl,
    fontWeight: '600',
    color: THEME.colors.textSecondary,
    letterSpacing: -0.4,
  },
  heroSubtitleAnimated: {
    fontSize: THEME.typography.sizes.xl,
    fontWeight: '700',
    color: THEME.colors.accent,
    letterSpacing: -0.4,
  },
  heroBody: {
    fontSize: THEME.typography.sizes.sm,
    color: THEME.colors.textMuted,
    lineHeight: 20,
    marginBottom: 16,
    marginTop: 4,
  },

  // Search
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.colors.background,
    borderRadius: THEME.borderRadius.md,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  searchIcon: { fontSize: 14, marginRight: 8 },
  searchInput: {
    flex: 1,
    fontSize: THEME.typography.sizes.sm,
    color: THEME.colors.textPrimary,
    padding: 0,
  },

  // Sections
  section: { paddingHorizontal: 16, marginTop: 24 },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: THEME.typography.sizes.lg,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
    letterSpacing: -0.4,
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: THEME.typography.sizes.xs,
    color: THEME.colors.textMuted,
    marginBottom: 12,
  },
  sectionChip: {
    fontSize: 10,
    fontWeight: '600',
    color: THEME.colors.accent,
    backgroundColor: THEME.colors.accentSoft,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: THEME.borderRadius.full,
  },

  // Grade cards
  gradeScroll: { paddingRight: 8, gap: 10 },
  gradeCard: {
    backgroundColor: THEME.colors.canvas,
    borderRadius: THEME.borderRadius.lg,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    alignItems: 'center',
    minWidth: 88,
    ...THEME.shadows.card,
  },
  gradeCardBadge: {
    fontSize: 11,
    fontWeight: '800',
    color: THEME.colors.accent,
    letterSpacing: 0.2,
    marginBottom: 3,
  },
  gradeCardSub: {
    fontSize: 10,
    color: THEME.colors.textMuted,
    fontWeight: '500',
  },

  // Stream cards
  streamRow: { flexDirection: 'row', gap: 12 },
  streamCard: {
    flex: 1,
    borderRadius: THEME.borderRadius.xl,
    padding: 18,
    borderWidth: 1,
    ...THEME.shadows.card,
  },
  streamCardScience: {
    backgroundColor: '#EFF6FF',
    borderColor: '#BFDBFE',
  },
  streamCardMgmt: {
    backgroundColor: '#FFFBEB',
    borderColor: '#FDE68A',
  },
  streamEmoji: { fontSize: 28, marginBottom: 8 },
  streamCardTitle: {
    fontSize: THEME.typography.sizes.base,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
    marginBottom: 4,
  },
  streamCardDesc: {
    fontSize: 11,
    color: THEME.colors.textSecondary,
    lineHeight: 16,
  },

  // Subject cards
  subjectCard: {
    backgroundColor: THEME.colors.canvas,
    borderRadius: THEME.borderRadius.md,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: THEME.colors.border,
    marginBottom: 8,
    ...THEME.shadows.card,
  },
  subjectCardLeft: { flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 },
  subjectCodePill: {
    backgroundColor: THEME.colors.accentSoft,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: THEME.borderRadius.xs,
  },
  subjectCodeText: {
    fontSize: 10,
    fontWeight: '800',
    color: THEME.colors.accent,
    letterSpacing: 0.4,
  },
  subjectName: {
    fontSize: THEME.typography.sizes.sm,
    fontWeight: '600',
    color: THEME.colors.textPrimary,
  },
  subjectNepali: {
    fontSize: 11,
    color: THEME.colors.textMuted,
    marginTop: 1,
  },
  chevron: {
    fontSize: 20,
    color: THEME.colors.textMuted,
    fontWeight: '300',
  },

  // Tools banner
  toolsBanner: {
    margin: 16,
    backgroundColor: THEME.colors.textPrimary,
    borderRadius: THEME.borderRadius.xl,
    padding: 22,
    ...THEME.shadows.elevated,
  },
  toolsTitle: {
    fontSize: THEME.typography.sizes.lg,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.4,
    marginBottom: 6,
  },
  toolsBody: {
    fontSize: THEME.typography.sizes.sm,
    color: '#94A3B8',
    lineHeight: 20,
    marginBottom: 16,
  },
  toolsBtnRow: { flexDirection: 'row', gap: 10 },
  toolBtnPrimary: {
    backgroundColor: THEME.colors.accent,
    borderRadius: THEME.borderRadius.md,
    paddingHorizontal: 16,
    paddingVertical: 10,
    flex: 1,
    alignItems: 'center',
  },
  toolBtnPrimaryText: {
    color: '#FFFFFF',
    fontSize: THEME.typography.sizes.sm,
    fontWeight: '700',
  },
  toolBtnSecondary: {
    borderRadius: THEME.borderRadius.md,
    paddingHorizontal: 16,
    paddingVertical: 10,
    flex: 1,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  toolBtnSecondaryText: {
    color: '#E2E8F0',
    fontSize: THEME.typography.sizes.sm,
    fontWeight: '600',
  },
});
