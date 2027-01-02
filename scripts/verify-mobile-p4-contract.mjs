import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = (path) => readFileSync(resolve(root, path), 'utf8');
const mobilePackage = JSON.parse(read('mobile/package.json'));
const app = JSON.parse(read('mobile/app.json')).expo;
const appConfig = read('mobile/app.config.js');
const appPlugins = JSON.parse(read('mobile/app.json')).expo.plugins;
const firebase = read('mobile/src/lib/firebase.ts');
const auth = read('mobile/src/auth/AuthContext.tsx');
const completion = read('mobile/src/auth/profileCompletion.ts');
const store = read('mobile/src/store.ts');
const repository = read('mobile/src/lib/learningRepository.ts');
const sqliteAdapter = read('mobile/src/lib/expoSqliteDatabase.ts');
const turnstile = read('mobile/src/components/TurnstileChallenge.tsx');
const profile = read('mobile/src/screens/ProfileScreen.tsx');
const saved = read('mobile/src/screens/SavedScreen.tsx');
const offlineTypes = read('mobile/src/lib/offlineLibraryTypes.ts');
const offlineSchema = read('mobile/src/lib/offlineLibrarySchema.ts');
const offlineRepository = read('mobile/src/lib/offlineLibraryRepository.ts');
const offlineCatalog = read('mobile/src/lib/offlineLibraryCatalog.ts');
const offlineCore = read('mobile/src/lib/offlineDownloadCore.ts');
const offlineManager = read('mobile/src/lib/offlineDownloadManager.ts');
const downloadsScreen = read('mobile/src/screens/DownloadsScreen.tsx');
const offlineReader = read('mobile/src/screens/OfflineReaderScreen.tsx');
const layout = read('mobile/src/app/_layout.tsx');
const offlineTests = read('scripts/mobile-offline-library.test.mjs');
const mobileWorkflow = read('.github/workflows/mobile-p4-ci.yml');
const authScreens = read('mobile/src/screens/AuthScreens.tsx');
const mathTest = read('mobile/src/screens/MathTestScreen.tsx');
const mobileTsconfig = JSON.parse(read('mobile/tsconfig.json'));
const firebaseEmulatorTest = 'mobile/scripts/mobile-firebase-emulator.test.mjs';
const firebaseEmulatorConfig = JSON.parse(read('firebase-emulator.json'));
const mobileSyncSchema = read('mobile/src/lib/mobileSyncSchema.ts');
const mobileSyncDefinition = read('mobile/src/lib/mobileSyncSchemaDefinition.ts');
const mobileSyncService = read('mobile/src/lib/mobileLearningSync.ts');
const mobileSyncCoordinator = read('mobile/src/components/MobileSyncCoordinator.tsx');
const mobileSyncStatus = read('mobile/src/components/MobileSyncStatusCard.tsx');
const mobileSyncTests = read('scripts/mobile-learning-sync.test.mjs');
const mobileFirebaseEmulatorTests = read('mobile/scripts/mobile-firebase-emulator.test.mjs');
const firestoreRules = read('firestore.rules');
const webSync = read('web/lib/learningSync.ts');
const webDataStore = read('web/lib/dataStore.ts');
const webAuth = read('web/lib/authContext.tsx');
const webBachelorStore = read('web/lib/bachelorStore.ts');
const webSyncStatus = read('web/components/LearningSyncStatus.tsx');

const mobileSources = ['mobile/src/auth/AuthContext.tsx', 'mobile/src/auth/profileCompletion.ts', 'mobile/src/screens/AuthScreens.tsx'].map(read).join('\n');

