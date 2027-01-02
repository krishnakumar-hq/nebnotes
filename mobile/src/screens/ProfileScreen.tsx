import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { THEME } from '../theme';
import { mobileStore } from '../store';
import { useAuth } from '../auth/AuthContext';
import { isMobileBachelorProfile } from '../auth/profileCompletion';
import { MobileSyncStatusCard } from '../components/MobileSyncStatusCard';
import { MobileSyncStatusCard } from '../components/MobileSyncStatusCard';

export const ProfileScreen: React.FC = () => {
  const router = useRouter();
  const {
    user, profile, loading, profileLoading, needsProfileCompletion, isConfigured,
    accountError, storageError, signOutUser, reloadUser,
  } = useAuth();
  const [bookmarkCount, setBookmarkCount] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);
  const [guestBookmarkCount, setGuestBookmarkCount] = useState(0);
  const [guestCompletedCount, setGuestCompletedCount] = useState(0);
  const [mergeStatus, setMergeStatus] = useState<'none' | 'pending' | 'declined' | 'merged'>('none');
  const [busy, setBusy] = useState(false);
  const [storageMessage, setStorageMessage] = useState<string | null>(null);
  const activeUid = user?.uid;

  useEffect(() => {
    let active = true;
    let unsubscribe: (() => void) | undefined;
    const refresh = async () => {
      try {
        const scope = await mobileStore.getCurrentOwnerScope();
        const own = await mobileStore.getScopeSummary(scope);
        const guest = await mobileStore.getScopeSummary('guest');
        if (!active) return;
        setBookmarkCount(own.bookmarks);
        setCompletedCount(own.completed);
        setGuestBookmarkCount(guest.bookmarks);
        setGuestCompletedCount(guest.completed);
        if (activeUid && profile?.accountStatus === 'active') {
          setMergeStatus(await mobileStore.getGuestMergeStatus(activeUid));
        } else {
          setMergeStatus('none');
        }
      } catch (error) {
        if (active) setStorageMessage((error as Error).message || 'Saved learning data could not be read.');
      }
    };
    void refresh();
    void mobileStore.subscribe(() => { void refresh(); }).then((stop) => {
      if (active) unsubscribe = stop;
      else stop();
    }).catch((error) => {
      if (active) setStorageMessage((error as Error).message || 'Local storage is unavailable.');
    });
    return () => {
      active = false;
      unsubscribe?.();
    };
  }, [activeUid, profile?.accountStatus, loading, profileLoading]);

  const signedInStudent = Boolean(activeUid && profile && profile.role === 'student' && profile.accountStatus === 'active');
  const accountRestricted = Boolean(user && !profile && !loading && !profileLoading);

  // Route existing school/CSIT accounts with missing required profile fields
  // through the corresponding completion screen after account status is known.
  useEffect(() => {
    if (signedInStudent && needsProfileCompletion && !loading && !profileLoading) {
      router.replace('/auth/complete-profile');
    }
  }, [signedInStudent, needsProfileCompletion, loading, profileLoading, router]);

  const runMerge = async () => {
    if (!user || !signedInStudent) return;
    setBusy(true);
    setStorageMessage(null);
    try {
      const result = await mobileStore.mergeGuestIntoAccount(user.uid);
      setStorageMessage(result.alreadyMerged
        ? 'Guest learning data has already been transferred to this account.'
        : `Transferred ${result.bookmarks} saved items and ${result.completed} completed records. Duplicate resources were merged.`);
      setMergeStatus('merged');
    } catch (error) {
      setStorageMessage((error as Error).message || 'Guest learning data could not be transferred. Guest records were kept.');
    } finally {
      setBusy(false);
    }
  };

  const declineMerge = async () => {
    if (!user) return;
    setBusy(true);
    try {
      await mobileStore.declineGuestMerge(user.uid);
      setMergeStatus('declined');
    } catch (error) {
      setStorageMessage((error as Error).message || 'The choice could not be saved.');
    } finally {
      setBusy(false);
    }
  };

  const signOut = async () => {
    setBusy(true);
    try {
      await signOutUser();
    } catch (error) {
      setStorageMessage((error as Error).message || 'Sign out failed.');
    } finally {
      setBusy(false);
    }
  };

  if (loading || profileLoading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={THEME.colors.accent} />
        <Text style={styles.muted}>Checking your Firebase session and student profile…</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarText}>{signedInStudent ? (profile?.displayName?.trim()?.[0]?.toUpperCase() || 'S') : 'G'}</Text>
        </View>
        <Text style={styles.title}>{signedInStudent ? (profile?.fullName || profile?.displayName || 'Student') : 'Guest Student'}</Text>
        <Text style={styles.subtitle}>
          {signedInStudent ? (profile?.email || user?.email || '') : 'Browse public learning materials without signing in.'}
        </Text>
        {signedInStudent && (
          <Text style={styles.statusLine}>
            {user?.emailVerified ? 'Email verified' : 'Email verification required'}
            {'  ·  '}Firebase student account
          </Text>
        )}
      </View>

      {accountRestricted && (
        <View style={styles.warningCard}>
          <Text style={styles.cardTitle}>Student workspace unavailable</Text>
          <Text style={styles.bodyText}>
            {accountError || 'The student profile or account status could not be confirmed. Private learning data remains locked.'}
          </Text>
          <TouchableOpacity style={styles.outlineButton} onPress={() => { void reloadUser(); }}>
            <Text style={styles.outlineButtonText}>Retry account check</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.outlineButton} disabled={busy} onPress={() => { void signOut(); }}>
            <Text style={styles.outlineButtonText}>{busy ? 'Signing out…' : 'Sign out'}</Text>
          </TouchableOpacity>
        </View>
      )}

      {!user && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>NEB Notes student account</Text>
          <Text style={styles.bodyText}>
            Sign in with the same Firebase account used on the website. Your local bookmarks and progress stay on this device unless you choose to transfer guest data after signing in.
          </Text>
          {!isConfigured && (
            <Text style={styles.warningText}>Firebase is not configured in this build. You can continue using public resources as a guest.</Text>
          )}
          <TouchableOpacity style={styles.primaryButton} disabled={!isConfigured} onPress={() => router.push('/auth/login')}>
            <Text style={styles.primaryButtonText}>Sign in</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.outlineButton} disabled={!isConfigured} onPress={() => router.push('/auth/register')}>
            <Text style={styles.outlineButtonText}>Create student account</Text>
          </TouchableOpacity>
        </View>
      )}

      {signedInStudent && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Student profile</Text>
          <ProfileRow label="Account status" value={profile?.accountStatus || 'Not confirmed'} />
          <ProfileRow label="Mobile number" value={profile?.phoneNumber || 'Required'} />
          <ProfileRow label="Learning track" value={isMobileBachelorProfile(profile) ? 'Bachelor / CSIT' : 'School'} />
          {profile?.preferences?.targetGrade && <ProfileRow label="Class" value={profile.preferences.targetGrade} />}
          {profile?.preferences?.targetStream && <ProfileRow label="Stream" value={profile.preferences.targetStream} />}
          {profile?.programme && <ProfileRow label="Programme" value={profile.programme.toUpperCase()} />}
          {typeof (profile?.selectedSemester ?? profile?.preferences?.bachelorSemester) === 'number' && <ProfileRow label="Current semester" value={String(profile.selectedSemester ?? profile.preferences?.bachelorSemester)} />}
          {(profile?.currentCollege || profile?.education?.currentSchool) && <ProfileRow label="College" value={profile.currentCollege || profile.education?.currentSchool || ''} />}
          {profile?.previousEducation && <ProfileRow label="Previous education" value={profile.previousEducation} />}
          {profile?.previousCollege && <ProfileRow label="Previous college" value={profile.previousCollege} />}
          {needsProfileCompletion && (
            <TouchableOpacity style={styles.primaryButton} onPress={() => router.push('/auth/complete-profile')}>
              <Text style={styles.primaryButtonText}>Complete required profile details</Text>
            </TouchableOpacity>
          )}
          {!user?.emailVerified && (
            <TouchableOpacity style={styles.outlineButton} onPress={() => router.push('/auth/verify-email')}>
              <Text style={styles.outlineButtonText}>Verify email address</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity style={styles.outlineButton} disabled={busy} onPress={signOut}>
            <Text style={styles.outlineButtonText}>{busy ? 'Signing out…' : 'Sign out'}</Text>
          </TouchableOpacity>
        </View>
      )}

      {signedInStudent && <MobileSyncStatusCard />}

      {signedInStudent && <MobileSyncStatusCard />}

      {signedInStudent && mergeStatus === 'pending' && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Guest learning data found</Text>
          <Text style={styles.bodyText}>
            This device has guest learning activity ({guestBookmarkCount} saved item(s) and {guestCompletedCount} completion record(s)). Transfer it into this Firebase account? Stable resource IDs are deduplicated and original timestamps are retained where possible.
          </Text>
          <TouchableOpacity style={styles.primaryButton} disabled={busy} onPress={() => { void runMerge(); }}>
            <Text style={styles.primaryButtonText}>{busy ? 'Transferring…' : 'Transfer guest data to this account'}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.outlineButton} disabled={busy} onPress={() => { void declineMerge(); }}>
            <Text style={styles.outlineButtonText}>Keep guest data separate</Text>
          </TouchableOpacity>
        </View>
      )}

      {signedInStudent && mergeStatus === 'declined' && guestBookmarkCount + guestCompletedCount > 0 && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Guest data kept separate</Text>
          <Text style={styles.bodyText}>Your guest bookmarks and progress have not been deleted. You can review the transfer decision later.</Text>
          <TouchableOpacity style={styles.outlineButton} onPress={() => {
            void mobileStore.reopenGuestMerge(user!.uid).then(() => setMergeStatus('pending')).catch((error) => setStorageMessage((error as Error).message));
          }}>
            <Text style={styles.outlineButtonText}>Review guest data transfer</Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={styles.statsSection}>
        <Text style={styles.sectionTitle}>Learning saved on this device</Text>
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{completedCount}</Text>
            <Text style={styles.statLabel}>Completed chapters</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{bookmarkCount}</Text>
            <Text style={styles.statLabel}>Saved resources</Text>
          </View>
        </View>
        <Text style={styles.note}>Local learning records are partitioned by guest or Firebase UID. Signed-in records synchronize with your other devices when a connection is available.</Text>
      </View>

      {(storageMessage || storageError) && (
        <View style={styles.infoCard}>
          <Text style={styles.bodyText}>{storageMessage || storageError}</Text>
        </View>
      )}
      <View style={styles.infoCard}>
        <Text style={styles.cardTitle}>About NEB Notes Nepal</Text>
        <Text style={styles.bodyText}>CDC and NEB aligned study materials for Grades 6–12. School learning and CSIT records remain separately tagged.</Text>
      </View>
    </ScrollView>
  );
};

function ProfileRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.profileRow}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: THEME.colors.background },
  content: { paddingBottom: 48 },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, backgroundColor: THEME.colors.background },
  header: { backgroundColor: THEME.colors.canvas, alignItems: 'center', paddingTop: 34, paddingBottom: 24, borderBottomWidth: 0.5, borderBottomColor: THEME.colors.border },
  avatarCircle: { width: 72, height: 72, borderRadius: 36, backgroundColor: THEME.colors.accentSoft, alignItems: 'center', justifyContent: 'center', marginBottom: 12, borderWidth: 1, borderColor: THEME.colors.border },
  avatarText: { fontSize: 28, fontWeight: '800', color: THEME.colors.accent },
  title: { fontSize: THEME.typography.sizes.xl, fontWeight: '800', color: THEME.colors.textPrimary },
  subtitle: { fontSize: THEME.typography.sizes.sm, color: THEME.colors.textMuted, marginTop: 4, textAlign: 'center', paddingHorizontal: 20 },
  statusLine: { fontSize: 10, fontWeight: '700', color: THEME.colors.emerald, marginTop: 8 },
  card: { margin: 16, marginBottom: 0, backgroundColor: THEME.colors.canvas, borderRadius: THEME.borderRadius.xl, padding: 18, borderWidth: 1, borderColor: THEME.colors.border, ...THEME.shadows.card },
  cardTitle: { fontSize: THEME.typography.sizes.base, fontWeight: '800', color: THEME.colors.textPrimary, marginBottom: 7 },
  bodyText: { fontSize: THEME.typography.sizes.sm, color: THEME.colors.textSecondary, lineHeight: 20, marginBottom: 10 },
  primaryButton: { minHeight: 44, backgroundColor: THEME.colors.accent, borderRadius: THEME.borderRadius.md, paddingVertical: 12, alignItems: 'center', justifyContent: 'center', marginTop: 8 },
  primaryButtonText: { color: '#FFF', fontSize: 12, fontWeight: '800' },
  outlineButton: { minHeight: 44, borderRadius: THEME.borderRadius.md, paddingVertical: 11, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: THEME.colors.border, marginTop: 8 },
  outlineButtonText: { color: THEME.colors.accent, fontSize: 12, fontWeight: '700' },
  warningCard: { margin: 16, marginBottom: 0, backgroundColor: '#FFFBEB', borderRadius: THEME.borderRadius.lg, padding: 16, borderWidth: 1, borderColor: '#F59E0B' },
  warningText: { color: '#92400E', fontSize: 11, lineHeight: 16 },
  statsSection: { paddingHorizontal: 16, marginTop: 22 },
  sectionTitle: { fontSize: THEME.typography.sizes.base, fontWeight: '800', color: THEME.colors.textPrimary, marginBottom: 12 },
  statsRow: { flexDirection: 'row', gap: 10 },
  statCard: { flex: 1, backgroundColor: THEME.colors.canvas, borderRadius: THEME.borderRadius.lg, padding: 16, alignItems: 'center', borderWidth: 1, borderColor: THEME.colors.border },
  statValue: { fontSize: THEME.typography.sizes.xxl, fontWeight: '800', color: THEME.colors.accent },
  statLabel: { fontSize: 10, color: THEME.colors.textMuted, marginTop: 4, textAlign: 'center', fontWeight: '600' },
  note: { fontSize: 10, color: THEME.colors.textMuted, lineHeight: 15, marginTop: 9 },
  infoCard: { margin: 16, backgroundColor: THEME.colors.canvas, borderRadius: THEME.borderRadius.lg, padding: 16, borderWidth: 1, borderColor: THEME.colors.border },
  profileRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 14, paddingVertical: 8, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: THEME.colors.border },
  rowLabel: { fontSize: 11, color: THEME.colors.textMuted, flex: 1 },
  rowValue: { fontSize: 11, color: THEME.colors.textPrimary, fontWeight: '700', flex: 1, textAlign: 'right' },
  muted: { color: THEME.colors.textMuted, fontSize: 12 },
});
