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
includes(curriculumApi, /requireReauthProof:\s*publishOrArchive/, 'Publishing/archiving registry overrides must require fresh reauthentication.');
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
includes(curriculumManager, /obtainOperationReauthProof/, 'Publishing curriculum overrides must use the existing reauthentication client.');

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

const migrationGate = read('.github/workflows/d1-remote-migration-gate.yml');
includes(migrationGate, /0019_p2_academic_workflows\.sql/, 'Preview migration gate must include migration 0019.');
const slash = String.fromCharCode(92);
assert.ok(migrationGate.includes('migrations/0018_contest_submissions.sql ' + slash + '\n'), 'Migration file list must use one valid shell continuation before migration 0019.');
assert.ok(migrationGate.includes('0018_contest_submissions.sql ' + slash + '\n'), 'Remote migration history list must use one valid shell continuation before migration 0019.');
assert.equal(migrationGate.includes('0018_contest_submissions.sql ' + slash + slash + '\n'), false, 'Migration lists must not contain doubled shell continuations.');
console.log('P2 academic authoring, portability, curriculum and RBAC contracts verified.');
