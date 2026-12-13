export const CONSENT_VERSION = 1;
export const CONSENT_STORAGE_KEY = 'neb_cookie_consent';

export interface ConsentPreferences {
  version: number;
  savedAt: string;
  necessary: true;
  analytics: boolean;
}

export function readConsent(): ConsentPreferences | null {
  if (typeof window === 'undefined') return null;
  try {
    const value = JSON.parse(window.localStorage.getItem(CONSENT_STORAGE_KEY) || 'null') as Partial<ConsentPreferences> | null;
    if (!value || value.version !== CONSENT_VERSION || typeof value.analytics !== 'boolean') return null;
    return value as ConsentPreferences;
  } catch {
    return null;
  }
}

export function hasAnalyticsConsent(): boolean {
  return readConsent()?.analytics === true;
}

export function saveConsent(analytics: boolean): ConsentPreferences {
  const value: ConsentPreferences = {
    version: CONSENT_VERSION,
    savedAt: new Date().toISOString(),
    necessary: true,
    analytics,
  };
  window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(value));
  window.dispatchEvent(new CustomEvent('neb:consent-change'));
  return value;
}

export function trackAnalyticsEvent(name: string, params?: Record<string, string | number | boolean>): void {
  if (!hasAnalyticsConsent() || typeof window === 'undefined' || !window.gtag) return;
  window.gtag('event', name, params || {});
}

declare global {
  interface Window {
    dataLayer?: unknown[][];
    gtag?: (...args: unknown[]) => void;
  }
}