assert.equal(app.android.package, 'com.nebnotes.nepal', 'Android package identity must remain unchanged');
assert.equal(mobileTsconfig.include.includes('../shared/**/*.ts'), false, 'Mobile typecheck must follow only imported shared files, not the entire website shared barrel');
assert.equal(firebaseEmulatorConfig.firestore.rules, 'firestore.rules', 'Emulator tests must use the existing root Firestore rules without duplicating them');
assert.equal(firebaseEmulatorConfig.emulators.auth.port, 9099);
assert.equal(firebaseEmulatorConfig.emulators.firestore.port, 8080);
assert.match(mobilePackage.dependencies.expo, /^~51\./, 'Expo SDK must remain on 51 for this milestone');
assert.equal(mobilePackage.dependencies['react-native'], '0.74.5', 'React Native must remain on 0.74.5');
assert.equal(mobilePackage.dependencies.firebase, '13.1.0', 'Mobile must use the website Firebase JS SDK version');
assert.equal(mobilePackage.dependencies['expo-sqlite'], '~14.0.6', 'SQLite must match the Expo 51 bundled version');
assert.equal(mobilePackage.dependencies['expo-file-system'], '~17.0.1', 'Offline file storage must use the Expo SDK 51 file-system API');
assert.equal(mobilePackage.dependencies['expo-intent-launcher'], '~11.0.1', 'Android local PDF opening must use the Expo SDK 51 intent module');
assert.match(mobilePackage.scripts['test:learning'], /mobile-offline-library\.test\.mjs/);
assert.ok(existsSync(resolve(root, firebaseEmulatorTest)), 'Firebase integration test must resolve dependencies from mobile/node_modules');
assert.match(mobilePackage.scripts['test:firebase-emulator'], /scripts\/mobile-firebase-emulator\.test\.mjs/);
assert.equal(mobilePackage.dependencies['expo-auth-session'], '~5.5.2');
assert.equal(mobilePackage.dependencies['expo-web-browser'], '~13.0.3');
assert.equal(mobilePackage.dependencies['@react-native-async-storage/async-storage'], '1.23.1');
assert.equal('nepdate-core' in mobilePackage.dependencies, false, 'Mobile must not load the website calendar through the shared barrel');
assert.equal('nepdate-patro' in mobilePackage.dependencies, false);
assert.equal(mobilePackage.dependencies['react-native-webview'], '13.8.6');
assert.equal('@supabase/supabase-js' in mobilePackage.dependencies, false, 'Mobile must not depend on Supabase Auth');
assert.equal(existsSync(resolve(root, 'mobile/src/lib/supabase.ts')), false, 'The obsolete mobile Supabase client must be removed');

