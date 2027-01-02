import React, { useEffect } from 'react';
import { AppState } from 'react-native';
import { useAuth } from '../auth/AuthContext';
import { mobileStore } from '../store';
import { mobileLearningSync } from '../lib/mobileLearningSync';

export const MobileSyncCoordinator: React.FC = () => {
  const { user, profile, loading, profileLoading } = useAuth();
  const uid = user?.uid;

  useEffect(() => {
    if (!uid || profile?.uid !== uid || profile.role !== 'student' ||
        profile.accountStatus !== 'active' || loading || profileLoading) {
      mobileLearningSync.stop();
      return undefined;
    }

    let active = true;
    let unsubscribe: (() => void) | undefined;
    const start = async () => {
      try {
        await mobileStore.initialize();
        if (!active || user?.uid !== uid) return;
        mobileLearningSync.start(uid);
        const stopListening = await mobileStore.subscribe(() => mobileLearningSync.schedule(uid));
        if (active) unsubscribe = stopListening;
        else stopListening();
      } catch (error) {
        console.warn('Learning sync could not initialize; local learning data remains available.', error);
      }
    };
    void start();

    const appStateSubscription = AppState.addEventListener('change', (state) => {
      if (state === 'active' && active) mobileLearningSync.schedule(uid, 100);
    });
    return () => {
      active = false;
      unsubscribe?.();
      appStateSubscription.remove();
      mobileLearningSync.stop(uid);
    };
  }, [uid, profile?.uid, profile?.role, profile?.accountStatus, loading, profileLoading]);

  return null;
};
