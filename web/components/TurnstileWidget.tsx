'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AlertCircle, Loader2, RefreshCw, ShieldCheck } from 'lucide-react';

export type TurnstileAction = 'login' | 'register' | 'forgot-password' | 'contact';

interface TurnstileWidgetProps {
  action?: TurnstileAction;
  resetKey?: number;
  onVerify: (token: string) => void;
  onError?: (error: string) => void;
}

type WidgetStatus =
  | 'loading'
  | 'ready'
  | 'verified'
  | 'expired'
  | 'timeout'
  | 'error'
  | 'unconfigured';

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: string | HTMLElement,
        options: {
          sitekey: string;
          action?: string;
          callback: (token: string) => void;
          'error-callback'?: (error?: string) => void | boolean;
          'expired-callback'?: () => void;
          'timeout-callback'?: () => void;
          theme?: 'light' | 'dark' | 'auto';
          size?: 'normal' | 'compact' | 'flexible';
        }
      ) => string;
      reset: (widgetId?: string) => void;
      remove?: (widgetId: string) => void;
      getResponse?: (widgetId?: string) => string | undefined;
    };
  }
}

const TURNSTILE_SCRIPT_ID = 'cf-turnstile-script';
const TURNSTILE_SCRIPT_SRC =
  'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
const SCRIPT_LOAD_TIMEOUT_MS = 15000;

let turnstileScriptPromise: Promise<void> | null = null;

function loadTurnstileScript(): Promise<void> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Turnstile requires a browser environment.'));
  }

  if (window.turnstile && typeof window.turnstile.render === 'function') {
    return Promise.resolve();
  }

  if (turnstileScriptPromise) {
    return turnstileScriptPromise;
  }

  turnstileScriptPromise = new Promise<void>((resolve, reject) => {
    const existing = document.getElementById(TURNSTILE_SCRIPT_ID) as HTMLScriptElement | null;
    if (existing && existing.dataset.failed === 'true') {
      existing.remove();
    }

    const scriptEl = document.getElementById(TURNSTILE_SCRIPT_ID) as HTMLScriptElement | null;
    const targetScript = scriptEl ?? document.createElement('script');

    let settled = false;
    const cleanup = () => {
      window.clearTimeout(timer);
      targetScript.removeEventListener('load', handleLoad);
      targetScript.removeEventListener('error', handleError);
    };

    const handleLoad = () => {
      if (settled) return;
      settled = true;
      cleanup();
      if (window.turnstile && typeof window.turnstile.render === 'function') {
        resolve();
      } else {
        targetScript.dataset.failed = 'true';
        turnstileScriptPromise = null;
        reject(new Error('Cloudflare Turnstile API did not initialize after script load.'));
      }
    };

    const handleError = () => {
      if (settled) return;
      settled = true;
      cleanup();
      targetScript.dataset.failed = 'true';
      turnstileScriptPromise = null;
      reject(new Error('Failed to load Cloudflare Turnstile script.'));
    };

    const timer = window.setTimeout(() => {
      if (settled) return;
      settled = true;
      cleanup();
      targetScript.dataset.failed = 'true';
      turnstileScriptPromise = null;
      reject(new Error('Cloudflare Turnstile script load timed out.'));
    }, SCRIPT_LOAD_TIMEOUT_MS);

    targetScript.addEventListener('load', handleLoad);
    targetScript.addEventListener('error', handleError);

    if (!scriptEl) {
      targetScript.id = TURNSTILE_SCRIPT_ID;
      targetScript.src = TURNSTILE_SCRIPT_SRC;
      targetScript.async = true;
      targetScript.defer = true;
      document.head.appendChild(targetScript);
    } else if (window.turnstile && typeof window.turnstile.render === 'function') {
      handleLoad();
    }
  });

  return turnstileScriptPromise;
}

