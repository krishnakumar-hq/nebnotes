import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { THEME } from '../theme';
import { mobileStore } from '../store';

export const ProfileScreen: React.FC = () => {
  const completedCount = mobileStore.getCompletedCount();
  const bookmarkCount = mobileStore.getBookmarks().length;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarText}>👤</Text>
        </View>
        <Text style={styles.guestTitle}>Guest Student</Text>
        <Text style={styles.guestSubtitle}>Sign in to sync your progress across devices</Text>
      </View>

      {/* Auth Prompt */}
      <View style={styles.authCard}>
        <Text style={styles.authCardTitle}>NEB Notes Account</Text>
        <Text style={styles.authCardBody}>
          Create a free account to sync bookmarks, quiz scores, and progress with the website.
        </Text>
        <TouchableOpacity style={styles.signInBtn} activeOpacity={0.8}>
          <Text style={styles.signInBtnText}>Sign In</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.registerBtn} activeOpacity={0.8}>
          <Text style={styles.registerBtnText}>Create Account</Text>
        </TouchableOpacity>
        <Text style={styles.authNote}>
          ⚠ Supabase credentials required. Configure EXPO_PUBLIC_SUPABASE_URL and
          EXPO_PUBLIC_SUPABASE_ANON_KEY to enable cloud sync.
        </Text>
      </View>

      {/* Local Stats */}
      <View style={styles.statsSection}>
        <Text style={styles.statsSectionTitle}>Your Local Progress</Text>
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{completedCount}</Text>
            <Text style={styles.statLabel}>Chapters Done</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{bookmarkCount}</Text>
            <Text style={styles.statLabel}>Saved Items</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>0</Text>
            <Text style={styles.statLabel}>Quiz Scores</Text>
          </View>
        </View>
      </View>

      {/* Info */}
      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>About NEB Notes Nepal</Text>
        <Text style={styles.infoBody}>
          CDC and NEB aligned study materials for Grades 6–12. Science and Management
          streams for Grades 11 & 12.
        </Text>
        <Text style={styles.infoBody}>Version 1.0.0 • Build 2026.11</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: THEME.colors.background },
  content: { paddingBottom: 48 },

  header: {
    backgroundColor: THEME.colors.canvas,
    alignItems: 'center',
    paddingTop: 40,
    paddingBottom: 28,
    borderBottomWidth: 0.5,
    borderBottomColor: THEME.colors.border,
  },
  avatarCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: THEME.colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
    borderWidth: 2,
    borderColor: THEME.colors.border,
  },
  avatarText: { fontSize: 32 },
  guestTitle: {
    fontSize: THEME.typography.sizes.xl,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
    letterSpacing: -0.4,
  },
  guestSubtitle: {
    fontSize: THEME.typography.sizes.sm,
    color: THEME.colors.textMuted,
    marginTop: 4,
    textAlign: 'center',
    paddingHorizontal: 24,
  },

  authCard: {
    margin: 16,
    backgroundColor: THEME.colors.canvas,
    borderRadius: THEME.borderRadius.xl,
    padding: 20,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    ...THEME.shadows.card,
  },
  authCardTitle: {
    fontSize: THEME.typography.sizes.base,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
    marginBottom: 8,
  },
  authCardBody: {
    fontSize: THEME.typography.sizes.sm,
    color: THEME.colors.textSecondary,
    lineHeight: 20,
    marginBottom: 16,
  },
  signInBtn: {
    backgroundColor: THEME.colors.accent,
    borderRadius: THEME.borderRadius.md,
    paddingVertical: 12,
    alignItems: 'center',
    marginBottom: 8,
  },
  signInBtnText: {
    color: '#FFF',
    fontSize: THEME.typography.sizes.sm,
    fontWeight: '700',
  },
  registerBtn: {
    borderRadius: THEME.borderRadius.md,
    paddingVertical: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: THEME.colors.border,
    marginBottom: 12,
  },
  registerBtnText: {
    color: THEME.colors.accent,
    fontSize: THEME.typography.sizes.sm,
    fontWeight: '600',
  },
  authNote: {
    fontSize: 10,
    color: THEME.colors.textMuted,
    lineHeight: 15,
  },

  statsSection: { paddingHorizontal: 16, marginTop: 8 },
  statsSectionTitle: {
    fontSize: THEME.typography.sizes.base,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
    letterSpacing: -0.3,
    marginBottom: 12,
  },
  statsRow: { flexDirection: 'row', gap: 10 },
  statCard: {
    flex: 1,
    backgroundColor: THEME.colors.canvas,
    borderRadius: THEME.borderRadius.lg,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: THEME.colors.border,
    ...THEME.shadows.card,
  },
  statValue: {
    fontSize: THEME.typography.sizes.xxl,
    fontWeight: '800',
    color: THEME.colors.accent,
    letterSpacing: -0.8,
  },
  statLabel: {
    fontSize: 10,
    color: THEME.colors.textMuted,
    marginTop: 4,
    textAlign: 'center',
    fontWeight: '500',
  },

  infoCard: {
    margin: 16,
    backgroundColor: THEME.colors.canvas,
    borderRadius: THEME.borderRadius.lg,
    padding: 18,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  infoTitle: {
    fontSize: THEME.typography.sizes.sm,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
    marginBottom: 8,
  },
  infoBody: {
    fontSize: THEME.typography.sizes.xs,
    color: THEME.colors.textMuted,
    lineHeight: 18,
    marginBottom: 4,
  },
});
