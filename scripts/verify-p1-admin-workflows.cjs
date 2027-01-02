const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const read = (file) => fs.readFileSync(path.join(process.cwd(), file), 'utf8');
const exists = (file) => assert.equal(fs.existsSync(path.join(process.cwd(), file)), true, file + ' must exist');

const required = [
  'web/lib/adminNotifications.ts','web/lib/adminActivity.ts','web/app/api/admin/notifications/route.ts',
  'web/components/admin/AdminNotificationsPanel.tsx','web/app/api/student/support-tickets/route.ts',
  'web/components/StudentSupportTickets.tsx','web/components/StudentIssueReport.tsx',
  'web/app/api/student/contests/route.ts','web/components/ContestBoard.tsx','web/app/api/admin/contests/route.ts',
  'web/components/admin/AdminContestManager.tsx','migrations/0018_contest_submissions.sql',
  'web/app/api/admin/search/route.ts','web/components/admin/AdminGlobalSearch.tsx',
  'web/app/api/admin/settings/route.ts','web/components/admin/AdminPlatformSettingsPanel.tsx','web/lib/platformSettings.ts'
];
required.forEach(exists);

const notification = read('web/lib/adminNotifications.ts');
const activity = read('web/lib/adminActivity.ts');
const notificationApi = read('web/app/api/admin/notifications/route.ts');
const supportApi = read('web/app/api/student/support-tickets/route.ts');
const supportUi = read('web/components/StudentSupportTickets.tsx');
const reportUi = read('web/components/StudentIssueReport.tsx');
const contestApi = read('web/app/api/student/contests/route.ts');
const contestUi = read('web/components/ContestBoard.tsx');
const adminContestApi = read('web/app/api/admin/contests/route.ts');
const adminContestUi = read('web/components/admin/AdminContestManager.tsx');
const contestMigration = read('migrations/0018_contest_submissions.sql');
const migrationGate = read('.github/workflows/d1-remote-migration-gate.yml');
const searchApi = read('web/app/api/admin/search/route.ts');
const searchUi = read('web/components/admin/AdminGlobalSearch.tsx');
const settingsApi = read('web/app/api/admin/settings/route.ts');
const settingsUi = read('web/components/admin/AdminPlatformSettingsPanel.tsx');

assert.match(notification, /INSERT INTO admin_notifications/i);
assert.match(activity, /notifyForAdminActivity\(db/);
assert.match(notificationApi, /COUNT\(\*\) AS unread_count/i);
assert.match(notificationApi, /summary.*=== '1'/);
assert.match(read('web/components/admin/AdminShell.tsx'), /AdminGlobalSearch user=\{user\}/);
assert.match(read('web/components/admin/AdminShell.tsx'), /summary=1/);

assert.match(supportApi, /WHERE id=\?1 AND student_key=\?2/i);
assert.match(supportApi, /sender_type IN \('student','admin'\)/i);
assert.doesNotMatch(supportApi, /sender_type IN \('student','admin','internal_note'\)/i);
assert.match(supportApi, /action === 'reply'/);
assert.match(supportApi, /action === 'reopen'/);
assert.match(supportUi, /My Support Tickets/, 'student support heading matches the dashboard UI');
assert.match(supportUi, /Send reply/);
assert.match(reportUi, /StudentSupportTickets user=\{user\}/);

assert.match(contestApi, /verifyActiveStudentAccount/);
assert.match(contestApi, /registration_start/);
assert.match(contestApi, /contest_submission_history/);
assert.match(contestApi, /protocol !== 'https:'/);
assert.match(contestApi, /effectiveStatus !== 'active'/);
assert.match(contestApi, /submissionMigrationPending/);
assert.match(contestApi, /SELECT contest_id,registration_status,submission_summary FROM contest_participants/);
assert.match(contestUi, /submissionMigrationPending/);
assert.match(contestMigration, /CREATE TABLE IF NOT EXISTS contest_submission_history/);
assert.match(migrationGate, /0018_contest_submissions\.sql/);
assert.match(migrationGate, /SOURCE_REF: \$\{\{ github\.sha \}\}/);
assert.match(migrationGate, /APPLY-PRODUCTION/);
assert.match(adminContestApi, /LEFT JOIN contest_submissions/);
assert.match(adminContestUi, /Student submission/);
assert.match(contestUi, /Register for contest/);
assert.match(contestUi, /Submit work/);
assert.match(contestUi, /!previewContest/);

assert.match(searchApi, /requirePermission/);
assert.match(searchApi, /primaryOwnerOnly: true/);
assert.match(searchApi, /hasPermission/);
assert.match(searchApi, /can\('content\.read'\)/);
assert.match(searchApi, /can\('students\.read'\)/);
assert.match(searchUi, /\/api\/admin\/search/);
assert.match(searchUi, /Activity & Audit Logs/);

assert.match(settingsApi, /requireReauthProof: true/);
assert.match(settingsApi, /ALLOWED_FIELDS/);
assert.match(settingsApi, /defaultSortOrder/);
assert.match(settingsUi, /x-admin-reauth-proof/);
assert.match(settingsUi, /maintenanceMode: general\.maintenanceMode/);
assert.match(read('web/app/api/contact/route.ts'), /readPlatformSettingsGroup/);
assert.match(read('web/app/api/admin/site-content/route.ts'), /sortDirection/);
assert.match(read('web/app/admin/AdminDashboardClient.tsx'), /AdminPlatformSettingsPanel/);
assert.match(read('web/components/admin/AdminMaintenancePanel.tsx'), /typeof value\.platformName/);
console.log('P1 Admin workflow contract checks passed (notifications, student support, contests, search, settings).');
