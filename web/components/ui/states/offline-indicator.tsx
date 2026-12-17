'use client';

import React, { useEffect, useState } from 'react';
import { WifiOff, RefreshCw, CheckCircle2 } from 'lucide-react';

export const NETWORK_FAILURE_EVENT = 'nebnotes:network-failure';
export const NETWORK_RECOVERED_EVENT = 'nebnotes:network-recovered';

export function reportNetworkFailure() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(NETWORK_FAILURE_EVENT));
  }
}

export function reportNetworkRecovered() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(NETWORK_RECOVERED_EVENT));
  }
}

export function useNetworkStatus() {
  const [isOnline, setIsOnline] = useState(true);
  const [requestFailedOffline, setRequestFailedOffline] = useState(false);

  useEffect(() => {
    if (typeof navigator !== 'undefined') {
      setIsOnline(navigator.onLine);
    }
    const handleOnline = () => {
      setIsOnline(true);
      setRequestFailedOffline(false);
    };
    const handleOffline = () => {
      setIsOnline(false);
    };
    const handleNetworkFailure = () => {
      setRequestFailedOffline(true);
    };
    const handleNetworkRecovered = () => {
      setRequestFailedOffline(false);
      setIsOnline(true);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    window.addEventListener(NETWORK_FAILURE_EVENT, handleNetworkFailure);
    window.addEventListener(NETWORK_RECOVERED_EVENT, handleNetworkRecovered);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener(NETWORK_FAILURE_EVENT, handleNetworkFailure);
      window.removeEventListener(NETWORK_RECOVERED_EVENT, handleNetworkRecovered);
    };
  }, []);

  return {
    isOffline: !isOnline || requestFailedOffline,
    browserOffline: !isOnline,
    requestFailedOffline,
    clearRequestFailure: () => setRequestFailedOffline(false),
  };
}

export function OfflineIndicator() {
  const { isOffline, clearRequestFailure } = useNetworkStatus();
  const [justRestored, setJustRestored] = useState(false);
  const wasOfflineRef = React.useRef(false);

  useEffect(() => {
    if (isOffline) {
      wasOfflineRef.current = true;
      setJustRestored(false);
    } else if (wasOfflineRef.current) {
      wasOfflineRef.current = false;
      setJustRestored(true);
      const timer = window.setTimeout(() => setJustRestored(false), 4000);
      return () => window.clearTimeout(timer);
    }
  }, [isOffline]);

  if (!isOffline && !justRestored) return null;

  if (justRestored) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border-b border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-900"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" aria-hidden="true" />
          <span>Connection restored. You can refresh any data that failed while offline.</span>
        </div>
      </div>
    );
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-950"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <WifiOff className="h-4 w-4 text-amber-700 shrink-0" aria-hidden="true" />
          <span>
            <strong>You appear to be offline.</strong> Already-loaded public pages remain readable; sign-in, search, and publishing require an active connection.
          </span>
        </div>
        <button
          type="button"
          onClick={() => {
            clearRequestFailure();
            if (typeof window !== 'undefined') window.location.reload();
          }}
          className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-white hover:bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-950 transition-colors"
        >
          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Retry Connection</span>
        </button>
      </div>
    </div>
  );
}
