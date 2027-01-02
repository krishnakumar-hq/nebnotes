import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { hasAnalyticsConsent, readConsent, saveConsent, trackAnalyticsEvent } from '../lib/consent';
import { HOME_METADATA, SITE_ORIGIN, SITE_URL } from '../lib/siteIdentity';

const values = new Map<string, string>();
const events: string[] = [];
const gaEvents: Array<{ name: string; params: unknown }> = [];
const browserWindow = {
  localStorage: {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => values.set(key, value),
    removeItem: (key: string) => values.delete(key),
  },
  dispatchEvent: (event: Event) => { events.push(event.type); return true; },
  gtag: (...args: unknown[]) => { gaEvents.push({ name: String(args[1]), params: args[2] }); },
  location: { pathname: '/privacy' },
} as unknown as Window;
Object.defineProperty(globalThis, 'window', { value: browserWindow, configurable: true });

assert.equal(readConsent(), null, 'first visit has no stored choice');
assert.equal(hasAnalyticsConsent(), false, 'analytics are off before consent');
trackAnalyticsEvent('page_view', { page_path: '/privacy' });
assert.equal(gaEvents.length, 0, 'analytics are not sent before consent');

const rejected = saveConsent(false);
assert.equal(rejected.necessary, true);
assert.equal(rejected.analytics, false);
assert.ok(Number.isFinite(Date.parse(rejected.savedAt)), 'consent time is a real ISO timestamp');
assert.equal(readConsent()?.version, 1);
assert.equal(hasAnalyticsConsent(), false, 'rejecting optional analytics stays rejected');

saveConsent(true);
assert.equal(hasAnalyticsConsent(), true, 'accepting analytics updates the saved preference');
trackAnalyticsEvent('student_dashboard_view');
assert.equal(gaEvents.length, 1, 'a consented, privacy-safe event can be sent');
assert.deepEqual(gaEvents[0], { name: 'student_dashboard_view', params: {} });
saveConsent(false);
trackAnalyticsEvent('page_view');
assert.equal(gaEvents.length, 1, 'changing preferences stops subsequent analytics');
assert.ok(events.length >= 3, 'preference changes notify the page');

const root = process.cwd();
const read = (path: string) => readFileSync(join(root, path), 'utf8');
const nav = read('web/components/Navbar.tsx');
const footer = read('web/components/Footer.tsx');
const home = read('web/app/HomeClient.tsx');
const homePage = read('web/app/page.tsx');
const gradeExplorer = read('web/components/3d/GradeExplorer3D.tsx');
const gradesIndex = read('web/app/grades/page.tsx');

const contact = read('web/app/api/contact/route.ts');
const contactPage = read('web/app/contact/ContactPageFallback.tsx');
const contactRoute = read('web/app/contact/page.tsx');
const contributePage = read('web/app/contribute-notes/ContributeNotesPageFallback.tsx');
const contributeRoute = read('web/app/contribute-notes/page.tsx');
const solver = read('web/app/api/solver/route.ts');
const pdfProxy = read('web/app/api/proxy-pdf/route.ts');
const sitemap = read('web/app/sitemap.ts');

for (const grade of ['12', '11', '10', '9', '8', '7', '6']) assert.ok(nav.includes(`'${grade}'`));
assert.ok(nav.includes('aria-modal="true"') && nav.includes('Escape'), 'drawer supports modal semantics and Escape');
assert.ok(nav.includes('Primary navigation') && nav.includes('Exam Preparation') && nav.includes('href="/notices"'));
assert.ok(read('web/app/auth/login/LoginClient.tsx').includes('href="/admin/login"') && read('web/app/auth/login/LoginClient.tsx').includes('ADMINISTRATOR PORTAL'), 'administrator entry remains available from the student sign-in page');
assert.ok(nav.includes('h-0.5 w-5') && !nav.includes('xl:hidden shrink-0 p-1.5'), 'desktop and mobile share a visible hamburger');

