import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const read = (path: string) => readFileSync(path, 'utf8');
const requiredFiles = [
  'web/components/ui/motion/AnimatedPrimitives.tsx',
  'web/components/ui/motion/ToastProvider.tsx',
];
for (const path of requiredFiles) assert.equal(existsSync(path), true, `Missing motion component: ${path}`);

const primitives = read(requiredFiles[0]);
const toast = read(requiredFiles[1]);
const layout = read('web/app/layout.tsx');
const home = read('web/app/HomeClient.tsx');
const navbar = read('web/components/Navbar.tsx');
const chrome = read('web/components/PublicSiteChrome.tsx');
const css = read('web/app/globals.css');
const dashboard = read('web/app/dashboard/DashboardClient.tsx');
const csitDashboard = read('web/components/bachelors/CsitSemesterDashboard.tsx');
const csitCourseDetail = read('web/components/bachelors/CsitCourseDetailView.tsx');
const bachelorStore = read('web/lib/bachelorStore.ts');
const flashcards = read('web/components/FlashcardDeck.tsx');
const card3d = read('web/components/3d/Card3D.tsx');
const bookmark = read('web/components/BookmarkButton.tsx');
const mcq = read('web/components/PublishedMcqPlayer.tsx');
const analytics = read('web/components/StudentAnalyticsSection.tsx');
const successFeedback = read('web/components/ui/states/success-feedback.tsx');
const community = read('web/app/community/page.tsx');
const profile = read('web/app/profile/page.tsx');
const register = read('web/app/auth/register/RegisterClient.tsx');
const verifyEmail = read('web/app/auth/verify-email/page.tsx');
const contact = read('web/app/contact/page.tsx');

assert.match(primitives, /export function NumberOdometer/);
assert.match(primitives, /export function DurationOdometer/);
assert.match(primitives, /translateY\(-\$\{mounted \? digit : 0\}em\)/);
assert.match(primitives, /export function ScrambleText/);
assert.match(primitives, /useReducedMotion/);
assert.match(primitives, /export function AnimatedCheckmark/);
assert.match(primitives, /export function AvatarFanout/);
assert.match(primitives, /export function DepthCarousel/);
assert.match(primitives, /export function SwipeActionRow/);
assert.match(primitives, /data-swipe-ignore/);
assert.match(toast, /onMouseEnter=\{\(\) => setHovered\(true\)\}/);
assert.match(toast, /onFocusCapture=\{\(\) => setFocused\(true\)\}/);
assert.match(primitives, /role="img"/);

assert.match(toast, /export function ToastProvider/);
assert.doesNotMatch(toast, /AnimatePresence|framer-motion/, 'root toast stack stays out of the initial animation runtime');
assert.match(toast, /role="region" aria-label="Notifications"/, 'toast stack is exposed as a named notification landmark');
assert.match(toast, /slice\(-4\)/);
assert.match(toast, /role=\{toast\.variant === 'error' \? 'alert' : 'status'\}/);
assert.match(layout, /<ToastProvider>/);
assert.match(layout, /<ToastProvider>[\s\S]*<AnalyticsTrackerProvider>/);

assert.doesNotMatch(home, /ScrambleText/, 'homepage headline stays static to avoid post-paint layout shifts');
assert.match(home, /Learn Clearly\./, 'homepage keeps its first headline line');
assert.match(home, /Practice Smartly\./, 'homepage keeps its second headline line');
for (const href of [
  'href="/grades"',
  'href="/bachelors/csit"',
  'href="/subjects"',
  'href="/solutions?type=mcq#question-bank-mcq-practice"',
  'href="/contact#contact-neb-notes"',
]) assert.ok(home.includes(href), `Homepage destination changed: ${href}`);

