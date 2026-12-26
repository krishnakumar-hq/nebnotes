'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { BarChart3, Cookie, Settings2, X } from 'lucide-react';
import { hasAnalyticsConsent, readConsent, saveConsent, type ConsentPreferences } from '../lib/consent';
import { analyticsTracker } from '../lib/analytics/tracker';

const configuredMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || '';
const MEASUREMENT_ID = /^G-[A-Z0-9]+$/.test(configuredMeasurementId) ? configuredMeasurementId : '';

export function CookieConsent() {
  const pathname = usePathname();
  const [preferences, setPreferences] = useState<ConsentPreferences | null>(null);
  const [ready, setReady] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [analyticsChoice, setAnalyticsChoice] = useState(false);
  const [gaReady, setGaReady] = useState(false);

  useEffect(() => {
    const existing = readConsent();
    setPreferences(existing);
    setAnalyticsChoice(existing?.analytics ?? false);
    setReady(true);
    analyticsTracker.setOptedOut(existing?.analytics !== true);
    const openSettings = () => {
      setAnalyticsChoice(readConsent()?.analytics ?? false);
      setShowPreferences(true);
    };
    window.addEventListener('neb:manage-consent', openSettings);
    return () => window.removeEventListener('neb:manage-consent', openSettings);
  }, []);

  useEffect(() => {
    if (!preferences?.analytics || !MEASUREMENT_ID) {
      setGaReady(false);
      return;
    }

    setGaReady(false);
    window.dataLayer = window.dataLayer || [];
    const gtag = window.gtag || function (...args: unknown[]) {
      window.dataLayer?.push(args);
    };
    window.gtag = gtag;
    gtag('js', new Date());
    gtag('config', MEASUREMENT_ID, { send_page_view: false });

    const script = document.createElement('script');
    script.async = true;
    script.dataset.nebGoogleAnalytics = 'true';
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(MEASUREMENT_ID)}`;

    let active = true;
    script.onload = () => {
      if (active) setGaReady(true);
    };
    script.onerror = () => {
      if (active) setGaReady(false);
    };
    document.head.appendChild(script);

    return () => {
      active = false;
      script.onload = null;
      script.onerror = null;
      script.remove();
    };
  }, [preferences?.analytics]);

  useEffect(() => {
    if (!hasAnalyticsConsent() || !gaReady || !MEASUREMENT_ID || !pathname || !window.gtag) return;
    // Omit query strings, which can carry reset codes or other one-time credentials.
    window.gtag('event', 'page_view', { page_path: pathname, page_location: `${window.location.origin}${pathname}` });
  }, [gaReady, pathname, preferences]);

  const save = (analytics: boolean) => {
    let saved: ConsentPreferences;
    try {
      saved = saveConsent(analytics);
    } catch {
      // Storage blocked: keep the choice for this page session and avoid loading optional analytics.
      saved = { version: 1, savedAt: new Date().toISOString(), necessary: true, analytics: false };
      analytics = false;
    }
    analyticsTracker.setOptedOut(!analytics);
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('consent', 'update', { analytics_storage: analytics ? 'granted' : 'denied' });
    }
    setPreferences(saved);
    setAnalyticsChoice(analytics);
    setShowPreferences(false);
  };

  if (!ready) return null;

  return <>
    {preferences?.analytics && MEASUREMENT_ID && <>

    </>}

    {!preferences && <section aria-labelledby="consent-title" aria-describedby="consent-description" className="fixed inset-x-3 bottom-3 z-[90] mx-auto max-w-3xl rounded-2xl border border-[#D9DFE7] bg-white p-4 shadow-2xl sm:inset-x-6 sm:bottom-6 sm:p-5">
      <div className="flex items-start gap-3"><Cookie aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#2E7D32]" /><div className="min-w-0 flex-1"><h2 id="consent-title" className="font-bold text-[#1D1D1F]">Your privacy choices</h2><p id="consent-description" className="mt-1 text-sm leading-relaxed text-[#555]">Essential storage keeps sign-in and saved preferences working. Optional analytics, including learning activity analytics, stay off unless you allow them.</p>
        <div className="mt-3 flex flex-wrap gap-2"><button type="button" onClick={() => save(true)} className="rounded-lg bg-[#2E7D32] px-3 py-2 text-sm font-semibold text-white hover:bg-[#1B5E20]">Accept All</button><button type="button" onClick={() => save(false)} className="rounded-lg border border-[#D2D2D7] px-3 py-2 text-sm font-semibold text-[#1D1D1F] hover:bg-[#F5F5F7]">Reject Optional Cookies</button><button type="button" onClick={() => setShowPreferences(true)} className="rounded-lg px-3 py-2 text-sm font-semibold text-[#21652A] hover:bg-green-50"><span className="inline-flex items-center gap-1.5"><Settings2 aria-hidden="true" className="h-4 w-4" /> Manage Preferences</span></button></div>
      </div></div>
    </section>}

    {showPreferences && <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/40 p-3 sm:items-center" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowPreferences(false); }}>
      <section role="dialog" aria-modal="true" aria-labelledby="preferences-title" className="w-full max-w-lg rounded-2xl border border-[#E5E5EA] bg-white p-5 shadow-2xl sm:p-6">
        <div className="flex items-start justify-between gap-3"><div><h2 id="preferences-title" className="text-lg font-bold text-[#1D1D1F]">Cookie and analytics preferences</h2><p className="mt-1 text-sm text-[#555]">Preference version 1. Necessary storage is always on.</p></div><button type="button" onClick={() => setShowPreferences(false)} aria-label="Close preferences" className="rounded-full p-2 hover:bg-[#F5F5F7]"><X aria-hidden="true" className="h-4 w-4" /></button></div>
        <div className="mt-5 space-y-3"><div className="rounded-xl border border-[#E5E5EA] p-3"><div className="flex items-center justify-between gap-4"><div><p className="font-semibold text-[#1D1D1F]">Necessary</p><p className="text-xs text-[#666]">Authentication, security and saved consent choice.</p></div><span className="text-xs font-semibold text-[#21652A]">Always on</span></div></div><label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-[#E5E5EA] p-3"><span><span className="block font-semibold text-[#1D1D1F]">Optional analytics</span><span className="block text-xs text-[#666]">First-party learning analytics and Google Analytics 4 if configured.</span></span><input type="checkbox" checked={analyticsChoice} onChange={(event) => setAnalyticsChoice(event.target.checked)} className="h-5 w-5 accent-[#2E7D32]" /></label>{!MEASUREMENT_ID && <p className="flex items-start gap-2 text-xs text-[#666]"><BarChart3 aria-hidden="true" className="h-4 w-4 shrink-0" /> Google Analytics is not active because no measurement ID is configured.</p>}</div>
        <div className="mt-5 flex flex-wrap justify-end gap-2"><button type="button" onClick={() => save(false)} className="rounded-lg border border-[#D2D2D7] px-3 py-2 text-sm font-semibold">Reject Optional</button><button type="button" onClick={() => save(analyticsChoice)} className="rounded-lg bg-[#2E7D32] px-3 py-2 text-sm font-semibold text-white">Save Preferences</button></div>
      </section>
    </div>}
  </>;
}

export function CookiePreferencesButton() {
  return <button type="button" onClick={() => window.dispatchEvent(new Event('neb:manage-consent'))} className="text-left hover:text-[#1D1D1F] transition-colors">Cookie Preferences</button>;
}