assert.ok(gradeExplorer.includes("import { gradeCatalog }") && !gradeExplorer.includes("lib/dataStore"), 'homepage grade explorer avoids importing the full study-content store');
assert.ok(gradeExplorer.includes('gradeCatalog.getGrades()') && gradeExplorer.includes('gradeCatalog.getSubjects('), 'homepage grade explorer uses lightweight grade summaries');
assert.ok(gradesIndex.includes("import { gradeCatalog }") && !gradesIndex.includes("lib/dataStore"), 'grades directory avoids importing the full study-content store');
assert.ok(gradesIndex.includes('gradeCatalog.getGrades()') && gradesIndex.includes('gradeCatalog.getSubjects('), 'grades directory uses lightweight grade summaries');

for (const [label, source] of [
  ['Navbar', nav],
  ['Footer', footer],
  ['Homepage', home],
  ['Homepage grade cards', gradeExplorer],
  ['Grades directory', gradesIndex],
] as const) {
  const linkTags = source.match(/<Link\b[^>]*>/g) ?? [];
  assert.ok(linkTags.length > 0 && linkTags.every((tag) => tag.includes('prefetch={false}')), `${label} links must not automatically prefetch routes`);
}

const secondaryNavigation = nav.split('aria-label="Secondary navigation"')[1] || '';
assert.ok(
  secondaryNavigation.includes('href="/calendar"') &&
    secondaryNavigation.includes('Academic Calendar') &&
    !footer.includes('href="/calendar"'),
  'Academic Calendar is available from the secondary navigation, not the footer',
);
assert.ok(nav.includes('Updates &amp; Community') && nav.includes('href="/results"') && nav.includes('href="/about"') && nav.includes('href="/community"'), 'secondary routes remain accessible in the drawer');
assert.ok(
  !home.includes('MiniNepalCalendar') &&
    home.includes('TODAY&apos;S DATE · आजको मिति') &&
    home.includes('Chapter Notes') &&
    home.includes('Practice Questions') &&
    home.includes('Contact Us'),
  'homepage keeps compact bilingual date and the three approved quick links',
);
assert.ok(!home.includes('/images/csit/'), 'homepage does not use decorative CSIT course diagrams');
for (const rejected of ['Notice Board', 'Smart Study Tools', 'Engineered for Exam Confidence', 'AI Question Solver', 'Active Recall Suite']) {
  assert.ok(!home.includes(rejected), `homepage excludes the rejected ${rejected} section`);
}
assert.ok(!home.includes('ACADEMIC_CALENDAR_EVENTS') && !home.includes('Nepal Academic Calendar'));
assert.equal(HOME_METADATA.alternates?.canonical, '/', 'homepage canonical remains at the root path');
assert.equal(SITE_ORIGIN, 'https://nebnotes.pages.dev', 'homepage identity uses the configured production origin');
assert.equal(HOME_METADATA.openGraph?.url, SITE_URL, 'homepage Open Graph URL matches the canonical site URL');
assert.ok(contact.includes("action: 'contact'") && contact.includes('TURNSTILE_SECRET_KEY'));
assert.ok(contactPage.includes('action="contact"') && contactPage.includes('turnstileToken'));
assert.ok(contactPage.includes('id="contact-neb-notes"'), 'Contact page has its own destination');
assert.ok(contactPage.includes('Contact NEB Notes Nepal') && contactPage.includes('Student Feedback & Suggestions'), 'Contact page keeps only the Contact heading and feedback experience');
assert.ok(contactPage.includes('<SocialLinks variant="contact" />') && contactPage.includes('id="contact-form"'), 'Contact page retains official accounts and the feedback form');
assert.ok(!/contribut/i.test(contactPage), 'Contact page contains no contribution section, wording or action');
assert.ok(contactRoute.includes('ContactPageFallback'), 'Contact route preserves the verified form fallback');
assert.ok(contributeRoute.includes('ContributeNotesPageFallback'), 'Contribute route preserves its original content fallback');
assert.ok(contributePage.includes('Contribute Notes') && contributePage.includes('Email Your Contribution'), 'Contribution page contains its contribution options');
assert.ok(!/Contact NEB Notes Nepal|Student Feedback & Suggestions|SocialLinks|contact-form|Contact Us/i.test(contributePage), 'Contribution page contains no contact or feedback UI');
assert.ok(home.includes('href="/contact#contact-neb-notes"'), 'homepage Contact Us points to the Contact page');
assert.ok(footer.includes('href="/contact#contact-neb-notes"') && footer.includes('href="/contribute-notes"'), 'footer Contact and Contribute links open separate pages');
assert.ok(nav.includes('href="/contact#contact-neb-notes"'), 'navigation Contact link points to the Contact page');
assert.ok(sitemap.includes("'/contribute-notes'"), 'dedicated contribution page is included in the sitemap');
assert.ok(!solver.includes('Access-Control-Allow-Origin') && !pdfProxy.includes('Access-Control-Allow-Origin'));
assert.ok(!sitemap.includes("'/dashboard'"), 'private dashboard is not submitted to search engines');
assert.ok(read('web/app/robots.ts').includes("'/dashboard'"), 'private dashboard is disallowed in robots metadata');
for (const route of ['dashboard', 'profile', 'admin', 'auth']) {
  assert.ok(read(`web/app/${route}/layout.tsx`).includes('index: false'), `/${route} has noindex metadata`);
}
for (const route of ['privacy', 'terms', 'cookies']) {
  assert.ok(read(`web/app/${route}/page.tsx`).length > 0, `/${route} route exists`);
  assert.ok(sitemap.includes(`'/${route}'`), `/${route} is in the sitemap`);
}
assert.ok(read('web/app/editor-preview/page.tsx').includes("process.env.NODE_ENV !== 'development'"));
assert.ok(read('web/app/dev/math-rendering-test/page.tsx').includes("process.env.NODE_ENV !== 'development'"));

