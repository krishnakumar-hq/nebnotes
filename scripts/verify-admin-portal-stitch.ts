import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { NextRequest } from 'next/server';
import { describeRepoFilePath, detectGitHubSourceTool } from '../web/lib/adminActivity';
import { GET as getContests, POST as postContests } from '../web/app/api/admin/contests/route';
import { GET as getActivity, POST as postActivity } from '../web/app/api/admin/activity/route';
import { POST as postStudents } from '../web/app/api/admin/students/route';
import { POST as postReviews } from '../web/app/api/admin/content-reviews/route';
import { GET as getLibrary, POST as postLibrary } from '../web/app/api/admin/studio-library/route';
import { POST as postSiteContent } from '../web/app/api/admin/site-content/route';
import { STATIC_EDITOR_CONTENT_RECORDS } from '../shared/data/editorContentCatalog.generated';

async function run() {
  console.log('==========================================================');
  console.log('NEB NOTES NEPAL — ADMIN PORTAL STITCH & SECURITY TESTS');
  console.log('==========================================================');

  // 1. Verify Migration 0013 schema & tables
  const migrationPath = path.join(
    __dirname,
    '../migrations/0013_admin_portal_contests_and_activity.sql'
  );
  const migrationSql = fs.readFileSync(migrationPath, 'utf8');
  assert.match(migrationSql, /CREATE TABLE IF NOT EXISTS school_contests/);
  assert.match(migrationSql, /CREATE TABLE IF NOT EXISTS contest_participants/);
  assert.match(migrationSql, /CREATE TABLE IF NOT EXISTS admin_activity_events/);
  assert.match(migrationSql, /ALTER TABLE analytics_users ADD COLUMN account_status/);
  console.log('PASS [1]: Migration 0013 defines contests, participants, activity events, and account_status');

  // 2. Verify repo file path & source tool detection (no guessing AI tools)
  const schoolMeta = describeRepoFilePath(
    'shared/data/editor-content/universal-studio/school/notes/grade-12/physics/ch-10.note.json'
  );
  assert.equal(schoolMeta.gradeOrSemester, 'Grade 12');
  assert.ok(schoolMeta.subjectOrCourse);
  assert.ok(schoolMeta.websiteRoute?.startsWith('/subjects'));

  const csitMeta = describeRepoFilePath(
    'shared/data/bachelors/editor-content/universal-studio/csc115/unit-2/note-1.json'
  );
  assert.equal(csitMeta.subjectOrCourse, 'CSC115');
  assert.equal(csitMeta.websiteRoute, '/bachelors/csit');

  assert.equal(
    detectGitHubSourceTool({ branch: 'content-studio/physics-123' }).sourceTool,
    'python-studio'
  );
  assert.equal(
    detectGitHubSourceTool({ branch: 'master', commitMessage: 'chore: update readme' }).sourceTool,
    'external-github'
  );
  assert.equal(
    detectGitHubSourceTool({ branch: 'master', commitMessage: 'chore: update readme' }).label,
    'External GitHub change — source not identified'
  );
  console.log('PASS [2]: Path mapping & deterministic source attribution verified');

  // 3. Verify unauthenticated requests are rejected (401) on all new/updated admin endpoints
  const unauthContestsGet = await getContests(new NextRequest('http://localhost/api/admin/contests'));
  assert.equal(unauthContestsGet.status, 401);

  const unauthContestsPost = await postContests(
    new NextRequest('http://localhost/api/admin/contests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'upsert_contest', title: 'Test', startDate: '2026-12-20', endDate: '2026-12-21' }),
    })
  );
  assert.equal(unauthContestsPost.status, 401);

  const unauthActivityGet = await getActivity(new NextRequest('http://localhost/api/admin/activity'));
  assert.equal(unauthActivityGet.status, 401);

  const unauthStudentsPost = await postStudents(
    new NextRequest('http://localhost/api/admin/students', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        studentKey: 'stu_aaaaaaaaaaaaaaaaaaaaaaaaaaaa',
        action: 'deactivate',
        operationId: 'f1ca0723-5e1d-4f27-bde3-b58e62b49b72',
      }),
    })
  );
  assert.equal(unauthStudentsPost.status, 401);

  // Student access-control changes must consume an operation-bound, one-time
  // password proof. Analytics opt-out is never a substitute for account status.
  const studentRouteSource = fs.readFileSync(
    path.join(__dirname, '../web/app/api/admin/students/route.ts'),
    'utf8'
  );
  const accountManagementSource = fs.readFileSync(
    path.join(__dirname, '../web/components/admin/AdminGovernancePanels.tsx'),
    'utf8'
  );
  const analyticsServiceSource = fs.readFileSync(
    path.join(__dirname, '../web/lib/analytics/service.ts'),
    'utf8'
  );
  const firebaseAccountControlsSource = fs.readFileSync(
    path.join(__dirname, '../web/lib/firebaseAccountControls.ts'),
    'utf8'
  );
  const authContextSource = fs.readFileSync(
    path.join(__dirname, '../web/lib/authContext.tsx'),
    'utf8'
  );
  const profileBootstrapSource = fs.readFileSync(
    path.join(__dirname, '../web/app/api/auth/profile-bootstrap/route.ts'),
    'utf8'
  );
  const pagesGatewaySource = fs.readFileSync(
    path.join(__dirname, '../web/pages-gateway/_worker.js'),
    'utf8'
  );
  const gatewayVerificationSource = fs.readFileSync(
    path.join(__dirname, '../scripts/verify-analytics.ts'),
    'utf8'
  );
  assert.match(studentRouteSource, /requireReauthProof:\s*true/, 'student mutations require a single-use reauthentication proof');
  assert.match(studentRouteSource, /payloadHash\s*,/, 'the proof is bound to the exact student action payload');
  assert.match(studentRouteSource, /resourceType:\s*'student_account'/, 'the proof is scoped to a student account');
  assert.doesNotMatch(studentRouteSource, /UPDATE analytics_users SET analytics_opt_out = [01]/, 'account suspension cannot fall back to analytics opt-out');
  assert.match(accountManagementSource, /X-Admin-Reauth-Proof/, 'Admin UI sends the one-time proof with the mutation');
  assert.match(accountManagementSource, /reauthBinding/, 'Admin UI binds confirmation to the selected student and action');
  assert.match(analyticsServiceSource, /UPDATE analytics_users[\s\S]*current_streak = 0/, 'learning-data deletion preserves the account-control row');
  assert.doesNotMatch(analyticsServiceSource, /DELETE FROM analytics_users WHERE student_key/, 'learning-data deletion must not erase account status');
  const directoryGetSource = studentRouteSource.slice(
    studentRouteSource.indexOf('export async function GET'),
    studentRouteSource.indexOf('export async function POST')
  );
  assert.doesNotMatch(directoryGetSource, /setFirebaseStudentAccountStatus|listFirebaseStudentAccounts|UPDATE analytics_users/i, 'refreshing the directory performs no Firestore or D1 account-status writes');
  assert.match(studentRouteSource, /student_account_control_operations/, 'explicit account actions persist retryable cross-store progress');
  assert.match(studentRouteSource, /ACCOUNT_STATUS_PARTIAL/, 'partial account updates are never reported as complete');
  assert.match(studentRouteSource, /getFirebaseStudentAccountControl/, 'account changes re-read Firestore account state before and after writes');
  assert.match(studentRouteSource, /student_account_control_conflicts/, 'UID conflicts are recorded for owner investigation');
  assert.match(firebaseAccountControlsSource, /'uninitialized'/, 'missing Firestore status is a distinct fail-closed state');
  assert.match(authContextSource, /assertStudentProfileBootstrapAllowed\(firebaseUser\)/, 'missing profiles pass the server-side bootstrap guard before Firestore creation');
  assert.match(authContextSource, /assertStudentProfileBootstrapAllowed\(googleUser\)/, 'Google bootstrap uses the same D1 account-status guard');
  assert.match(profileBootstrapSource, /verifyFirebaseIdToken/, 'profile bootstrap requires a verified Firebase token');
  assert.match(profileBootstrapSource, /deriveStudentKey/, 'profile bootstrap checks the D1 record for the authenticated identity');
  assert.match(profileBootstrapSource, /row\.account_status !== 'active'/, 'profile bootstrap blocks every non-active D1 account');
  assert.match(pagesGatewaySource, /\/api\/auth\/profile-bootstrap/, 'Pages gateway forwards the trusted pepper to the bootstrap route');
  assert.match(gatewayVerificationSource, /\/api\/auth\/profile-bootstrap/, 'gateway secret-forwarding test covers profile bootstrap');
    assert.match(
    authContextSource,
    /runTransaction\(db, async \(transaction\) => \{[\s\S]*?const latestSnapshot = await transaction\.get\(userDocRef\);[\s\S]*?if \(latestSnapshot\.exists\(\)\) return latestSnapshot\.data\(\) as UserProfile;[\s\S]*?transaction\.set\(userDocRef, removeUndefined\(fallbackProfile\), \{ merge: true \}\)/,
    'missing Auth-only profiles are transactionally persisted on sign-in without overwriting a concurrent profile'
  );
  assert.doesNotMatch(authContextSource, /ensurePrimaryOwnerAccountControlsReconciled|primaryOwnerAccountControlsReconciled/, 'student sign-in does not trigger a directory scan or cross-store account reconciliation');
  assert.match(authContextSource, /accountStatus: 'active'/, 'new student profiles explicitly initialize active status');
  assert.doesNotMatch(authContextSource, /data\.accountStatus === undefined[\s\S]{0,500}accountStatus:\s*'active'/, 'legacy accounts are not client-promoted to active');
  // Status changes use a fail-closed order and verify both stores after each operation.
  const accountStatusWorkflowStart = studentRouteSource.indexOf('if (accountStatusAction)');
  const accountStatusInnerNow = studentRouteSource.indexOf("const nowIso = new Date().toISOString();", accountStatusWorkflowStart);
  const accountStatusWorkflowEnd = studentRouteSource.indexOf(
    "const nowIso = new Date().toISOString();",
    accountStatusInnerNow + 1
  );
  assert.ok(accountStatusWorkflowStart >= 0 && accountStatusInnerNow > accountStatusWorkflowStart &&
    accountStatusWorkflowEnd > accountStatusInnerNow,
    'the explicit account-status workflow must be present and have a clear end boundary');
  const statusWorkflow = studentRouteSource.slice(accountStatusWorkflowStart, accountStatusWorkflowEnd);
  const activationBlock = statusWorkflow.slice(
    statusWorkflow.indexOf("if (desiredStatus === 'active')"),
    statusWorkflow.indexOf("} else {", statusWorkflow.indexOf("if (desiredStatus === 'active')"))
  );
  const restrictionBlock = statusWorkflow.slice(
    statusWorkflow.indexOf("} else {", statusWorkflow.indexOf("if (desiredStatus === 'active')"))
  );
  assert.ok(activationBlock.indexOf('await syncD1();') < activationBlock.indexOf('await syncFirestore();'),
    'reactivation keeps Firestore rules restrictive until D1 is active; both server API gates must agree');
  assert.ok(restrictionBlock.indexOf('await syncFirestore();') < restrictionBlock.indexOf('await syncD1();'),
    'deactivation blocks direct Firestore access before updating D1 server API access');
  assert.match(statusWorkflow, /operationId/, 'account updates are bound to a stable client idempotency key');
  assert.match(statusWorkflow, /recordProgress\('partial'/, 'a partial failure is recorded for safe reconciliation');
  console.log('PASS: proof-bound account actions reconcile D1 and Firebase without client-side reactivation.');

  const unauthReviewsPost = await postReviews(
    new NextRequest('http://localhost/api/admin/content-reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'review', id: 'sub-1', status: 'published' }),
    })
  );
  assert.equal(unauthReviewsPost.status, 401);
  const staticNote = STATIC_EDITOR_CONTENT_RECORDS.find((entry) => entry.type === 'note' && typeof entry.record.chapterId === 'string');
  assert.ok(staticNote);
  assert.equal((await getLibrary(new NextRequest('http://localhost/api/admin/studio-library'))).status, 401);
  for (const visible of [false, true]) {
    const response = await postLibrary(new NextRequest('http://localhost/api/admin/studio-library', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'visibility', sourceIdentifier: staticNote.sourceIdentifier, visible }),
    }));
    assert.equal(response.status, 401);
  }
  const unauthAdoption = await postSiteContent(new NextRequest('http://localhost/api/admin/site-content', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ contentType: 'note', destinationType: 'chapter', destinationId: staticNote.record.chapterId,
      title: 'Test', body: 'Test body', status: 'draft', metadata: { sourceType: 'static-json', sourceIdentifier: staticNote.sourceIdentifier } }),
  }));
  assert.equal(unauthAdoption.status, 401);
  console.log('PASS: Library, static hide/restore and adoption reject unauthenticated requests');
  console.log('PASS [3]: Unauthenticated requests rejected (401) across contests, activity, students, and reviews');

  // 4. Verify invalid GitHub webhook signature is rejected (401)
  const badWebhook = await postActivity(
    new NextRequest('http://localhost/api/admin/activity', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-hub-signature-256': 'sha256=0000000000000000000000000000000000000000000000000000000000000000',
        'x-github-event': 'push',
      },
      body: JSON.stringify({ ref: 'refs/heads/master', commits: [] }),
    })
  );
  assert.equal(badWebhook.status, 401);
  console.log('PASS [4]: Invalid GitHub webhook signature rejected (401)');

  // 5. Verify all 8 Stitch screens and AdminShell are wired in AdminDashboardClient
  const dashboardSrc = fs.readFileSync(
    path.join(__dirname, '../web/app/admin/AdminDashboardClient.tsx'),
    'utf8'
  );
  for (const symbol of [
    'AdminShell',
    'StitchOverviewPanel',
    'StitchLearningAnalyticsPanel',
    'StitchEditorialWorkspace',
    'StitchSystemHealthPanel',
    'StitchCurriculumManager',
    'AdminMediaManager',
    'AdminContestManager',
    'AdminActivityTimeline',
    'AdminMcqAndImportPanel',
    'ROLE_PERMISSIONS',
  ]) {
    assert.ok(dashboardSrc.includes(symbol), `Missing ${symbol} in AdminDashboardClient.tsx`);
  }
  console.log('PASS [5]: All 8 Stitch screens and operational modules wired into AdminDashboardClient');

  console.log('==========================================================');
  console.log('ALL ADMIN PORTAL STITCH & SECURITY TESTS PASSED.');
  console.log('==========================================================');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