export const TurnstileWidget: React.FC<TurnstileWidgetProps> = ({
  action,
  resetKey = 0,
  onVerify,
  onError,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const onVerifyRef = useRef(onVerify);
  const onErrorRef = useRef(onError);
  const prevResetKeyRef = useRef(resetKey);

  useEffect(() => {
    onVerifyRef.current = onVerify;
  }, [onVerify]);

  useEffect(() => {
    onErrorRef.current = onError;
  }, [onError]);

  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() || '';
  const isTurnstileConfigured = Boolean(
    siteKey &&
      siteKey !== 'placeholder' &&
      siteKey !== 'your_turnstile_site_key_here'
  );

  const [status, setStatus] = useState<WidgetStatus>(
    isTurnstileConfigured ? 'loading' : 'unconfigured'
  );
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [loadAttempt, setLoadAttempt] = useState(0);

  // Mount and clean up the explicit Turnstile widget cleanly on page entry/navigation
  useEffect(() => {
    if (!isTurnstileConfigured) {
      setStatus('unconfigured');
      setStatusMessage(
        'Security verification is unavailable because NEXT_PUBLIC_TURNSTILE_SITE_KEY is not configured.'
      );
      onVerifyRef.current('');
      return;
    }

    let cancelled = false;
    setStatus('loading');
    setStatusMessage(null);

    loadTurnstileScript()
      .then(() => {
        if (cancelled || !containerRef.current || !window.turnstile) {
          return;
        }

        if (widgetIdRef.current && window.turnstile.remove) {
          try {
            window.turnstile.remove(widgetIdRef.current);
          } catch {
            // Ignore stale widget removal errors
          }
          widgetIdRef.current = null;
        }

        const renderedId = window.turnstile.render(containerRef.current, {
          sitekey: siteKey,
          ...(action ? { action } : {}),
          theme: 'light',
          size: 'flexible',
          callback: (token: string) => {
            if (cancelled) return;
            setStatus('verified');
            setStatusMessage(null);
            onVerifyRef.current(token);
          },
          'error-callback': (errCode?: string) => {
            if (cancelled) return;
            const msg = errCode
              ? `Security verification error (${errCode}). Please retry.`
              : 'Security verification failed to complete. Please retry.';
            setStatus('error');
            setStatusMessage(msg);
            onVerifyRef.current('');
            onErrorRef.current?.(msg);
            return true;
          },
          'expired-callback': () => {
            if (cancelled) return;
            setStatus('expired');
            setStatusMessage('Security token expired. Refreshing verification...');
            onVerifyRef.current('');
            if (widgetIdRef.current && window.turnstile?.reset) {
              try {
                window.turnstile.reset(widgetIdRef.current);
                setStatus('ready');
              } catch {
                // Keep expired state with Retry button if reset fails
              }
            }
          },
          'timeout-callback': () => {
            if (cancelled) return;
            const msg = 'Security check timed out. Please retry verification.';
            setStatus('timeout');
            setStatusMessage(msg);
            onVerifyRef.current('');
            onErrorRef.current?.(msg);
          },
        });

        widgetIdRef.current = renderedId;
        setStatus((prev) => (prev === 'verified' ? prev : 'ready'));
      })
      .catch(() => {
        if (cancelled) return;
        const msg =
          'Unable to load the Cloudflare security check. Check your connection or allow challenges.cloudflare.com, then click Retry.';
        setStatus('error');
        setStatusMessage(msg);
        onVerifyRef.current('');
        onErrorRef.current?.(msg);
      });

    return () => {
      cancelled = true;
      if (widgetIdRef.current && window.turnstile?.remove) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {
          // Ignore cleanup errors during unmount
        }
      }
      widgetIdRef.current = null;
    };
  }, [isTurnstileConfigured, siteKey, action, loadAttempt]);

  // Reset the widget when parent increments resetKey (e.g., after a failed submission consumed the token)
  useEffect(() => {
    if (resetKey === prevResetKeyRef.current) {
      return;
    }
    prevResetKeyRef.current = resetKey;
    onVerifyRef.current('');

    if (!isTurnstileConfigured) return;

    if (widgetIdRef.current && window.turnstile?.reset) {
      try {
        setStatus('ready');
        setStatusMessage(null);
        window.turnstile.reset(widgetIdRef.current);
        return;
      } catch {
        // Fall through to full re-load
      }
    }
    setLoadAttempt((n) => n + 1);
  }, [resetKey, isTurnstileConfigured]);

  const handleRetry = () => {
    onVerifyRef.current('');
    setStatusMessage(null);
    if (widgetIdRef.current && window.turnstile?.reset) {
      try {
        setStatus('ready');
        window.turnstile.reset(widgetIdRef.current);
        return;
      } catch {
        // Fall through to reload script & widget
      }
    }
    setLoadAttempt((n) => n + 1);
  };

  if (!isTurnstileConfigured) {
    return (
      <div
        role="alert"
        data-testid="turnstile-unconfigured"
        className="rounded-2xl border border-amber-200 bg-amber-50 px-3.5 py-3 text-xs text-amber-900 flex items-start space-x-2.5"
      >
        <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <div className="space-y-0.5">
          <p className="font-semibold">Security Check Unavailable</p>
          <p className="text-[11px] text-amber-800 leading-relaxed">
            Cloudflare Turnstile is not configured for this build. Authentication is disabled until the site security key is configured.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      data-testid="turnstile-container"
      data-turnstile-status={status}
      className="my-2 rounded-2xl border border-[#E5E5EA] bg-[#F5F5F7]/70 p-3 space-y-2"
    >
      <div className="flex items-center justify-between text-[11px] font-semibold text-[#6E6E73]">
        <span className="inline-flex items-center space-x-1.5 text-[#1D1D1F]">
          <ShieldCheck
            className={`w-3.5 h-3.5 ${
              status === 'verified' ? 'text-[#34C759]' : 'text-[#0071E3]'
            }`}
          />
          <span>Security Verification</span>
        </span>
        <span
          className={
            status === 'verified'
              ? 'text-[#248A3D]'
              : status === 'error' || status === 'timeout' || status === 'expired'
              ? 'text-rose-600'
              : 'text-[#6E6E73]'
          }
        >
          {status === 'loading' && 'Loading check...'}
          {status === 'ready' && 'Verify below'}
          {status === 'verified' && 'Verified'}
          {status === 'expired' && 'Expired'}
          {status === 'timeout' && 'Timed out'}
          {status === 'error' && 'Load failed'}
        </span>
      </div>

      <div className="w-full min-h-[65px] flex items-center justify-center overflow-x-auto">
        {status === 'loading' && (
          <div className="flex items-center space-x-2 text-xs text-[#6E6E73] py-3">
            <Loader2 className="w-4 h-4 animate-spin text-[#0071E3]" />
            <span>Loading Cloudflare security check...</span>
          </div>
        )}
        <div
          ref={containerRef}
          className={`cf-turnstile w-full ${status === 'loading' ? 'hidden' : 'block'}`}
        />
      </div>

      {statusMessage && (
        <div
          role="alert"
          className="flex items-start justify-between gap-2 rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-[11px] text-rose-800"
        >
          <span className="leading-relaxed">{statusMessage}</span>
          <button
            type="button"
            onClick={handleRetry}
            className="shrink-0 inline-flex items-center space-x-1 rounded-lg bg-white px-2 py-1 text-[11px] font-semibold text-[#1D1D1F] border border-rose-200 hover:bg-rose-100 transition-colors"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Retry</span>
          </button>
        </div>
      )}
    </div>
  );
};
