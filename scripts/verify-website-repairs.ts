import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { filterCourseWideResources } from '../shared/data/bachelors/resourceAccessPolicy';

const root = resolve(__dirname, '..');
const read = (path: string) => readFileSync(resolve(root, path), 'utf8');

const resources = [
  { id: 'unit-1', unitNumber: 1 },
  { id: 'unit-2', unitNumber: 2 },
  { id: 'csc115-practicals', unitNumber: undefined },
];
assert.deepEqual(filterCourseWideResources(resources, false).map((item) => item.id), ['unit-1']);
assert.deepEqual(filterCourseWideResources(resources, true).map((item) => item.id), resources.map((item) => item.id));

const api = read('web/app/api/bachelors/resources/route.ts');
assert.match(api, /verifyVerifiedStudentRequest\(req\.headers\)/, 'protected unit API authentication');
assert.match(api, /filterCourseWideResources\(/, 'course-wide public resource filter');
assert.doesNotMatch(api, /publicCsc115Practicals|publicPracticalIds/, 'no public practical exception');
const storageRules = read('storage.rules');
assert.match(storageRules, /match \/bachelors\/protected\/\{allPaths=\*\*\}[\s\S]*?allow read: if isEmailVerified\(\) \|\| isAdmin\(\);/);

const subjectPage = read('web/app/subjects/[subjectId]/page.tsx');
assert.doesNotMatch(subjectPage, /पाठ्यक्रम अवलोकन|g12-nepali-curriculum-table/);
const home = read('web/app/HomeClient.tsx');
assert.doesNotMatch(home, /MiniNepalCalendar|ACADEMIC_CALENDAR_EVENTS|Nepal Academic Calendar/);
assert.ok(home.includes('href="/bachelors/csit"'), 'TU B.Sc. CSIT remains directly linked in the homepage hero');
assert.match(home, /TU B\.Sc\. CSIT/);
assert.doesNotMatch(home, /Authoritative Platform|सिक्ने नयाँ तरिका, सफलताको सुनौलो बाटो/);
const dateLabels = read('web/lib/nepalDateLabels.ts');
const homePage = read('web/app/page.tsx');
assert.ok(dateLabels.includes("NepaliDate.today('Asia/Kathmandu')"), 'homepage date is calculated in Nepal time');
assert.match(home, /TODAY&apos;S DATE · आजको मिति/);
assert.match(dateLabels, /toNepaliDigits\(nepaliToday\.day\)/);
assert.match(dateLabels, /toLocaleDateString\('en-US'/, 'English calendar date is formatted explicitly');
assert.match(homePage, /const initialToday = getHomepageDateLabels\(\)/, 'homepage date is server-rendered before hydration');
assert.match(homePage, /<HomeClient initialToday=\{initialToday\}/, 'initial server date is passed into the client component');
assert.match(home, /useState<HomepageDateLabels>\(initialToday\)/, 'homepage date state starts populated to avoid cumulative layout shift');
assert.doesNotMatch(home, /ScrambleText/, 'homepage headline does not run a post-paint text animation');
assert.match(home, /const SearchModal = dynamic\(/, 'homepage search modal is split from initial JavaScript');
assert.match(home, /searchOpen && <SearchModal/, 'homepage search modal only mounts when requested');
const quickAccessStart = home.indexOf('<section aria-labelledby="quick-start-heading"');
const quickAccessEnd = home.indexOf('</section>', quickAccessStart);
assert.ok(quickAccessStart >= 0 && quickAccessEnd > quickAccessStart, 'homepage quick-access card exists');
const quickAccess = home.slice(quickAccessStart, quickAccessEnd);
assert.match(quickAccess, /href="\/subjects"/, 'Chapter Notes opens the subject and chapter directory');
assert.match(quickAccess, /href="\/solutions\?type=mcq#question-bank-mcq-practice"/, 'Practice Questions opens filtered MCQ practice');
assert.match(quickAccess, /href="\/contact#contact-form"/, 'Contact Us targets the feedback form');
assert.doesNotMatch(quickAccess, /href="\/grades"|href="\/bachelors\/csit"|Start from your curriculum|School &amp; University Directories/);
assert.match(home, /bg-white hover:bg-\[#F1F7F3\]/, 'Explore All Grades uses a light neutral/green treatment');
assert.doesNotMatch(home, /Ctrl \/ ⌘ K/, 'homepage search button hides the keyboard shortcut hint');
const navbarSearch = read('web/components/Navbar.tsx');
assert.doesNotMatch(navbarSearch, /Ctrl\/Command\+K/, 'navbar search tooltip hides the keyboard shortcut hint');
assert.match(navbarSearch, /event\.metaKey \|\| event\.ctrlKey/);
assert.match(navbarSearch, /event\.key\.toLowerCase\(\) === 'k'/, 'Ctrl/Command+K search shortcut remains functional');
assert.match(home, /bg-\[#2E7D32\] hover:bg-\[#1B5E20\] text-white/, 'TU B.Sc. CSIT uses a solid dark-green background with white text');
const solutions = read('web/app/solutions/page.tsx');
assert.match(solutions, /useState\(initialType === 'mcq'\)/, 'MCQ filter opens the attempt panel by default');
assert.match(solutions, /setMcqPracticeOpen\(nextType === 'mcq'\)/, 'MCQ filter keeps the attempt panel open');
assert.match(solutions, /id="question-bank-mcq-practice"/, 'MCQ practice anchor exists');
const contactPage = read('web/app/contact/page.tsx');
assert.match(contactPage, /id="contact-form"/, 'contact form has a direct scroll target');
const miniCalendar = read('web/components/calendar/MiniNepalCalendar.tsx');
assert.match(miniCalendar, /getCurrentNepalDate/);
assert.match(miniCalendar, /generateBSMonthGrid/);
assert.match(miniCalendar, /Previous month/);
assert.match(miniCalendar, /Next month/);

const layout = read('web/app/layout.tsx');
const globalStyles = read('web/app/globals.css');
const fontLoader = read('web/components/GoogleFontsLoader.tsx');
const gradeExplorer = read('web/components/3d/GradeExplorer3D.tsx');
const globalStylesForA11y = read('web/app/globals.css');
const toastProvider = read('web/components/ui/motion/ToastProvider.tsx');
assert.match(layout, /GoogleFontsLoader/, 'route-aware Google Fonts loader is mounted');
assert.doesNotMatch(layout, /fonts\\.googleapis\\.com|fonts\\.gstatic\\.com|apis\\.google\\.com/, 'third-party origins are not preconnected on every route');
assert.doesNotMatch(globalStyles, /fonts\\.googleapis\\.com\\/css2/, 'Google Fonts are not render-blocking CSS imports');
assert.match(fontLoader, /usePathname/, 'font loading is scoped to the active route');
assert.match(fontLoader, /pathname === '\\/'/, 'optional web fonts are skipped on the homepage first load');
assert.match(fontLoader, /useEffect/, 'non-critical Devanagari fonts load after hydration');
const firebase = read('web/lib/firebase.ts');
const authContext = read('web/lib/authContext.tsx');
assert.match(firebase, /initializeAuth\\(app/, 'Firebase auth uses explicit lightweight initialization');
assert.match(firebase, /indexedDBLocalPersistence[\\s\\S]*browserLocalPersistence[\\s\\S]*browserSessionPersistence/, 'all supported auth persistence modes remain enabled');
assert.doesNotMatch(firebase, /getAuth\\(app\\)/, 'Firebase popup resolver is not eagerly initialized site-wide');
assert.match(authContext, /signInWithPopup\\(auth, provider, browserPopupRedirectResolver\\)/, 'Google sign-in still gets the popup resolver on demand');
assert.doesNotMatch(gradeExplorer, /Card3D|Card3DLayer/, 'homepage grade cards avoid the 3D animation runtime');
assert.match(gradeExplorer, /text-\[#4F5B52\]/, 'grade-card secondary labels use accessible contrast');
assert.match(gradeExplorer, /text-\[#004B80\]/, 'NEB badge text uses accessible contrast');
assert.match(gradeExplorer, /homepage-grade-card-title/, 'grade card title has an explicit dark-theme contrast hook');
assert.match(gradeExplorer, /homepage-grade-card-nepali/, 'Nepali grade label has an explicit dark-theme contrast hook');
assert.match(gradeExplorer, /homepage-grade-card-secondary/, 'grade counts and CTA have explicit dark-theme contrast hooks');
assert.ok(globalStylesForA11y.includes('.homepage-grade-card-title {') && globalStylesForA11y.includes('color: #F1F6F2 !important'), 'dark homepage grade-card titles use a high-contrast color');
assert.ok(globalStylesForA11y.includes('.homepage-grade-card-secondary {') && globalStylesForA11y.includes('color: #C4D8C9 !important'), 'dark homepage grade-card secondary labels use a high-contrast color');
assert.match(toastProvider, /role="region" aria-label="Notifications"/, 'notification stack uses a permitted labelled landmark');
assert.doesNotMatch(toastProvider, /framer-motion|AnimatedCheckmark/, 'root toast provider does not pull the animation runtime into initial JavaScript');

const siteIdentity = read('web/lib/siteIdentity.ts');
assert.match(siteIdentity, /neb-notes-logo-optimized\.webp/, 'official logo schema references the optimized derivative');
const sourceLogoPath = resolve(root, 'web/public/neb-notes-logo.png');
const optimizedLogoPath = resolve(root, 'web/public/neb-notes-logo-optimized.webp');
assert.ok(existsSync(sourceLogoPath), 'canonical official logo source remains preserved');
assert.ok(existsSync(optimizedLogoPath), 'build-generated optimized logo is present');
assert.ok(statSync(optimizedLogoPath).size < statSync(sourceLogoPath).size, 'optimized WebP is smaller than the original PNG');
assert.match(layout, /favicon\.ico/);
assert.match(layout, /apple-touch-icon\.png/);
assert.ok(existsSync(resolve(root, 'web/public/favicon-16x16.png')));
assert.ok(existsSync(resolve(root, 'web/public/favicon-32x32.png')));
assert.match(layout, /og-nebnotes\.png/);
assert.match(read('web/app/not-found.tsx'), /Page not found/);
const png = readFileSync(resolve(root, 'web/public/og-nebnotes.png'));
assert.equal(png.readUInt32BE(16), 1200);
assert.equal(png.readUInt32BE(20), 630);
const chrome = read('web/components/PublicSiteChrome.tsx');
assert.match(chrome, /hasNavigated \\? 'public-site-main public-route-enter'/, 'route entrance animation is applied only after client navigation');
const navbar = read('web/components/Navbar.tsx');
assert.match(navbar, /aria-label="Sign in to NEB Notes Nepal"/, 'mobile sign-in icon link has an accessible name');
assert.match(navbar, /const SearchModal = dynamic\(/, 'navbar search modal is deferred until opened');

assert.match(navbar, /Student Dashboard/);
assert.match(navbar, /Primary navigation/);
assert.match(navbar, /Exam Preparation/);
assert.match(navbar, /href="\/notices"/);
const login = read('web/app/auth/login/LoginClient.tsx');
assert.match(login, /Secure Administrator Sign In/);

console.log('Website repair regressions passed.');
