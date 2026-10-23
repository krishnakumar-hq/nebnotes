import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { HomeScreen } from './src/screens/HomeScreen';
import { NotesScreen } from './src/screens/NotesScreen';
import { SolverScreen } from './src/screens/SolverScreen';
import { QuizScreen } from './src/screens/QuizScreen';
import { SavedScreen } from './src/screens/SavedScreen';
import { MathTestScreen } from './src/screens/MathTestScreen';
import { THEME } from './src/theme';
import { mobileStore } from './src/store';
import { GradeId } from '../shared';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'notes' | 'solver' | 'quiz' | 'saved' | 'mathTest'>('home');
  const [activeSubjectId, setActiveSubjectId] = useState('g12-sci-physics');

  const handleSelectGrade = (gradeId: string) => {
    const subjectsForGrade = mobileStore.getSubjects(gradeId as GradeId);
    if (subjectsForGrade.length > 0) {
      setActiveSubjectId(subjectsForGrade[0].id);
    }
    setActiveTab('notes');
  };

  const handleSelectSubject = (subjectId: string) => {
    setActiveSubjectId(subjectId);
    setActiveTab('notes');
  };

  const handleOpenSaved = (resourceId: string, type: string) => {
    if (type === 'notes') {
      setActiveTab('notes');
    } else {
      setActiveTab('quiz');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={THEME.colors.background} />

      {/* Top Application Bar */}
      <View style={styles.appBar}>
        <View style={styles.brandRow}>
          <View style={styles.brandLogo}>
            <Text style={styles.brandLogoText}>🇳🇵</Text>
          </View>
          <View>
            <Text style={styles.brandTitle}>NEB Notes Nepal</Text>
            <Text style={styles.brandSubtitle}>Grade 6–12 Study Companion</Text>
          </View>
        </View>

        <View style={{ flexDirection: 'row', gap: 6 }}>
          <TouchableOpacity
            style={[styles.aiSolverHeaderBtn, { backgroundColor: '#F1F5F9', borderColor: '#CBD5E1' }]}
            onPress={() => setActiveTab('mathTest')}
          >
            <Text style={[styles.aiSolverHeaderBtnText, { color: '#475569' }]}>Math QA 📐</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.aiSolverHeaderBtn}
            onPress={() => setActiveTab('solver')}
          >
            <Text style={styles.aiSolverHeaderBtnText}>AI Solver ✨</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Screen Container */}
      <View style={styles.screenContainer}>
        {activeTab === 'home' && (
          <HomeScreen
            onSelectGrade={handleSelectGrade}
            onSelectSubject={handleSelectSubject}
            onNavigateToTab={(tab) => setActiveTab(tab as any)}
          />
        )}
        {activeTab === 'notes' && (
          <NotesScreen initialSubjectId={activeSubjectId} />
        )}
        {activeTab === 'solver' && <SolverScreen />}
        {activeTab === 'quiz' && <QuizScreen />}
        {activeTab === 'saved' && (
          <SavedScreen onOpenResource={handleOpenSaved} />
        )}
        {activeTab === 'mathTest' && <MathTestScreen />}
      </View>

      {/* Native Bottom Tab Navigation Bar */}
      <View style={styles.bottomTabBar}>
        <TouchableOpacity
          style={styles.tabBtn}
          onPress={() => setActiveTab('home')}
        >
          <Text style={[styles.tabIcon, activeTab === 'home' && styles.tabIconActive]}>🏠</Text>
          <Text style={[styles.tabLabel, activeTab === 'home' && styles.tabLabelActive]}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabBtn}
          onPress={() => setActiveTab('notes')}
        >
          <Text style={[styles.tabIcon, activeTab === 'notes' && styles.tabIconActive]}>📖</Text>
          <Text style={[styles.tabLabel, activeTab === 'notes' && styles.tabLabelActive]}>Notes</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabBtn}
          onPress={() => setActiveTab('solver')}
        >
          <Text style={[styles.tabIcon, activeTab === 'solver' && styles.tabIconActive]}>✨</Text>
          <Text style={[styles.tabLabel, activeTab === 'solver' && styles.tabLabelActive]}>AI Solver</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabBtn}
          onPress={() => setActiveTab('quiz')}
        >
          <Text style={[styles.tabIcon, activeTab === 'quiz' && styles.tabIconActive]}>🎯</Text>
          <Text style={[styles.tabLabel, activeTab === 'quiz' && styles.tabLabelActive]}>Quiz</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabBtn}
          onPress={() => setActiveTab('saved')}
        >
          <Text style={[styles.tabIcon, activeTab === 'saved' && styles.tabIconActive]}>🔖</Text>
          <Text style={[styles.tabLabel, activeTab === 'saved' && styles.tabLabelActive]}>Saved</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: THEME.colors.background,
  },
  appBar: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border,
    backgroundColor: THEME.colors.card,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  brandLogo: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: THEME.colors.tealSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandLogoText: {
    fontSize: 16,
  },
  brandTitle: {
    fontSize: THEME.typography.sizes.sm,
    fontWeight: '800',
    color: THEME.colors.textPrimary,
  },
  brandSubtitle: {
    fontSize: 9,
    color: THEME.colors.textMuted,
  },
  aiSolverHeaderBtn: {
    backgroundColor: THEME.colors.tealSoft,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: THEME.borderRadius.full,
    borderWidth: 1,
    borderColor: '#99F6E4',
  },
  aiSolverHeaderBtnText: {
    fontSize: 11,
    fontWeight: '700',
    color: THEME.colors.tealDark,
  },
  screenContainer: {
    flex: 1,
  },
  bottomTabBar: {
    height: 60,
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: THEME.colors.border,
    backgroundColor: THEME.colors.card,
    paddingBottom: 4,
  },
  tabBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabIcon: {
    fontSize: 18,
    opacity: 0.6,
  },
  tabIconActive: {
    opacity: 1,
    transform: [{ scale: 1.1 }],
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: THEME.colors.textMuted,
    marginTop: 2,
  },
  tabLabelActive: {
    color: THEME.colors.teal,
    fontWeight: '800',
  },
});
