const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const read = (relative) => fs.readFileSync(path.join(process.cwd(), relative), 'utf8');
const exists = (relative) => assert.ok(fs.existsSync(path.join(process.cwd(), relative)), `Missing required P2 file: ${relative}`);
const includes = (source, pattern, message) => assert.match(source, pattern, message);

const migration = read('migrations/0019_p2_academic_workflows.sql');
for (const table of [
  'staff_permission_profiles',
  'staff_permission_profile_history',
  'managed_curriculum_registry',
  'managed_curriculum_registry_history',
  'academic_package_imports',
]) {
  includes(migration, new RegExp(`CREATE TABLE IF NOT EXISTS ${table}`), `Missing additive P2 table ${table}`);
}
includes(migration, /CHECK \(json_valid\(permissions_json\) AND json_type\(permissions_json\) = 'array'\)/, 'Permission profile JSON must be constrained to arrays.');
includes(migration, /CHECK \(version >= 1\)/, 'Curriculum registry versions must be positive.');

const rbac = read('web/lib/rbacServer.ts');
includes(rbac, /resolveEffectiveStaffPermissions/, 'Server RBAC must resolve custom permission overlays.');
includes(rbac, /allowed\.has\(item as Permission\)/, 'A custom profile must remain within the assigned role baseline.');
includes(rbac, /effectivePermissions\.includes\(permission\)/, 'Permission checks must use effective permissions.');
includes(rbac, /AUTH_STATUS_UNAVAILABLE/, 'An unreadable custom permission store must fail closed.');

const profileApi = read('web/app/api/admin/permission-profiles/route.ts');
includes(profileApi, /primaryOwnerOnly:\s*true/, 'Only the primary owner may manage custom profiles.');
includes(profileApi, /requireReauthProof:\s*true/, 'Custom permission changes must require fresh reauthentication.');
includes(profileApi, /PERMISSION_ESCALATION_BLOCKED/, 'The API must reject permissions outside the assigned role.');
includes(profileApi, /staff_permission_profile_history/, 'Every custom permission change must be version/audit recorded.');

const modelPaperManager = read('web/components/admin/ModelPaperManager.tsx');
includes(modelPaperManager, /model paper|model-paper|question paper/i, 'Existing structured model-paper authoring must remain integrated.');
const flashcardManager = read('web/components/admin/FlashcardManager.tsx');
includes(flashcardManager, /status\s*===\s*'needs_review'/, 'Flashcards must use the editorial review state.');
includes(flashcardManager, /\/api\/admin\/site-content/, 'Flashcards must use the central managed-content API.');
const flashcardApi = read('web/app/api/flashcards/route.ts');
includes(flashcardApi, /status = 'published'/, 'Student flashcards must be limited to published content.');
includes(flashcardApi, /metadata\.contentKind/, 'Student flashcards must be typed/validated as flashcards.');
includes(flashcardApi, /parseManagedCard/, 'Managed flashcard payloads must be validated before exposure.');
const dashboard = read('web/app/admin/AdminDashboardClient.tsx');
includes(dashboard, /<FlashcardManager/, 'Flashcard workflow must be available in Admin.');
includes(dashboard, /<AdminCustomPermissionProfileManager/, 'Custom RBAC workflow must be available to the primary owner.');

