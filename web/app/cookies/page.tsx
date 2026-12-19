import type { Metadata } from 'next';
import { Breadcrumb } from '../../components/Breadcrumb';
import { CookiePreferencesButton } from '../../components/CookieConsent';

export const metadata: Metadata = {
  title: 'Cookie and Browser Storage Policy | NEB Notes Nepal',
  description: 'How NEB Notes Nepal uses necessary browser storage and optional analytics.',
  alternates: { canonical: '/cookies' },
};

export default function CookiePolicyPage() {
  return <main className="mx-auto min-h-screen max-w-4xl space-y-7 bg-white px-4 py-10 sm:px-6 lg:px-8">
    <Breadcrumb items={[{ label: 'Cookie Policy' }]} />
    <header className="border-b border-[#E5E5EA] pb-6"><p className="text-xs font-bold uppercase tracking-wider text-[#2E7D32]">Browser storage choices</p><h1 className="mt-2 text-3xl font-bold tracking-tight text-[#1D1D1F] sm:text-4xl">Cookie Policy</h1><p className="mt-3 text-sm leading-relaxed text-[#555]">The application uses browser storage as well as provider features. Local storage and session storage are not cookies.</p><p className="mt-2 text-xs text-[#777]">Reviewed: 13 December 2026</p></header>
    <div className="space-y-6 text-sm leading-7 text-[#303038]">
      <section><h2 className="text-lg font-bold text-[#1D1D1F]">Necessary application storage</h2><p className="mt-2">The site stores consent preferences in local storage (key <code>neb_cookie_consent</code>), including the consent version, time and analytics choice. It also uses local browser storage for bookmarks and study progress, active account state and Firebase Authentication persistence. An analytics session identifier is kept in session storage when optional learning analytics are enabled. These are browser storage mechanisms, not cookies.</p></section>
      <section><h2 className="text-lg font-bold text-[#1D1D1F]">Optional analytics</h2><p className="mt-2">First-party learning analytics and Google Analytics 4 are disabled until you allow analytics. Google Analytics loads only if the owner configures a valid measurement ID and you grant consent. You can reject analytics without losing sign-in or core learning resources. Changing your choice stops future optional analytics; it does not erase records already sent to a provider or stored in D1.</p></section>
      <section><h2 className="text-lg font-bold text-[#1D1D1F]">Third-party cookies and embedded services</h2><p className="mt-2">Firebase Authentication, Cloudflare Turnstile and embedded or linked providers may use their own browser technologies under their respective policies. Whether a provider sets a cookie can depend on the sign-in, challenge or embedded feature used. This website does not claim that every browser session contains no third-party cookies.</p></section>
      <section><h2 className="text-lg font-bold text-[#1D1D1F]">Manage your choice</h2><p className="mt-2">Use the control below or Cookie Preferences in the site footer at any time. You can also clear this site’s browser storage in your browser settings; doing so may sign you out or remove locally saved study preferences.</p><div className="mt-4"><CookiePreferencesButton /></div></section>
      <section><h2 className="text-lg font-bold text-[#1D1D1F]">Policy updates</h2><p className="mt-2">This notice will be updated when the site’s browser storage or analytics integrations materially change.</p></section>
    </div>
  </main>;
}