assert.match(chrome, /public-route-enter/);
assert.match(navbar, /startViewTransition/);
assert.match(navbar, /--theme-ink-x/);
assert.match(navbar, /--theme-ink-y/);
assert.match(navbar, /localStorage\.setItem\('nebnotes-theme'/);
assert.match(css, /@keyframes theme-ink-reveal/);
assert.match(css, /\.motion-toast-stack/);
assert.match(css, /\.csit-course-nature-badge--warm[\s\S]*color: #FFDDAA/);
assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);

const studyStats = read('web/components/StudentStudyStats.tsx');
assert.match(dashboard, /<StudentStudyStats\s*\/>/, 'dashboard mounts the authoritative study statistics section');
assert.match(studyStats, /Authorization: \{ Bearer: `${token}` \}/, 'personal study statistics are requested with the authenticated Firebase token');
assert.match(studyStats, /fetch\('\/api\/analytics\/student'/, 'study statistics come from the existing authenticated analytics API');
assert.match(studyStats, /overview\.currentStreak/);
assert.match(studyStats, /overview\.longestStreak/);
assert.match(studyStats, /overview\.totalActiveDays/);

assert.match(dashboard, /<DepthCarousel/);
assert.match(dashboard, /<SwipeActionRow/);
assert.match(dashboard, /actionLabel="Remove course"/);
assert.match(dashboard, /<Reorder\.Group/);
assert.match(dashboard, /<AnimatePresence/);
assert.match(dashboard, /nebnotes-csit-course-order:\$\{user\.uid\}/);
assert.match(dashboard, /bachelorStore\.toggleSavedCourseWithSyncStatus/);
assert.match(dashboard, /Open Syllabus &amp; Materials/);
assert.match(dashboard, /\/bachelors\/csit\/semester-\$\{course\.semesterNumber\}\/\$\{course\.slug\}/);
assert.match(csitDashboard, /bachelorStore\.toggleSavedCourseWithSyncStatus/);
assert.match(csitDashboard, /savingCourseIds/);
assert.match(csitDashboard, /csit-course-nature-badge--warm/);
assert.match(csitDashboard, /AnimatedCheckmark/);
assert.match(bachelorStore, /toggleSavedCourseWithSyncStatus/);
assert.match(bachelorStore, /toggleUnitCompletedWithSyncStatus/);
assert.match(bachelorStore, /return true;[\s\S]*catch \{[\s\S]*return false;/);
assert.match(csitCourseDetail, /bachelorStore\.toggleSavedCourseWithSyncStatus/);
assert.match(csitCourseDetail, /bachelorStore\.toggleUnitCompletedWithSyncStatus/);
assert.match(csitCourseDetail, /<NumberOdometer value=\{completedCount\}/);
assert.match(csitCourseDetail, /AnimatedCheckmark/);
assert.match(csitCourseDetail, /useToast/);
assert.match(flashcards, /<NumberOdometer value=\{knownCards\.size\}/);
assert.match(flashcards, /AnimatedCheckmark/);
assert.match(bookmark, /dataStore\.toggleBookmark/);
assert.match(bookmark, /lesson_bookmarked/);
assert.match(bookmark, /useToast/);
assert.match(csitCourseDetail, /bachelorStore\.toggleSavedCourse/);
assert.match(csitCourseDetail, /bachelorStore\.toggleUnitCompleted/);
assert.match(card3d, /useReducedMotion/);
assert.match(card3d, /card-3d-layer/);
assert.match(card3d, /prefersReducedMotion \? \{\} :/);
assert.match(flashcards, /role="status"/);
assert.match(flashcards, /aria-label=\{\`\$\{knownCards\.size\} known/);

assert.match(community, /<AvatarFanout/);
assert.match(community, /community publishing is not connected yet/i);
assert.match(community, /post\.authorName\.split\(\/\\s\+\//);
assert.match(profile, /handleResendVerification/);
assert.match(profile, /handleReloadVerification/);
assert.match(profile, /resendVerificationEmail/);
assert.match(profile, /reloadUser/);
assert.match(successFeedback, /AnimatedCheckmark/);

assert.match(mcq, /const verifiedStudent = Boolean\(user\?\.emailVerified\)/);
assert.match(mcq, /if \(!verifiedStudent \|\| !user\)/);
assert.match(mcq, /\/api\/published-mcqs\/attempts/);
assert.match(mcq, /payload\.stored !== true/);
assert.match(mcq, /AnimatedCheckmark/);
assert.match(mcq, /disabled=\{[^}]*Boolean\(selectedOption\) \|\| submitting \|\| (?:\(!previewOnly && !verifiedStudent\)|!verifiedStudent)\}/);

assert.match(register, /isSubmittingRef\.current \|\| loading/);
assert.match(register, /if \(!turnstileToken\)/);
assert.match(register, /\/api\/auth\/verify-turnstile/);
assert.match(register, /signUpBachelorWithEmail/);
assert.match(register, /verificationEmailSent/);
assert.match(verifyEmail, /resendVerificationEmail/);
assert.match(verifyEmail, /handleCheckStatus/);
assert.match(verifyEmail, /emailVerified/);
assert.match(contact, /TurnstileWidget/);
assert.match(contact, /if \(!turnstileToken\)/);
assert.match(contact, /disabled=\{isSubmitting \|\| !turnstileToken\}/);
assert.match(analytics, /Authorization: `Bearer \$\{token\}`/);
assert.match(analytics, /NumberOdometer/);
assert.match(analytics, /DurationOdometer seconds=\{kpiStudySeconds\}/);
assert.match(analytics, /DurationOdometer seconds=\{ov\.todayStudySeconds\}/);
assert.match(analytics, /DurationOdometer seconds=\{ov\.weeklyStudySeconds\}/);
assert.match(analytics, /if \(!response\.ok\)/);
assert.match(analytics, /analyticsTracker\.setOptedOut\(optedOut\)/);

const lessonReader = read('web/app/subjects/[subjectId]/chapters/[chapterId]/ChapterNotesReaderClient.tsx');
const gradeDetail = read('web/app/grades/[grade]/GradeDetailClient.tsx');
const subjectsDirectory = read('web/app/subjects/page.tsx');
const subjectDetail = read('web/app/subjects/[subjectId]/page.tsx') + '\n' + read('web/app/subjects/[subjectId]/SubjectDetailPageContent.tsx');
const calendar = read('web/app/calendar/CalendarClient.tsx');
const calendarGrid = read('web/components/calendar/CalendarMonthGrid.tsx');
const notices = read('web/app/notices/page.tsx') + '\n' + read('web/app/notices/NoticesPageContent.tsx');
const signInCard = read('web/components/ui/sign-in-card-2.tsx');
const login = read('web/app/auth/login/LoginClient.tsx');
const adminEditor = read('web/components/admin/StitchEditorialWorkspace.tsx');
const adminMedia = read('web/components/admin/AdminMediaManager.tsx');
const managedContentManager = read('web/components/admin/SchoolContentManager.tsx');
const breadcrumb = read('web/components/Breadcrumb.tsx');
const mathSolution = read('web/components/MathSolutionLayout.tsx');
const calendarDayModal = read('web/components/calendar/CalendarDayModal.tsx');
const homepage = read('web/app/HomeClient.tsx');
const gradesDirectory = read('web/app/grades/page.tsx');

assert.match(lessonReader, /Lesson text reading progress/);
assert.match(lessonReader, /aria-valuenow=\{readingProgress\}/);
assert.match(lessonReader, /const updateActiveSection = \(\) =>/);
const sectionNavigationHandlerStart = lessonReader.indexOf('const activateSectionFromNavigation =');
const sectionNavigationHandlerEnd = lessonReader.indexOf('const [searchQuery', sectionNavigationHandlerStart);
assert.ok(sectionNavigationHandlerStart >= 0 && sectionNavigationHandlerEnd > sectionNavigationHandlerStart, 'lesson section navigation handler must remain present');
const sectionNavigationHandler = lessonReader.slice(sectionNavigationHandlerStart, sectionNavigationHandlerEnd);
assert.match(sectionNavigationHandler, /sectionNavigationOverrideRef\.current = section/);
assert.match(sectionNavigationHandler, /setActiveLearningSection\(section\)/);
assert.match(sectionNavigationHandler, /scrollingElement\.style\.setProperty\('scroll-behavior', 'auto', 'important'\)/);
assert.match(sectionNavigationHandler, /window\.requestAnimationFrame\(\(\) =>/);
assert.match(sectionNavigationHandler, /scrollingElement\.style\.removeProperty\('scroll-behavior'\)/);
assert.doesNotMatch(sectionNavigationHandler, /event\.preventDefault\(\)|window\.history\.pushState|target\.scrollIntoView/);
assert.match(lessonReader, /href="#section-mcqs"\s+onClick=\{\(\) => activateSectionFromNavigation\('mcqs'\)\}/);
assert.match(lessonReader, /href="#section-lesson-text"\s+onClick=\{\(\) => \{\s*activateSectionFromNavigation\('notes'\);/);
assert.match(lessonReader, /href="#section-questions"\s+onClick=\{\(\) => \{\s*activateSectionFromNavigation\('questions'\);/);
assert.match(lessonReader, /const releaseNavigationOverride = \(\) => \{/);
assert.match(lessonReader, /const handleReaderScroll = \(\) => updateActiveSection\(\);/);
assert.match(lessonReader, /window\.addEventListener\('wheel', releaseNavigationOverride, \{ passive: true \}\)/);
assert.match(lessonReader, /window\.addEventListener\('touchstart', releaseNavigationOverride, \{ passive: true \}\)/);
assert.match(lessonReader, /window\.addEventListener\('keydown', releaseNavigationOverrideOnKeyDown\)/);
assert.match(lessonReader, /window\.addEventListener\('scroll', handleReaderScroll, \{ passive: true \}\)/);
assert.match(lessonReader, /sectionNavigationOverrideRef\.current = null/);
assert.doesNotMatch(lessonReader, /navigationReleaseTimer|navigationReleaseRequested/);
assert.match(lessonReader, /getBoundingClientRect\(\)\.top <= readingLine/);
assert.match(lessonReader, /data-active=\{activeLearningSection === 'questions' && selectedType === 'all'\}/);
assert.match(lessonReader, /lesson-mobile-toc-panel/);
assert.match(lessonReader, /aria-expanded=\{isMobileDrawerOpen\}/);
assert.match(lessonReader, /event.key === 'Escape'/);
assert.match(lessonReader, /prefersReducedMotion \? 0 : 0.18/);
assert.match(lessonReader, /aria-pressed=\{readingTextFontSize === 'base'\}/);
assert.match(gradeDetail, /aria-pressed=\{selectedStream === stream\.id\}/);
assert.match(gradeDetail, /HIGHER_SECONDARY_STREAMS/);
assert.match(gradeDetail, /subjectMatchesCategoryFilter/);
assert.match(gradeDetail, /flex-wrap/);
assert.doesNotMatch(gradeDetail.slice(gradeDetail.indexOf('/* Stream Filter Pills */'), gradeDetail.indexOf('/* Scope Counter & Secondary Filter */')), /overflow-x-auto/);
assert.match(gradeDetail, /grade-subject-card/);
assert.match(subjectsDirectory, /Clear subject search/);
assert.match(subjectsDirectory, /subject-results-count/);
assert.match(subjectDetail, /aria-pressed=\{selectedFilter === 'section:language'\}/);
assert.match(calendar, /CalendarMonthGrid/);
assert.doesNotMatch(calendar, /CalendarWeekView|CalendarDayView|CalendarAgendaView|CalendarYearView|CalendarDateConverter|CalendarSearch/);
assert.match(calendar, /calendar-content-transition/);
assert.match(calendarGrid, /aria-pressed=\{Boolean\(isSelected\)\}/);
assert.match(calendarGrid, /day\.dayAD/);
assert.match(calendarGrid, /day\.dayBS/);
assert.match(calendarGrid, /calendar-day-secondary/);
assert.match(notices, /aria-pressed=\{selectedCategory === cat\}/);
assert.match(notices, /notice-card-interactive/);
assert.match(navbar, /site-navigation-drawer/);
assert.match(navbar, /site-nav-menu/);
assert.match(css, /micro-drawer-enter/);
assert.match(css, /lesson-reading-progress__fill/);
assert.match(css, /prefers-reduced-motion:reduce/);
assert.match(signInCard, /aria-pressed=\{showPassword\}/);
assert.match(register, /aria-pressed=\{showPassword\}/);
assert.match(adminEditor, /aria-pressed=\{selectedKey === item.key\}/);
assert.match(managedContentManager, /aria-pressed=\{selectedId === item.id\}/);
assert.match(css, /admin-content-library-item\[aria-pressed="true"\]/);
assert.match(navbar, /navLinkState\('\/study-tools'\)/);
assert.match(navbar, /navLinkState\('\/about'\)/);
assert.match(dashboard, /dashboard-undo-banner/);
assert.match(dashboard, /handleUndoRemoval/);
assert.match(dashboard, /dataStore\.toggleBookmark\(bookmark\)/);
assert.match(lessonReader, /handleCopyLessonLink/);
assert.match(lessonReader, /Lesson link copied/);
assert.match(adminMedia, /aria-valuenow=\{uploadPercent \?\? 0\}/);
assert.match(adminMedia, /admin-media-dropzone/);
assert.match(managedContentManager, /data-save-state=\{autoSaveState\}/);
assert.match(managedContentManager, /admin-student-preview/);
assert.match(managedContentManager, /admin-version-history/);
assert.match(breadcrumb, /aria-current=\{isLast \? 'page' : undefined\}/);
assert.match(mathSolution, /math-solution-step/);
assert.match(calendarDayModal, /calendar-day-modal-panel/);
assert.match(homepage, /homepage-search-trigger/);
assert.match(homepage, /homepage-notice-card/);
assert.match(gradesDirectory, /grade-directory-card/);

// These are intentional non-regression checks: motion work must not weaken either auth flow.
assert.match(login, /\/api\/auth\/verify-turnstile/);
assert.match(login, /if \(!turnstileToken\)/);
assert.match(login, /signInWithEmail\(email\.trim\(\), password, rememberMe\)/);
assert.match(register, /\/api\/auth\/verify-turnstile/);
assert.match(register, /if \(!turnstileToken\)/);
assert.match(register, /signUpBachelorWithEmail/);
assert.match(register, /verificationEmailSent/);

console.log('PASS: Shared motion system, reader progress, active navigation, grade/subject filters, calendar/notices, admin selection, reduced motion, and protected auth flows verified.');