const adminGuard = read('web/components/admin/AdminPortalNavigationGuard.tsx');
const adminLayout = read('web/app/admin/layout.tsx');
const adminDashboard = read('web/app/admin/AdminDashboardClient.tsx');
const adminShell = read('web/components/admin/AdminShell.tsx');
const adminProfile = read('web/app/admin/profile/AdminProfileClient.tsx');
assert.ok(adminLayout.includes('<AdminPortalNavigationGuard>') && adminLayout.includes('<AdminMutationReauthProvider>{children}</AdminMutationReauthProvider>') && adminLayout.includes('</AdminPortalNavigationGuard>'), 'all admin routes are wrapped by both the exit guard and server-enforced mutation reauthentication provider');
assert.ok(adminGuard.includes("const STUDENT_PORTAL_PATH = '/dashboard'") && adminGuard.includes('router.replace(STUDENT_PORTAL_PATH)'), 'confirmed exit opens the student dashboard');
assert.ok(adminGuard.includes('Your account will remain signed in') && !adminGuard.includes('signOutUser'), 'portal exit never signs out the Firebase account');
assert.ok(adminGuard.includes("fetch('/api/admin/session'") && adminGuard.includes("method: 'DELETE'") && adminGuard.includes('keepalive: true'), 'portal exit clears only the admin cookie before leaving');
assert.ok(adminGuard.includes('if (!response.ok)') && adminGuard.includes('You are still in the Admin Portal'), 'portal exit stays in admin if its cookie cannot be cleared');
assert.ok(adminGuard.includes("addEventListener('popstate'") && adminGuard.includes("addEventListener('beforeunload'"), 'browser Back/swipe and page unload are guarded');
assert.ok(adminGuard.includes("event.preventDefault();") && adminGuard.includes('requestAdminPortalExit();'), 'same-tab links outside the admin area require confirmation');
assert.ok(adminDashboard.includes('window.history.pushState') && adminDashboard.includes('__nebNotesAdminTab'), 'admin section changes create navigable browser history entries');
assert.ok(adminDashboard.includes("window.addEventListener('popstate', handleAdminTabPopState)"), 'browser Back restores the preceding admin section');
assert.ok(adminShell.includes('requestAdminPortalExit') && !adminShell.includes('onSignOut'), 'admin shell exit control requests portal exit instead of account sign-out');
assert.ok(adminProfile.includes('requestAdminPortalExit') && !adminProfile.includes('signOutUser'), 'admin profile exit preserves the signed-in account');
assert.ok(adminDashboard.includes('requestAdminPortalExit') && !adminDashboard.includes('signOutUser'), 'admin settings exit preserves the signed-in account');

console.log('Consent choices, GA opt-in, navigation structure, contact Turnstile, same-origin APIs, legal routes and development-route guards passed.');
