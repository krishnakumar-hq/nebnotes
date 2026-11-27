import { useEffect, useState } from 'react';
import { mobileStore } from '../store';

/**
 * Subscribes a React component to persistent mobileStore updates
 * and ensures AsyncStorage hydration has started.
 */
export function useStoreHydrated(): boolean {
  const [, setTick] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let mounted = true;
    const unsub = mobileStore.subscribe(() => {
      if (mounted) setTick((t) => t + 1);
    });
    mobileStore.init().then(() => {
      if (mounted) {
        setReady(true);
        setTick((t) => t + 1);
      }
    });
    return () => {
      mounted = false;
      unsub();
    };
  }, []);

  return ready;
}
