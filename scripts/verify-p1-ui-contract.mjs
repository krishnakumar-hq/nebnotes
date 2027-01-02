import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const read = (file) => readFileSync(resolve(process.cwd(), file), 'utf8');
const css = read('web/app/globals.css');
const admin = read('web/components/admin/AdminShell.tsx');
const gradeDirectory = read('web/app/grades/page.tsx');
const gradeDetail = read('web/app/grades/[grade]/GradeDetailClient.tsx');
const unitData = read('web/lib/dataStore.ts');
const lessonReader = read('web/app/subjects/[subjectId]/chapters/[chapterId]/ChapterNotesReaderClient.tsx');
const profile = read('web/app/profile/page.tsx');
const dashboard = read('web/app/dashboard/DashboardClient.tsx');

const pageFiles = [
  'web/app/about/AboutPageFallback.tsx',
  'web/app/community/page.tsx',
  'web/app/guides/page.tsx',
  'web/app/study-tools/page.tsx',
  'web/app/ai-solver/page.tsx',
  'web/app/subjects/page.tsx',
  'web/app/subjects/[subjectId]/SubjectDetailPageContent.tsx',
  'web/app/solutions/page.tsx',
  'web/app/important-questions/page.tsx',
  'web/app/assignments/page.tsx',
  'web/app/model-papers/page.tsx',
  'web/app/notices/NoticesPageContent.tsx',
  'web/app/notices/[slug]/page.tsx',
  'web/app/calendar/CalendarClient.tsx',
  'web/app/questions/[questionId]/page.tsx',
  'web/components/GlossaryBrowser.tsx',
];

for (const selector of [
  '.neb-page-shell--wide',
  '.neb-page-shell--reading',
  '.neb-page-title',
  '.neb-page-description',
  '.neb-filter-panel',
  '.neb-state-surface',
  '.neb-state-success',
]) {
  assert.ok(css.includes(selector), 'shared P1 style exists: ' + selector);
}

for (const file of pageFiles) {
  assert.match(read(file), /neb-page-shell/, file + ' uses the shared responsive page shell');
}

const aboutRoute = read('web/app/about/page.tsx');
assert.match(aboutRoute, /FallbackPage/, 'About route preserves the original responsive fallback');
assert.match(aboutRoute, /WebsitePageRenderer/, 'About route supports approved managed page content through the shared renderer');

assert.match(gradeDirectory, /neb-grade-page/, 'Grades 6–12 directory keeps the shared grade template');
assert.match(gradeDetail, /HIGHER_SECONDARY_STREAMS/, 'academic pathways remain data-defined');
assert.match(gradeDetail, /subjectMatchesCategoryFilter/, 'grade-level academic filter logic remains intact');
assert.match(unitData, /formatCurriculumUnitTitle/, 'P0 unit title normalization helper remains intact');
assert.match(
  unitData,
  /sort\(\(left, right\) => left\.unitNumber - right\.unitNumber\)/,
  'P0 numerical unit ordering remains intact',
);
assert.match(lessonReader, /academic-reading/, 'existing academic lesson-reading template remains in place');

assert.match(read('web/app/subjects/page.tsx'), /Stream \/ pathway \(Grades 11–12\)/, 'stream filter scope is explicit');
assert.match(
  read('web/app/subjects/page.tsx'),
  /disabled=\{selectedGrade !== 'all' && selectedGrade !== '11' && selectedGrade !== '12'\}/,
  'stream filter is unavailable for grades without streams',
);

const authContext = read('web/lib/authContext.tsx');
const registration = read('web/app/auth/register/RegisterClient.tsx');
const supportApi = read('web/app/api/student/support-tickets/route.ts');
const supportClient = read('web/components/StudentSupportTickets.tsx');
const contactApi = read('web/app/api/contact/route.ts');
const reportClient = read('web/components/StudentIssueReport.tsx');

assert.match(profile, /updateUserProfile/, 'profile save flow remains in place');
assert.match(profile, /required=\{true\}/, 'profile mobile number is mandatory');
assert.doesNotMatch(
  profile,
  /dateOfBirth|Date of Birth|preferredSubjects|learningGoals|province|district|municipality|currentSchool|previousSchool|previousCollege|Target Examination|Study Goals/i,
  'unnecessary personal and preference fields are absent from the student-facing profile',
);
assert.match(authContext, /preferredSubjects/, 'legacy subject preferences remain supported by the shared profile data layer');
assert.match(authContext, /learningGoals/, 'legacy learning goals remain supported by the shared profile data layer');
assert.match(authContext, /cleanLocation/, 'legacy location data remains backward-compatible');
assert.match(profile, /uploadProfilePicture/, 'profile photo workflow remains in place');
assert.match(registration, /PhoneInput/, 'registration collects the mobile number with the shared country-code control');
assert.match(registration, /academicLevel, academicStream/, 'registration passes the chosen school grade and stream to profile creation');
assert.match(registration, /HIGHER_SECONDARY_STREAMS\.map/, 'registration displays stream choices only from the supported stream registry');
assert.match(authContext, /runTransaction\(db/, 'profile bootstrap creates defaults transactionally without overwriting concurrent registration data');
assert.match(authContext, /targetGrade = '12'/, 'email registration persists a real education level instead of an unused local-only selection');

assert.match(dashboard, /StudentAnalyticsSection/, 'existing dashboard analytics section remains mounted');
assert.match(dashboard, /UserBookmark/, 'dashboard bookmark data remains in use');
assert.match(dashboard, /recommendedSchoolChapter/, 'school recommendations use the selected curriculum and existing chapter progress');
assert.match(dashboard, /activeSemesterCourses/, 'Bachelor\'s recommendations use the selected CSIT semester course registry');
assert.match(dashboard, /upcomingCalendarEvents/, 'published academic calendar dates remain connected');

assert.match(supportApi, /FirebaseSessionStatusUnavailableError/, 'support API distinguishes unavailable Firebase verification from invalid tokens');
assert.match(supportApi, /ACCOUNT_REFERENCE_UNAVAILABLE/, 'support API reports student identity-reference outages as service errors');
assert.match(supportClient, /getIdToken\(true\)/, 'support client refreshes a Firebase token once after an explicit invalid-token response');
assert.match(contactApi, /FirebaseSessionStatusUnavailableError/, 'ticket submission distinguishes unavailable Firebase verification from invalid tokens');
assert.match(contactApi, /auth_status_unavailable/, 'ticket submission does not reject valid students during Firebase key-service outages');
assert.match(reportClient, /submitWithToken\(true\)/, 'ticket submission refreshes an expired Firebase token once');

assert.match(admin, /admin-portal-root/, 'Admin CMS styling remains isolated');
assert.match(admin, /hasPerm/, 'CMS permission filtering remains present');
assert.match(admin, /requiredPerm/, 'CMS permission declarations remain present');
assert.match(admin, /data-admin-theme/, 'Admin CMS retains independent light/dark theme support');
assert.match(admin, /aria-modal="true"/, 'accessible CMS mobile drawer remains in place');
assert.match(admin, /P1: consistent responsive workspace surfaces/, 'shared CMS UI styles are installed');

execFileSync(
  process.execPath,
  ['scripts/run-tsx.cjs', 'scripts/verify-admin-navigation.ts'],
  { cwd: process.cwd(), stdio: 'inherit' },
);

console.log('P1 shared UI contract and P0 preservation checks passed.');