assert.match(firebase, /initializeAuth\(app/);
assert.match(firebase, /getMobilePersistence\(AsyncStorage\)/);
assert.match(firebase, /FirebaseAuth as typeof FirebaseAuth/);
assert.match(firebase, /getApps\(\)\.length \? getApp\(\) : initializeApp/);
assert.match(firebase, /projectId: extra\.firebase\?\.projectId \|\| 'nebnotes-nepal'/);
assert.match(appConfig, /EXPO_PUBLIC_FIREBASE_API_KEY/);
assert.match(appConfig, /EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID/);
assert.match(appConfig, /scheme: 'nebnotes'/);
assert.ok(appPlugins.includes('expo-router'), 'Native Expo Router deep-link plugin must be enabled');
assert.match(appConfig, /EXPO_PUBLIC_TURNSTILE_SITE_KEY/);
assert.equal((authScreens.match(/baseUrl={mobileApiBaseUrl}/g) || []).length, 3, 'Login, registration, and password reset use the configured API origin for Turnstile');
assert.doesNotMatch(mobileSources, /from ['\"]\.\.\/\.\.\/\.\.\/web\//, 'Metro must not import web-only modules outside its watch scope');
assert.match(mobileSources, /from ['\"]\.\.\/\.\.\/\.\.\/shared\//, 'Mobile validation must come from the platform-neutral shared package');
assert.match(firebase, /export const turnstileSiteKey/);

assert.match(auth, /createUserWithEmailAndPassword/);
assert.match(auth, /signInWithEmailAndPassword/);
assert.match(auth, /signInWithCredential/);
assert.match(auth, /sendEmailVerification/);
assert.match(auth, /sendPasswordResetEmail/);
assert.match(auth, /onIdTokenChanged/);
assert.match(auth, /Authorization:.*getIdToken/);
assert.match(auth, /\/api\/auth\/profile-bootstrap/);
assert.match(auth, /data\.uid !== uid/);
assert.match(auth, /data\.role !== 'student'/);
assert.match(auth, /data\.accountStatus !== 'active'/);
assert.match(auth, /mobileProfileNeedsCompletion\(currentProfile\)/);
assert.match(auth, /transaction\.get\(bachelorStateRef\)/);
assert.match(auth, /if \(!bachelorStateSnapshot\.exists\(\)\)/, 'A missing CSIT state document is created once');
assert.match(auth, /transaction\.update\(bachelorStateRef, \{\s*currentSemester: semester\.value,\s*updatedAt,/s, 'An existing CSIT state is updated only for its current semester and timestamp');
assert.doesNotMatch(auth.slice(auth.indexOf('transaction.update(bachelorStateRef'), auth.indexOf('const nextProfile')), /savedCourseIds|savedResourceIds|completedUnitIds/, 'Existing CSIT saved lists must not be reset during profile completion');
assert.match(completion, /validateAndNormalizePhoneNumber/);
assert.match(completion, /semester <= 8/);

assert.match(store, /from ['\"]\.\.\/\.\.\/shared\/data\/curriculum['\"]/);
assert.match(store, /from ['\"]\.\.\/\.\.\/shared\/data\/notes['\"]/);
assert.doesNotMatch(store, /from ['\"]\.\.\/\.\.\/shared['\"]/);
assert.match(mathTest, /from ['\"]\.\.\/\.\.\/\.\.\/shared\/utils\/preetiToUnicode['\"]/);
assert.match(store, /SQLite\.openDatabase\('nebnotes-learning\.db'\)/);
assert.match(store, /new ExpoLegacySqliteDatabase/);
assert.match(repository, /learning_bookmarks/);
assert.match(repository, /learning_progress/);
assert.match(repository, /learning_last_opened/);
assert.match(repository, /guest_merge_markers/);
assert.match(repository, /PRAGMA integrity_check/);
assert.match(repository, /withTransactionAsync/);
assert.match(repository, /assertCurrentUser\(uid\)/);
assert.doesNotMatch(repository, /DROP TABLE/i, 'Migrations must not erase student learning data');
assert.match(sqliteAdapter, /Expo SDK 51/);
assert.match(sqliteAdapter, /transactionAsync/);
assert.match(sqliteAdapter, /rows: Record<string, unknown>\[\]/);
assert.doesNotMatch(sqliteAdapter, /rows\.item\(/, 'SDK 51 legacy SQLite async results expose rows as an array');
assert.match(sqliteAdapter, /await task\(scopedDatabase\)/);

assert.match(profile, /useAuth\(\)/);
assert.match(profile, /signOutUser/);
assert.match(profile, /router\.push\('\/auth\/login'\)/);
assert.match(profile, /Guest Student/);
assert.match(saved, /mobileStore\.getBookmarks\(\)/);
assert.match(saved, /mobileStore\.getCompletedItems\(\)/);
assert.match(saved, /Mark undone/);
assert.match(authScreens, /Google\.useIdTokenAuthRequest/);
assert.match(authScreens, /googleConfigured/);
assert.match(authScreens, /ForgotPasswordScreen/);
assert.match(authScreens, /VerifyEmailScreen/);
assert.match(authScreens, /Save CSIT profile/);
assert.match(authScreens, /BACHELOR_SEMESTERS/);
assert.match(authScreens, /COUNTRY_CODES/);
assert.match(authScreens, /verifyMobileTurnstile\(turnstileToken, 'register'\)/);
assert.match(authScreens, /verifyMobileTurnstile\(turnstileToken, 'login'\)/);
assert.match(authScreens, /verifyMobileTurnstile\(turnstileToken, 'forgot-password'\)/);
assert.match(turnstile, /challenges\.cloudflare\.com\/turnstile\/v0\/api\.js/);
assert.match(turnstile, /window\.ReactNativeWebView\.postMessage/);

assert.match(offlineSchema, /OFFLINE_LIBRARY_DATABASE_VERSION/);
assert.match(offlineSchema, /CREATE TABLE IF NOT EXISTS offline_downloads/);
assert.doesNotMatch(offlineSchema, /learning_bookmarks|learning_progress|DROP TABLE/i, 'Offline downloads must not change P4.1 student tables');
assert.match(offlineRepository, /PRAGMA integrity_check/);
assert.match(offlineRepository, /withTransactionAsync/);
assert.match(offlineManager, /nebnotes-offline-library\.db/);
assert.doesNotMatch(offlineManager + offlineRepository + offlineSchema, /Firebase|firebase|ownerScope|auth\.currentUser/i, 'Public offline content must remain device-level and survive account switching');
assert.match(offlineCore, /createDownloadResumable/);
assert.match(offlineCore, /MAX_PDF_BYTES/);
assert.match(offlineCore, /JVBERi0/);
assert.match(offlineCore, /maxConcurrency/);
assert.match(offlineCore, /reconcile\(\)/);
assert.match(offlineCore, /markCancelled/);
assert.match(offlineCatalog, /ALL_RESOURCE_DOCUMENTS/);
assert.match(offlineCatalog, /BACHELOR_RESOURCES/);
assert.match(offlineCatalog, /TRUSTED_PDF_HOSTS/);
assert.match(offlineCatalog, /unitNumber !== 1/);
assert.doesNotMatch(offlineCatalog, /serverProtectedResources|SERVER_PROTECTED_BACHELOR_RESOURCES/);
assert.match(offlineCatalog, /OFFLINE_API_ORIGIN/);
assert.match(offlineCatalog, /proxy-pdf/);
assert.match(downloadsScreen, /School · Grades 6–12/);
assert.match(downloadsScreen, /B\.Sc\. CSIT/);
assert.match(downloadsScreen, /Clear all/);
assert.match(offlineReader, /react-native-webview/);
assert.match(layout, /name="downloads" options=\{\{ href: null \}\}/);
assert.match(layout, /name="offline-reader" options=\{\{ href: null \}\}/);
for (const tab of ['home', 'notes', 'quiz', 'saved', 'profile']) {
  assert.match(layout, new RegExp('name="' + tab + '"'));
}
assert.match(saved, /onOpenDownloads/);
assert.match(offlineTests, /failed update keeps the previously validated file/);
assert.match(offlineTests, /switching Firebase learning accounts/);
assert.match(offlineTests, /CSIT catalogue contains only public/);
const pullRequestTrigger = mobileWorkflow.split(/\n\s{2}pull_request:\s*\n/)[1]?.split(/\n\s{2}push:/)[0] ?? '';
const pushTrigger = mobileWorkflow.split(/\n\s{2}push:\s*\n/)[1]?.split(/\n\s{2}workflow_dispatch:/)[0] ?? '';
assert.match(pullRequestTrigger, /branches:\s*\n\s*- master/, 'P4.3 CI must run for pull requests targeting master');
assert.doesNotMatch(pushTrigger, /feat\/p4-mobile-offline-library/, 'The feature branch must not trigger a duplicate push build; its PR already runs the full CI');

console.log('P4.2 offline library, P4.3 cross-device sync, data separation, resource access and regression contracts verified.');


assert.match(mobilePackage.scripts['test:learning'], /mobile-learning-sync\.test\.mjs/);
for (const path of [
  'docs/mobile/p4.3-cross-device-learning-sync.md',
  'mobile/src/lib/mobileSyncSchema.ts',
  'mobile/src/lib/mobileSyncSchemaDefinition.ts',
  'mobile/src/lib/mobileLearningSync.ts',
  'mobile/src/components/MobileSyncCoordinator.tsx',
  'mobile/src/components/MobileSyncStatusCard.tsx',
  'web/lib/learningSync.ts',
  'web/components/LearningSyncStatus.tsx',
  'scripts/mobile-learning-sync.test.mjs',
]) assert.ok(existsSync(resolve(root, path)), path + ' must exist');
assert.match(mobileSyncSchema, /initializeMobileSyncSchema/);
assert.match(mobileSyncDefinition, /learning_sync_outbox/);
assert.match(mobileSyncDefinition, /local_sequence/);
assert.match(mobileSyncDefinition, /learning_sync_conflicts/);
assert.match(mobileSyncDefinition, /bookmarkTrigger\('learning_sync_bookmarks_update', 'UPDATE'\)/);
assert.match(mobileSyncService, /users', uid, 'school_learning_state'/);
assert.match(mobileSyncService, /'bachelor_state', 'default', 'records'/);
assert.match(mobileSyncService, /assertActiveStudent/);
assert.match(mobileSyncService, /cleanupGuestSourceAfterCloudAcceptance/);
assert.match(mobileSyncService, /retryFailed/);
assert.match(mobileSyncCoordinator, /AppState\.addEventListener/);
assert.match(mobileSyncCoordinator, /mobileLearningSync\.start\(uid\)/);
assert.match(mobileSyncStatus, /retryFailed/);
assert.match(profile, /MobileSyncStatusCard/);
assert.match(mobileSyncService, /learning_sync_outbox/);
assert.match(repository, /recovery copy/);
assert.doesNotMatch(
  repository.slice(repository.indexOf('mergeGuestIntoAccount(uid: string)'), repository.indexOf('\n  }\n}', repository.indexOf('mergeGuestIntoAccount(uid: string)'))),
  /DELETE FROM learning_(bookmarks|progress|last_opened) WHERE owner_scope = 'guest'/,
  'Guest source rows remain until cloud acknowledgement.'
);
assert.match(mobileSyncTests, /deletion tombstones/);
assert.match(mobileSyncTests, /retry\/ack state is durable across restart/);
assert.match(mobileSyncTests, /outbox roll back atomically/);
assert.match(mobileSyncTests, /partitioned by Firebase UID/);
assert.match(mobileFirebaseEmulatorTests, /secures school and CSIT synchronization records/);
assert.match(firestoreRules, /match \/school_learning_state\/{recordId}/);
assert.match(firestoreRules, /match \/bachelor_state\/{stateId}\/records\/{recordId}/);
assert.match(firestoreRules, /data\.updatedAt == request\.time/);
assert.match(firestoreRules, /allow delete: if false;/);
assert.match(webSync, /school_learning_state/);
assert.match(webSync, /migrateExistingWebsiteLearning/);
assert.match(webSync, /startWebsiteLearningSync/);
assert.match(webDataStore, /nebnotes:learning-mutation/);
assert.match(webAuth, /startWebsiteLearningSync\(user\.uid\)/);
assert.match(webAuth, /startCsitStudentStateSync\(user\.uid\)/);
assert.match(webBachelorStore, /bachelor_state', 'default', 'records'/);
assert.match(webBachelorStore, /CSIT_OUTBOX_PREFIX/);
assert.match(webBachelorStore, /retryCsitStudentStateSync/);
assert.match(webSyncStatus, /Import this browser(?:'|&apos;)s history/);
assert.match(webSyncStatus, /CSIT change/);
assert.match(mobileWorkflow, /P4\.3 Cross-Device Learning Sync CI/);
assert.match(pullRequestTrigger, /web\/lib\/learningSync\.ts/);

console.log('P4.1 mobile configuration, Firebase contract, CSIT preservation, and SQLite boundaries verified.');
