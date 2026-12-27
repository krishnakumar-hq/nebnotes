import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path: string) => readFileSync(path, 'utf8');

// 1. Verify all seven shared UI state components exist with accessible semantics
const empty = read('web/components/ui/states/empty-state.tsx');
const loading = read('web/components/ui/states/loading-state.tsx');
const error = read('web/components/ui/states/error-state.tsx');
const success = read('web/components/ui/states/success-feedback.tsx');
const disabled = read('web/components/ui/states/disabled-reason.tsx');
const offline = read('web/components/ui/states/offline-indicator.tsx');
const skeleton = read('web/components/ui/states/skeleton.tsx');
const barrel = read('web/components/ui/states/index.ts');
const gradePage = read('web/app/grades/[grade]/page.tsx');
const csitPage = read('web/app/bachelors/csit/page.tsx');
const csitClientOnly = read('web/components/bachelors/CsitSemesterDashboardClientOnly.tsx');
const csitDashboard = read('web/components/bachelors/CsitSemesterDashboard.tsx');
const mcqPlayer = read('web/components/PublishedMcqPlayer.tsx');
const calendar = read('web/app/calendar/CalendarClient.tsx');
const analytics = read('web/components/StudentAnalyticsSection.tsx');
const studentDashboard = read('web/app/dashboard/DashboardClient.tsx');
const profile = read('web/app/auth/complete-profile/page.tsx');
const login = read('web/app/auth/login/LoginClient.tsx');
const register = read('web/app/auth/register/RegisterClient.tsx');
const signInCard = read('web/components/ui/sign-in-card-2.tsx');
const contact = read('web/app/contact/page.tsx');
const verifyEmail = read('web/app/auth/verify-email/page.tsx');

assert.match(empty, /export function EmptyState/);
assert.match(empty, /role="status"/);

assert.match(loading, /export function LoadingState/);
assert.match(loading, /role="progressbar"/);
assert.match(loading, /aria-valuenow/);
assert.match(loading, /motion-reduce:animate-none/);

assert.match(error, /export function ErrorState/);
assert.match(error, /role="alert"/);
assert.match(error, /onRetry/);

assert.match(success, /export function SuccessFeedback/);
assert.match(success, /role="status"/);
assert.match(success, /aria-live="polite"/);

assert.match(disabled, /export function DisabledReason/);
assert.match(disabled, /aria-hidden="true"/);

