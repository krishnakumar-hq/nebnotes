import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native';
import { THEME } from '../theme';
import { mobileLearningSync, type MobileLearningSyncStatus } from '../lib/mobileLearningSync';
import { useAuth } from '../auth/AuthContext';

export const MobileSyncStatusCard: React.FC = () => {
  const { user, profile } = useAuth();
  const [status, setStatus] = useState<MobileLearningSyncStatus>(mobileLearningSync.getStatus());
  const [busy, setBusy] = useState(false);

  useEffect(() => mobileLearningSync.subscribe(setStatus), []);

  if (!user || profile?.uid !== user.uid || profile.role !== 'student' || profile.accountStatus !== 'active') {
    return null;
  }

  const label = status.state === 'syncing' ? 'Syncing'
    : status.state === 'synced' ? 'Synced'
    : status.state === 'offline' ? 'Offline'
    : status.state === 'sign-in-required' ? 'Sign-in required'
    : status.state === 'error' ? 'Sync failed'
    : status.pending > 0 ? 'Pending changes'
    : 'Ready to sync';

  const runSync = async () => {
    setBusy(true);
    try {
      await mobileLearningSync.retryFailed(user.uid);
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={{
      margin: 16, marginBottom: 0, backgroundColor: THEME.colors.canvas,
      borderRadius: THEME.borderRadius.xl, padding: 18,
      borderWidth: 1, borderColor: THEME.colors.border, ...THEME.shadows.card,
    }}>
      <Text style={{ fontSize: THEME.typography.sizes.base, fontWeight: '800', color: THEME.colors.textPrimary }}>
        Learning synchronization · {label}
      </Text>
      <Text style={{ fontSize: THEME.typography.sizes.sm, color: THEME.colors.textSecondary, lineHeight: 20, marginTop: 6 }}>
        {status.error || (status.lastSyncedAt
          ? 'Last successful sync: ' + new Date(status.lastSyncedAt).toLocaleString()
          : 'Your school and CSIT learning changes are saved locally and synchronized when online.')}
      </Text>
      {(status.pending > 0 || status.conflicts > 0 || status.failed > 0) && (
        <Text style={{ fontSize: 11, color: THEME.colors.textMuted, marginTop: 5 }}>
          {status.pending} pending · {status.conflicts} conflicts · {status.failed} rejected
        </Text>
      )}
      <TouchableOpacity
        accessibilityRole="button"
        accessibilityLabel="Synchronize learning data now"
        disabled={busy || status.state === 'syncing'}
        onPress={() => { void runSync(); }}
        style={{
          minHeight: 44, borderRadius: THEME.borderRadius.md, paddingVertical: 11,
          alignItems: 'center', justifyContent: 'center', backgroundColor: THEME.colors.accent,
          marginTop: 12, opacity: busy ? 0.7 : 1,
        }}
      >
        {busy || status.state === 'syncing'
          ? <ActivityIndicator color="#FFFFFF" />
          : <Text style={{ color: '#FFFFFF', fontSize: 12, fontWeight: '800' }}>{status.failed > 0 ? 'Retry sync' : 'Sync now'}</Text>}
      </TouchableOpacity>
    </View>
  );
};