const curriculumApi = read('web/app/api/admin/curriculum-registry/route.ts');
includes(curriculumApi, /resolveStaticSource/, 'Registry writes must be anchored to known static curriculum IDs.');
includes(curriculumApi, /CURRICULUM_VERSION_CONFLICT/, 'Registry updates must use optimistic version checks.');
includes(curriculumApi, /managed_curriculum_registry_history/, 'Curriculum updates must retain immutable history.');
includes(curriculumApi, /requireAdminMutation\(reauthRequest, publishOrArchive \? 'content\.publish' : 'content\.edit'/, 'Every curriculum registry mutation must require fresh password proof.');
const publicRegistry = read('web/app/api/curriculum/registry/route.ts');
includes(publicRegistry, /WHERE status = 'published'/, 'Only published curriculum overrides may be public.');
const registryReader = read('web/lib/usePublishedCurriculumOverrides.ts');
includes(registryReader, /\/api\/curriculum\/registry/, 'Student pages must consume the published curriculum registry.');
includes(registryReader, /AbortController/, 'Published registry fetch must be abortable.');
for (const file of ['web/app/subjects/page.tsx', 'web/app/subjects/[subjectId]/SubjectDetailPageContent.tsx', 'web/app/subjects/[subjectId]/chapters/[chapterId]/ChapterNotesReaderClient.tsx', 'web/components/bachelors/CsitCourseDetailView.tsx', 'web/components/bachelors/CsitSemesterDashboard.tsx']) {
  includes(read(file), /usePublishedCurriculumOverrides/, `Student curriculum view must consume published overrides: ${file}`);
}
const curriculumManager = read('web/components/admin/AdminCurriculumRegistryManager.tsx');
includes(curriculumManager, /AdminCurriculumRegistryManager/, 'Admin curriculum registry manager must be present.');
const reauthProvider = read('web/components/admin/AdminMutationReauthProvider.tsx');
assert.ok(curriculumManager.includes("fetch('/api/admin/curriculum-registry'"),
  'Curriculum registry writes must call the protected Admin API.');
includes(reauthProvider, /obtainOperationReauthProof/, 'The shared Admin mutation provider must perform provider-native reauthentication.');
const exclusionsStart = reauthProvider.indexOf('const EXCLUDED_PATHS = [');
const exclusionsEnd = reauthProvider.indexOf('];', exclusionsStart);
const reauthExclusions = exclusionsStart >= 0 && exclusionsEnd > exclusionsStart
  ? reauthProvider.slice(exclusionsStart, exclusionsEnd)
  : '';
assert.ok(!reauthExclusions.includes('/api/admin/curriculum-registry'),
  'Curriculum registry must remain under central mutation reauthentication interception.');

const backup = read('tools/python-studio/cloud/draft_backup.py');
includes(backup, /MAX_DRAFTS = 1000/, 'Full backup should support the documented record capacity.');
includes(backup, /MAX_TOTAL_BYTES = 120 \* 1024 \* 1024/, 'Backup archive must enforce the bounded uncompressed-size limit.');
includes(backup, /_safe_public_file/, 'Backup must resolve and constrain referenced local media paths.');
includes(backup, /archive\.testzip\(\)/, 'Backup must verify the ZIP CRC before returning.');
includes(backup, /restoreMode.*new-private-drafts/, 'Backup manifest must restore as new private drafts.');
const studio = read('tools/python-studio/nebnotes_studio.py');
includes(studio, /def _backup_draft_library\(/, 'Python Studio must expose full draft backup.');
includes(studio, /def _restore_draft_library\(/, 'Python Studio must expose private backup restore.');
includes(studio, /len\(records\)\s*>\s*1000/, 'Academic package restore must enforce the 1,000-record ceiling.');
includes(studio, /created_media\.append\(destination\)/, 'Restore must track newly created media for rollback.');
includes(studio, /created_drafts\.append\(draft_path\)/, 'Restore must track new draft files for rollback.');
includes(studio, /def _import_legacy_document\(/, 'Python Studio must expose legacy document conversion.');
includes(studio, /No content has been published\./, 'Restore must clearly remain private and unpublished.');

const importers = read('tools/python-studio/cloud/importers.py');
includes(importers, /def import_legacy_html\(/, 'HTML legacy conversion must be supported.');
includes(importers, /def import_legacy_text\(/, 'Plain-text legacy conversion must be supported.');
includes(importers, /DROP_TAGS/, 'HTML script/active-content tags must be suppressed.');
includes(importers, /MAX_LEGACY_TEXT_BYTES = 5 \* 1024 \* 1024/, 'Legacy source extraction must have a size limit.');
includes(importers, /def validate_openxml_archive\(/, 'Office ZIP containers must be validated before XML parsing.');
includes(importers, /vbaproject\.bin/, 'Macro-enabled Office archives must be rejected.');
exists('tools/python-studio/tests/test_p2_importers_and_backup.py');

const packageApi = read('web/app/api/admin/academic-packages/route.ts');
includes(packageApi, /academic_package_imports/, 'Academic package imports must use the existing migration-0019 audit table.');
includes(packageApi, /requireReauthProof:\s*true/, 'Package staging must require a one-time reauthentication proof.');
includes(packageApi, /payloadHash/, 'The one-time proof must be bound to the exact package payload.');
includes(packageApi, /db\.batch\(statements\)/, 'All imported records and history must be written in one D1 batch.');
includes(packageApi, /ELSE NULL END/, 'A missing package parent or content row must fail the D1 batch instead of silently omitting a record.');
includes(packageApi, /ACADEMIC_PACKAGE_ALREADY_STAGED/, 'Repeated package hashes must not create duplicate drafts.');
includes(packageApi, /programme === 'csit'/, 'CSIT exports must be directed to the existing CSIT authoring store, not misrouted into school content.');
includes(packageApi, /MEDIA_OWNER_MISMATCH/, 'Imported managed media must be owned by the authenticated administrator.');
includes(packageApi, /primaryOwnerOnly:\s*true/, 'Package imports must enforce the established primary-owner-only Admin API boundary.');

const packageDashboard = read('web/app/admin/AdminDashboardClient.tsx');
includes(packageDashboard, /\/api\/admin\/academic-packages/, 'The Admin import UI must call the atomic package API.');
includes(packageDashboard, /academic_package_import_stage/, 'The Admin UI must request a package-specific reauthentication binding.');
includes(packageDashboard, /handleBulkImport\(packageJson, proofToken\)/, 'The UI must submit the exact payload only after receiving the one-time proof.');
const packagePanel = read('web/components/admin/AdminMcqAndImportPanel.tsx');
includes(packagePanel, /Validate & Stage Private Drafts/, 'The Admin import action must clearly describe draft-only staging.');

const siteContentIntegration = read('scripts/verify-site-content.ts');
includes(siteContentIntegration, /stageAcademicPackage/, 'The package API must be covered by the managed-content integration suite.');
includes(siteContentIntegration, /failedBatch/, 'The integration suite must cover a failed D1 batch.');
includes(siteContentIntegration, /duplicateImport/, 'The integration suite must cover package idempotency.');
includes(siteContentIntegration, /packagePublicRead/, 'The integration suite must prove imported drafts remain private.');

const migrationGate = read('.github/workflows/d1-remote-migration-gate.yml');
includes(migrationGate, /0019_p2_academic_workflows\.sql/, 'Preview migration gate must include migration 0019.');
const slash = String.fromCharCode(92);
assert.ok(migrationGate.includes('migrations/0018_contest_submissions.sql ' + slash + '\n'), 'Migration file list must use one valid shell continuation before migration 0019.');
assert.ok(migrationGate.includes('0018_contest_submissions.sql ' + slash + '\n'), 'Remote migration history list must use one valid shell continuation before migration 0019.');
assert.equal(migrationGate.includes('0018_contest_submissions.sql ' + slash + slash + '\n'), false, 'Migration lists must not contain doubled shell continuations.');
const studentsApi = read('web/app/api/admin/students/route.ts');
assert.ok(studentsApi.includes('STUDENT_ACCOUNT_CONTROL_SCHEMA_UNAVAILABLE'), 'Student directory must identify a missing migration-0020 account-control schema.');
assert.ok(studentsApi.includes('0020_student_support_reliability.sql'), 'Directory failures must name the account-control migration required by the read-only operation.');
assert.ok(studentsApi.includes('STUDENT_ANALYTICS_SCHEMA_UNAVAILABLE'), 'Student account read/write actions must identify a missing analytics schema.');
const studentDirectoryGet = studentsApi.slice(
  studentsApi.indexOf('export async function GET'),
  studentsApi.indexOf('export async function POST')
);
assert.doesNotMatch(studentDirectoryGet, /setFirebaseStudentAccountStatus|listFirebaseStudentAccounts|UPDATE analytics_users/i,
  'Student Directory GET must not perform Firestore reconciliation or D1 account-status writes.');
assert.ok(studentsApi.includes('student_account_control_operations') && studentsApi.includes('student_account_control_conflicts'),
  'Explicit account-status actions must use persisted operation progress and UID conflict records.');
assert.ok(studentsApi.includes('ACCOUNT_STATUS_PARTIAL') && studentsApi.includes('FIREBASE_UID_DOCUMENT_PATH_CONFLICT'),
  'Partial cross-store failures and conflicting Firebase identities must remain explicit.');
const firebaseControls = read('web/lib/firebaseAccountControls.ts');
assert.ok(firebaseControls.includes('Firebase student account status request failed with HTTP') && firebaseControls.includes('Firebase student access control update failed with HTTP'), 'Firestore account-control errors must retain HTTP status for diagnosis.');
const permissionProfilesApi = read('web/app/api/admin/permission-profiles/route.ts');
assert.ok(permissionProfilesApi.includes('STAFF_ROLE_REGISTRY_MIGRATION_REQUIRED'), 'Missing staff_roles must be distinguished from missing custom permission tables.');
const supportApi = read('web/app/api/admin/support-tickets/route.ts');
assert.ok(supportApi.includes('SUPPORT_TICKETS_MIGRATION_REQUIRED'), 'Support API must identify missing migration 0017.');
assert.ok(supportApi.includes('requireAdminMutation(reauthRequest,'), 'Every support mutation must verify a server-computed exact request binding.');
assert.ok(supportApi.includes('{ status: 503, headers: HEADERS }'), 'Support storage failures must return HTTP 503.');
assert.ok(!supportApi.includes('configured: true, migrationRequired: true, tickets: []'), 'Support storage failures must not masquerade as an empty ticket list.');
const supportUi = read('web/components/admin/StudentSupportCentre.tsx');
assert.ok(supportUi.includes('data?.configured !== true'), 'Support UI must reject unconfigured storage.');
assert.ok(supportUi.includes('!serviceReady || error'), 'Support UI must distinguish a failed service from a verified empty list.');
assert.ok(supportUi.includes('messagesLoading') && supportUi.includes('messageError'), 'Support conversation loading and failures must be visible.');
assert.ok(supportUi.includes('createAdminMutationBinding') && supportUi.includes('reauthBinding={pendingAction?.reauthBinding}'), 'Support mutations must derive a per-request binding for the specific action and ticket.');
assert.ok(supportUi.includes("status: 'in_progress'") && supportUi.includes('value="closed"'), 'Support UI must expose in-progress and closed workflows.');
const directoryUi = read('web/components/admin/AdminGovernancePanels.tsx');
assert.ok(directoryUi.includes('Refresh Directory'), 'Student Directory must provide retry.');
assert.ok(directoryUi.includes('!directoryReady || error'), 'Student Directory must distinguish an outage from zero matching students.');
assert.ok(directoryUi.includes('Activate / Restore Site Access'), 'Inactive students must have an explicit reauthenticated activation action.');
const permissionUi = read('web/components/admin/AdminCustomPermissionProfileManager.tsx');
assert.ok(permissionUi.includes('Refresh Registry') && permissionUi.includes(') : loadError ? ('), 'Permission registry must provide retry and suppress false empty-staff states.');
const adminShell = read('web/components/admin/AdminShell.tsx');
assert.ok(adminShell.includes("item.id === 'students' && !isPrimarySuperAdmin"), 'Owner-only student APIs must not be advertised to other staff.');
const adminDashboard = read('web/app/admin/AdminDashboardClient.tsx');
assert.ok(adminDashboard.includes('serverAdminVerified && serverPermissions.includes(perm)'), 'Admin UI must consume server-effective permission overlays.');
assert.ok(!adminDashboard.includes('serverPermissions.includes(perm) || hasPermission(serverRole, perm)'), 'Client role defaults must not override custom permission restrictions.');
const productionAcceptance = read('scripts/verify-p0-production-acceptance.mjs');
assert.ok(productionAcceptance.includes('0019_p2_academic_workflows.sql'), 'Read-only production acceptance must verify the migration-0019 ledger entry.');
assert.ok(productionAcceptance.includes('platform_settings'), 'Read-only production acceptance must verify the student-directory settings table.');
assert.ok(productionAcceptance.includes('staff_permission_profiles') && productionAcceptance.includes('staff_permission_profile_history'), 'Read-only production acceptance must verify both custom permission registry tables.');

const academicPackagesApi = read('web/app/api/admin/academic-packages/route.ts');
includes(academicPackagesApi, /export async function GET/, 'Staged academic packages must be discoverable through a read-only package registry endpoint.');
includes(academicPackagesApi, /'content\.read'[\s\S]*?primaryOwnerOnly:\s*true/, 'Private package listing and detail reads must remain primary-owner-only.');
includes(academicPackagesApi, /FROM academic_package_imports/, 'Package listing must read the existing atomic-import audit table.');
includes(academicPackagesApi, /manifest\.recordIds/, 'Package details must resolve the original manifest record associations.');
includes(academicPackagesApi, /FROM managed_site_content WHERE id IN/, 'Package record state must be joined to existing managed-content rows.');
includes(academicPackagesApi, /created_by_uid !== row\.actor_uid/, 'Package manifest links must not expose managed records created by a different staging actor.');
includes(academicPackagesApi, /ACADEMIC_PACKAGE_MANIFEST_INVALID/, 'A malformed stored manifest must fail visibly without changing content.');
includes(academicPackagesApi, /requirePermission\(req\.headers, 'content\.read'/, 'Package list/detail reads must use server-side RBAC.');
assert.ok(!academicPackagesApi.slice(academicPackagesApi.indexOf('export async function GET'), academicPackagesApi.indexOf('export async function POST')).includes('INSERT INTO'), 'The package read endpoint must not write database records.');

const packageLibrary = read('web/components/admin/UnifiedContentLibrary.tsx');
includes(packageLibrary, /AcademicPackageImportsPanel/, 'The established Unified Content Library must expose package management without a replacement CMS.');
includes(packageLibrary, /\/api\/admin\/academic-packages/, 'The package panel must use the existing academic package API.');
includes(packageLibrary, /Staging is not publication/, 'Package UI must explicitly distinguish private staging from publication.');
includes(packageLibrary, /onOpenManagedSchoolContent\(record\.id\)/, 'Imported school records must open in the established School Content editor.');
includes(packageLibrary, /Publishing one record does not publish any other package item/, 'Package UI must explain record-by-record publication scope.');
includes(packageLibrary, /Missing records/, 'Package progress must expose missing manifest associations.');

const dashboardPackageAccess = read('web/app/admin/AdminDashboardClient.tsx');
includes(dashboardPackageAccess, /canViewPackages=\{isPrimarySuperAdmin\}/, 'Only the primary owner should see package import management in the Admin library.');

const contentReviewsApi = read('web/app/api/admin/content-reviews/route.ts');
includes(contentReviewsApi, /CONTENT_REVIEW_MIGRATION_REQUIRED/, 'Missing editorial storage must return a specific migration diagnostic.');
includes(contentReviewsApi, /status: 503/, 'Missing or unavailable editorial storage must not masquerade as an empty queue.');
includes(contentReviewsApi, /source === 'school'/, 'Managed school content must use the real editorial review transition.');
includes(contentReviewsApi, /String\(current\.status\) !== 'needs_review'/, 'Only a school record in needs_review may be approved.');
includes(contentReviewsApi, /_editorialReviewStatus === 'approved'/, 'Publishing requires a server-owned approval marker.');
includes(contentReviewsApi, /targetStatus === 'published' && !alreadyApproved/, 'A managed record cannot be published before approval.');
includes(contentReviewsApi, /targetStatus === 'approved' \? 'needs_review'/, 'Approval must leave managed school content private in needs_review.');
includes(contentReviewsApi, /SUBMISSION_HAS_NO_PUBLISHABLE_CONTENT/, 'Metadata-only submission records must not claim to publish student content.');

const managedSiteApi = read('web/app/api/admin/site-content/route.ts');
includes(managedSiteApi, /_editorialReviewStatus.*_editorialReviewerUid/, 'Client writes must not forge editorial approval metadata.');
includes(managedSiteApi, /status === 'published' && \(subtype === 'flashcard' \|\| subtype === 'model-paper'\)/, 'Flashcards and model papers must not bypass Editorial Review.');

const editorialWorkspace = read('web/components/admin/StitchEditorialWorkspace.tsx');
includes(editorialWorkspace, /approved_pending_publish/, 'Approved school and CSIT items must remain visible in the queue until publication.');
includes(editorialWorkspace, /const isApprovedForPublication/, 'The Publish action must require a verified approval state.');
assert.ok(editorialWorkspace.includes('disabled={!isApprovedForPublication}'), 'Publish must be unavailable before approval.');
includes(editorialWorkspace, /source: 'school'.*status: mapStatus/s, 'School editorial actions must persist through the managed content review API.');
includes(editorialWorkspace, /source: 'school',\s*id: selected\.id,\s*version: selected\.version/s, 'School review must use the loaded content version.');
includes(editorialWorkspace, /historyFor=/, 'Editorial revision history must call the supported managed-content history parameter.');
includes(editorialWorkspace, /approved_pending_content/, 'Approved metadata-only submissions must remain distinct from publishable resources.');
includes(editorialWorkspace, /Approved · awaiting publication/, 'Editorial queue must show a clear approval-versus-publication label.');
includes(editorialWorkspace, /describeFailure\('review submissions', subRes\)/, 'The editorial queue must display backend migration and storage diagnostics instead of only an HTTP status.');

const bachelorApi = read('web/app/api/admin/bachelor-resources/route.ts');
includes(bachelorApi, /requestedStatus === 'verified'[\s\S]*?'content\.review'/, 'CSIT approval must use the review permission, not the publish permission.');
includes(bachelorApi, /status === 'verified' && existing\?\.status !== 'needs_review'/, 'CSIT approval must require a submitted needs_review record.');
includes(bachelorApi, /status === 'published' && existing\?\.status !== 'verified'/, 'CSIT publication must require prior approval.');

const studentAccountApi = read('web/app/api/admin/students/route.ts');
includes(studentAccountApi, /STUDENT_ACCOUNT_IDENTITY_SECRET_UNAVAILABLE/, 'Explicit account-status actions must fail closed when the internal pseudonym secret is unavailable.');
includes(studentAccountApi, /FIREBASE_IDENTITY_LOOKUP_FAILED|FIREBASE_IDENTITY_UNAVAILABLE/, 'Explicit account actions must distinguish Firebase identity lookup failures.');
const directoryRead = studentAccountApi.slice(
  studentAccountApi.indexOf('export async function GET'),
  studentAccountApi.indexOf('export async function POST')
);
assert.doesNotMatch(directoryRead, /deriveStudentKey|ANALYTICS_PSEUDONYM_PEPPER|listFirebaseStudentAccounts/,
  'Directory refresh is D1-only and does not require the private pseudonym secret or trigger Firestore enumeration.');
assert.ok(studentAccountApi.includes('HTTP \\d{3}'), 'Student account actions must preserve and parse Firestore HTTP status codes.');
const firebaseAccountApi = read('web/lib/firebaseAccountControls.ts');
includes(firebaseAccountApi, /Firebase student directory request failed with HTTP/, 'Firebase student reconciliation errors must retain the HTTP status.');

const githubActivityApi = read('web/app/api/admin/activity/route.ts');
includes(githubActivityApi, /GITHUB_TOKEN/, 'GitHub activity must explain its runtime token dependency.');
includes(githubActivityApi, /x-ratelimit-reset/, 'GitHub activity must diagnose rate-limit exhaustion.');
includes(githubActivityApi, /read-only Contents and Pull requests access/, 'GitHub activity must require only read-only repository access.');
const activityUi = read('web/components/admin/AdminActivityTimeline.tsx');
includes(activityUi, /GitHub read-only sync is unavailable/, 'GitHub sync diagnostics must be visible, not only hidden in a tooltip.');

const authEventsApi = read('web/app/api/admin/auth-events/route.ts');
const authEventsGet = authEventsApi.slice(authEventsApi.indexOf('export async function GET'));
assert.ok(!authEventsGet.includes('requireReauth: true'), 'Read-only sign-in history must not force a sensitive-action reauthentication.');
const authEventsUi = read('web/components/admin/AdminAuthEventsPanel.tsx');
includes(authEventsUi, /you do not authenticate again from Sign-in History/, 'Sign-in History must explain where fresh authentication is performed.');

const staffRolesApi = read('web/app/api/admin/roles/route.ts');
assert.ok(staffRolesApi.includes('email: row.uid === PRIMARY_SUPER_ADMIN_UID ? (auth.email || row.email) : row.email'), 'The primary Super Admin display must use the verified current Firebase email only for the immutable owner UID.');
includes(staffRolesApi, /newRole === 'SUPER_ADMIN' && auth\.uid !== PRIMARY_SUPER_ADMIN_UID/, 'Only the immutable primary owner may grant the Super Admin role.');
includes(read('web/lib/rbacServer.ts'), /PRIMARY_SUPER_ADMIN_UID = 'EOEsG9lRroa5NjqAnGLSOU8VWi93'/, 'The established primary-owner UID must remain unchanged.');
includes(read('web/components/admin/AdminGovernancePanels.tsx'), /verified Firebase UID/, 'Staff role assignment must explain the verified UID requirement.');
includes(read('web/components/admin/AdminCustomPermissionProfileManager.tsx'), /use the Staff Roles panel above/, 'Custom permissions must clearly distinguish staff-role assignment from permission restriction.');

console.log('P2 academic authoring, portability, curriculum, RBAC and admin student-service contracts verified.');