assert.match(offline, /export function OfflineIndicator/);
assert.match(offline, /export function useNetworkStatus/);
assert.match(offline, /addEventListener\('offline'/);
assert.match(offline, /addEventListener\('online'/);
assert.match(offline, /NETWORK_FAILURE_EVENT/);
assert.equal(offline.includes('localStorage'), false, 'OfflineIndicator must not cache private tokens/data');

assert.match(skeleton, /export function SkeletonDashboard/);
assert.match(skeleton, /export function SkeletonGrid/);
assert.match(skeleton, /export function SkeletonTable/);
assert.match(skeleton, /export function SkeletonGradePage/);
assert.match(skeleton, /export function SkeletonCsitDashboard/);
assert.match(skeleton, /export function SkeletonMcqQuestion/);
assert.match(skeleton, /export function SkeletonCalendarEvents/);
assert.match(skeleton, /export function SkeletonAnalyticsPanel/);
assert.match(skeleton, /export function SkeletonProfileForm/);
assert.match(skeleton, /motion-reduce:animate-none/);

assert.match(barrel, /EmptyState/);
assert.match(barrel, /LoadingState/);
assert.match(barrel, /ErrorState/);
assert.match(barrel, /SuccessFeedback/);
assert.match(barrel, /DisabledReason/);
assert.match(barrel, /OfflineIndicator/);
assert.match(barrel, /SkeletonDashboard/);
assert.match(barrel, /SkeletonGradePage/);
assert.match(barrel, /SkeletonCsitDashboard/);
assert.match(barrel, /SkeletonMcqQuestion/);
assert.match(barrel, /SkeletonCalendarEvents/);
assert.match(barrel, /SkeletonAnalyticsPanel/);
assert.match(barrel, /SkeletonProfileForm/);

// 2. Verify site-wide integration across layout, public feed, search, dashboard, and admin
const layout = read('web/app/layout.tsx');
const feed = read('web/components/PublishedContentFeed.tsx');
const search = read('web/components/SearchModal.tsx');
const searchRoute = read('web/app/api/search/route.ts');
const dashboard = read('web/app/dashboard/DashboardClientOnly.tsx');
const adminPanels = read('web/components/admin/AdminGovernancePanels.tsx');
const studio = read('web/components/admin/SchoolContentManager.tsx');

assert.match(layout, /<OfflineIndicator\s*\/>/);
assert.match(feed, /SkeletonGrid/);
assert.match(feed, /ErrorState/);
assert.match(search, /LoadingState/);
assert.match(search, /ErrorState/);
assert.match(search, /EmptyState/);

assert.match(search, /SEARCH_PAGE_SIZE = 20/);
assert.match(search, /setTimeout\(async \(\) => \{[\s\S]*?\}, 250\)/);
assert.match(search, /new IntersectionObserver/);
assert.match(search, /Load more results/);
assert.match(search, /href=\{item\.url\}/);
assert.match(search, /aria-busy=\{isSearching \|\| isLoadingMore\}/);
assert.match(searchRoute, /MAX_SEARCH_PAGE_SIZE = 50/);
assert.match(searchRoute, /s-maxage=60/);
assert.match(searchRoute, /totalMatches > offset/);
assert.match(searchRoute, /results\.length < limit/);
assert.match(dashboard, /SkeletonDashboard/);
assert.match(studentDashboard, /EmptyState/);
assert.match(adminPanels, /SkeletonDashboard/);
assert.match(adminPanels, /ErrorState/);
assert.match(adminPanels, /EmptyState/);
assert.match(studio, /DisabledReason/);
assert.match(studio, /SuccessFeedback/);
assert.match(studio, /SkeletonGrid/);
assert.match(studio, /EmptyState/);
assert.match(studio, /LoadingState/);
assert.match(studio, /useNetworkStatus/);

// 3. Verify progressive loading integration at grade, CSIT, MCQ, calendar and dashboard level.
assert.match(gradePage, /SkeletonGradePage/);
assert.match(csitPage, /SkeletonCsitDashboard/);
assert.match(csitClientOnly, /SkeletonCsitDashboard/);
assert.match(csitDashboard, /savingCourseIds/);
assert.match(csitDashboard, /isSavingCourse/);
assert.match(mcqPlayer, /SkeletonMcqQuestion/);
assert.match(mcqPlayer, /aria-busy=\{isSelected && submitting\}/);
assert.match(mcqPlayer, /Loader2 className="h-5 w-5 animate-spin/);
assert.match(calendar, /SkeletonCalendarEvents/);
assert.match(analytics, /SkeletonAnalyticsPanel/);
assert.match(analytics, /savingConsent/);
assert.match(analytics, /loadingQuestionDetailId/);
assert.match(studentDashboard, /bachelorSyncing/);
assert.match(studentDashboard, /removingBachelorCourseIds/);
assert.match(studentDashboard, /Syncing your saved CSIT courses/);
assert.match(profile, /SkeletonProfileForm/);
assert.match(login, /SkeletonSignInCard/);
assert.match(login, /if \(authLoading\)/);
assert.match(login, /LoadingState/);
assert.match(login, /You are already signed in\. Opening your profile/);

// 4. Explicitly protect authentication and form safeguards while loading feedback changes.
assert.match(login, /isSubmittingRef\.current \|\| loading/);
assert.match(login, /verify-turnstile/);
assert.match(login, /setEmailLoginStage\('Verifying security check/);
assert.match(register, /isSubmittingRef\.current \|\| loading/);
assert.match(register, /verify-turnstile/);
assert.match(register, /signUpBachelorWithEmail/);
assert.match(register, /setRegistrationStage\('Verifying security check/);
assert.match(signInCard, /googleLoading \? 'Connecting to Google/);
assert.match(signInCard, /aria-busy=\{googleLoading\}/);
assert.match(register, /aria-busy=\{loading\}/);
assert.match(verifyEmail, /aria-busy=\{checkingStatus\}/);
assert.match(verifyEmail, /aria-busy=\{resending\}/);
assert.match(contact, /id="contribute-notes"/);
assert.match(contact, /Email Your Contribution/);
assert.match(contact, /Prefer social media\?/);
assert.match(contact, /https:\/\/www\.instagram\.com\/nebnotesnepal\//);
assert.doesNotMatch(contact, /aria-busy|isSubmitting|turnstileToken|TurnstileWidget|Student Feedback & Suggestions|Official NEB Notes Channels|SocialLinks/);
assert.match(verifyEmail, /resendVerificationEmail/);
assert.match(verifyEmail, /checkingStatus/);
assert.match(verifyEmail, /resending/);

console.log('PASS: Shared UI states, progressive-loading integrations, slow-action feedback, network-safe fallbacks, and protected auth/contact flows verified.');
