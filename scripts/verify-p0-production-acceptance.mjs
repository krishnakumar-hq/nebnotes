import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';

const target = process.env.P0_ACCEPTANCE_TARGET;
assert.ok(target === 'preview' || target === 'production', 'P0_ACCEPTANCE_TARGET must be preview or production');

const baseUrl = (process.env.P0_ACCEPTANCE_BASE_URL || (
  target === 'preview'
    ? 'https://nebnotes-preview.thisiskrishnashah.workers.dev'
    : 'https://nebnotes.pages.dev'
)).replace(/\/$/, '');

function wrangler(args) {
  try {
    return execFileSync('npx', ['wrangler', ...args], {
      cwd: 'web',
      encoding: 'utf8',
      env: process.env,
      stdio: ['ignore', 'pipe', 'pipe'],
      maxBuffer: 8 * 1024 * 1024,
    }).trim();
  } catch (error) {
    const detail = error && typeof error === 'object' && 'stderr' in error ? String(error.stderr || '') : '';
    throw new Error(`Cloudflare read-only acceptance command failed: ${args.join(' ')}\\n${detail.slice(-3000)}`);
  }
}

const environmentArgs = target === 'preview' ? ['--env', 'preview'] : [];
const migrationArgs = (binding) => [
  'd1', 'migrations', 'list', binding,
  '--remote', '--config', 'wrangler.worker.toml',
  ...environmentArgs,
];
const executeArgs = (binding, sql) => [
  'd1', 'execute', binding,
  '--remote', '--config', 'wrangler.worker.toml',
  ...environmentArgs,
  '--command', sql,
  '--json',
];

function rowsFrom(value) {
  if (Array.isArray(value)) {
    for (const item of value) {
      const rows = rowsFrom(item);
      if (rows.length) return rows;
    }
    return [];
  }
  if (!value || typeof value !== 'object') return [];
  const object = value;
  if (Array.isArray(object.results)) return object.results;
  for (const child of Object.values(object)) {
    const rows = rowsFrom(child);
    if (rows.length) return rows;
  }
  return [];
}

function query(binding, sql) {
  const output = wrangler(executeArgs(binding, sql));
  let parsed;
  try {
    parsed = JSON.parse(output);
  } catch {
    throw new Error(`Wrangler returned non-JSON output for ${binding}.`);
  }
  return rowsFrom(parsed);
}

function assertMigration(listing, filename, binding) {
  assert.ok(
    listing.includes(filename),
    `${binding} is missing required migration ${filename}; no migration was applied by this workflow.`
  );
}

async function checkStudentVisibility() {
  const publicUrl = new URL('/api/bachelors/resources', baseUrl);
  publicUrl.searchParams.set('courseId', 'csit-2079-csc115');
  publicUrl.searchParams.set('unitNumber', '1');
  const publicResponse = await fetch(publicUrl, { cache: 'no-store' });
  assert.equal(publicResponse.status, 200, 'public CSIT Unit 1 must be readable');
  const publicBody = await publicResponse.json();
  assert.ok(Array.isArray(publicBody.resources) && publicBody.resources.length > 0, 'public Unit 1 must return actual resources');
  assert.ok(publicBody.resources.every((item) => item.unitNumber === 1), 'public Unit 1 response must not contain protected units');

  const protectedUrl = new URL('/api/bachelors/resources', baseUrl);
  protectedUrl.searchParams.set('courseId', 'csit-2079-csc115');
  protectedUrl.searchParams.set('unitNumber', '2');
  const protectedResponse = await fetch(protectedUrl, { cache: 'no-store' });
  assert.ok(
    protectedResponse.status === 401 || protectedResponse.status === 403,
    `unauthenticated protected Unit 2 must be denied, received HTTP ${protectedResponse.status}`
  );

  const noticesUrl = new URL('/api/public-content', baseUrl);
  noticesUrl.searchParams.set('destinationType', 'notices');
  noticesUrl.searchParams.set('destinationId', 'notice-board');
  const noticesResponse = await fetch(noticesUrl, { cache: 'no-store' });
  assert.equal(noticesResponse.status, 200, 'public notice content endpoint must be available');
  const noticesBody = await noticesResponse.json();
  assert.equal(noticesBody.source, 'cloudflare-d1', 'public notices must be served from the active D1 binding, not static fallback');
  assert.notEqual(noticesBody.unavailable, true, 'public content D1 must be available');
  assert.ok(Array.isArray(noticesBody.items), 'public content endpoint must return a published-content list');
  assert.ok(noticesBody.items.every((item) => item.status === 'published'), 'draft content must never be returned by the public content endpoint');

  return { publicUnit1Count: publicBody.resources.length, protectedUnit2Status: protectedResponse.status, publicNoticeCount: noticesBody.items.length };
}

async function checkPublishedMedia(analyticsDb, mediaDb) {
  // Prefer public school media, then public CSIT Unit 1 media. Protected CSIT
  // media needs a live verified-student credential and is tested locally by
  // the isolated account-access suite.
  const references = query(analyticsDb, `
    SELECT storage_key, media_route FROM (
      SELECT json_extract(attachment.value, '$.storageKey') AS storage_key,
             'school' AS media_route,
             COALESCE(content.published_at, content.updated_at) AS sort_at
      FROM managed_site_content AS content,
           json_each(CASE WHEN json_valid(COALESCE(content.attachments_json, '[]'))=1
                          THEN COALESCE(content.attachments_json, '[]') ELSE '[]' END) AS attachment
      WHERE content.status='published'
        AND json_valid(COALESCE(content.metadata_json, '{}'))=1
      UNION ALL
      SELECT json_extract(attachment.value, '$.storageKey') AS storage_key,
             'csit' AS media_route,
             content.updated_at AS sort_at
      FROM managed_bachelor_content AS content,
           json_each(CASE WHEN json_valid(COALESCE(content.attachments_json, '[]'))=1
                          THEN COALESCE(content.attachments_json, '[]') ELSE '[]' END) AS attachment
      WHERE content.status IN ('published','verified')
        AND content.unit_number=1
    )
    WHERE storage_key IS NOT NULL
    ORDER BY sort_at DESC
    LIMIT 1
  `);
  const storageKey = typeof references[0]?.storage_key === 'string'
    ? references[0].storage_key
    : undefined;
  const mediaRoute = references[0]?.media_route === 'csit' ? 'csit' : 'school';

  if (!storageKey) {
    assert.equal(
      target,
      'preview',
      'Production must have a real published school or public CSIT Unit 1 media attachment so live media delivery can be verified; this read-only gate will not create production test content.'
    );
    return {
      deliveryChecked: false,
      reason: 'Preview has no published school or public CSIT Unit 1 media attachment; live delivery is covered by the isolated managed-media integration suite.',
    };
  }

  const mediaRows = query(mediaDb, `
    SELECT objects.id, objects.storage_key, objects.content_type, objects.total_size,
           objects.chunk_count,
           (SELECT COUNT(*) FROM media_chunks AS chunks WHERE chunks.media_id=objects.id) AS actual_chunks,
           (SELECT COALESCE(SUM(byte_length), 0) FROM media_chunks AS chunks WHERE chunks.media_id=objects.id) AS actual_bytes
    FROM media_objects AS objects
    WHERE objects.storage_key='${storageKey.replace(/'/g, "''")}'
      AND objects.upload_status='completed'
      AND objects.deleted_at IS NULL
    LIMIT 1
  `);
  const media = mediaRows[0];
  assert.ok(media, 'published content attachment must resolve to a completed, non-deleted MEDIA_DB object');
  assert.equal(Number(media.chunk_count), Number(media.actual_chunks), 'published media must have every expected chunk');
  assert.equal(Number(media.total_size), Number(media.actual_bytes), 'published media chunk bytes must match object size');

  const path = storageKey.split('/').map(encodeURIComponent).join('/');
  const mediaPath = mediaRoute === 'csit' ? '/api/bachelors/media/' : '/api/media/';
  const mediaUrl = new URL(mediaPath + path, baseUrl);
  const head = await fetch(mediaUrl, { method: 'HEAD', cache: 'no-store' });
  assert.equal(head.status, 200, 'published managed media must be deliverable from preview');
  assert.ok(head.headers.get('content-type'), 'published media response must include a content type');
  const range = await fetch(mediaUrl, { headers: { Range: 'bytes=0-0' }, cache: 'no-store' });
  assert.equal(range.status, 206, 'published managed media must support one-byte range reads');
  assert.ok((range.headers.get('content-range') || '').startsWith('bytes 0-0/'), 'range response must include the correct Content-Range');

  return {
    deliveryChecked: true,
    mediaRoute,
    contentType: String(media.content_type),
    totalBytes: Number(media.total_size),
  };
}
async function main() {
  assert.ok(process.env.CLOUDFLARE_API_TOKEN, 'CLOUDFLARE_API_TOKEN is required in the selected GitHub environment');
  assert.ok(process.env.CLOUDFLARE_ACCOUNT_ID, 'CLOUDFLARE_ACCOUNT_ID is required in the selected GitHub environment');

  console.log(`Starting read-only NEB Notes P0 acceptance against ${target} (${baseUrl}).`);
  wrangler(['whoami']);

  const analyticsMigrationList = wrangler(migrationArgs('ANALYTICS_DB'));
  const mediaMigrationList = wrangler(migrationArgs('MEDIA_DB'));
  console.log('ANALYTICS_DB Wrangler migration status:\\n' + analyticsMigrationList);
  console.log('MEDIA_DB Wrangler migration status:\\n' + mediaMigrationList);

  // Wrangler's human-readable "No migrations to apply" output does not list
  // already-applied filenames. Verify the authoritative D1 migration ledger.
  const analyticsApplied = query('ANALYTICS_DB', 'SELECT name FROM d1_migrations ORDER BY name');
  const mediaApplied = query('MEDIA_DB', 'SELECT name FROM d1_migrations ORDER BY name');
  const analyticsNames = analyticsApplied.map((row) => String(row.name));
  const mediaNames = mediaApplied.map((row) => String(row.name));
  assertMigration(analyticsNames.join('\\n'), '0013_admin_portal_contests_and_activity.sql', 'ANALYTICS_DB');
  assertMigration(analyticsNames.join('\\n'), '0017_admin_reauth_and_governance.sql', 'ANALYTICS_DB');
  assertMigration(analyticsNames.join('\\n'), '0019_p2_academic_workflows.sql', 'ANALYTICS_DB');
  assertMigration(analyticsNames.join('\\n'), '0020_student_support_reliability.sql', 'ANALYTICS_DB');
  assertMigration(mediaNames.join('\\n'), '0001_d1_media_storage.sql', 'MEDIA_DB');

  const analyticsTables = query('ANALYTICS_DB', `
    SELECT name FROM sqlite_master
    WHERE type='table'
      AND name IN ('analytics_users','managed_site_content','managed_bachelor_content',
                   'student_support_tickets','student_support_messages','student_support_notifications',
                   'student_support_ticket_history','support_email_outbox',
                   'student_account_control_operations','student_account_control_conflicts',
                   'admin_notifications','platform_settings','staff_permission_profiles',
                   'staff_permission_profile_history')
  `);
  const requiredAnalyticsTables = [
    'analytics_users', 'managed_site_content', 'managed_bachelor_content',
    'student_support_tickets', 'student_support_messages', 'student_support_notifications',
    'student_support_ticket_history', 'support_email_outbox',
    'student_account_control_operations', 'student_account_control_conflicts',
    'admin_notifications', 'platform_settings', 'staff_permission_profiles',
    'staff_permission_profile_history',
  ];
  const presentAnalyticsTables = new Set(analyticsTables.map((row) => String(row.name)));
  for (const table of requiredAnalyticsTables) assert.ok(presentAnalyticsTables.has(table), `ANALYTICS_DB is missing table ${table}`);

  const supportTicketColumns = query('ANALYTICS_DB', 'PRAGMA table_info(student_support_tickets)');
  for (const column of ['student_email', 'create_request_key']) {
    assert.ok(
      supportTicketColumns.some((entry) => entry.name === column),
      `student_support_tickets.${column} must exist after migration 0020`
    );
  }
  const supportMessageColumns = query('ANALYTICS_DB', 'PRAGMA table_info(student_support_messages)');
  assert.ok(
    supportMessageColumns.some((entry) => entry.name === 'idempotency_key'),
    'student_support_messages.idempotency_key must exist after migration 0020'
  );

  const accountColumns = query('ANALYTICS_DB', 'PRAGMA table_info(analytics_users)');
  assert.ok(accountColumns.some((column) => column.name === 'account_status'), 'analytics_users.account_status must exist in the active production database');

  const statuses = query('ANALYTICS_DB', `
    SELECT COUNT(*) AS invalid_statuses
    FROM analytics_users
    WHERE account_status NOT IN ('active','deactivated','deleted','suspended')
  `);
  assert.equal(Number(statuses[0]?.invalid_statuses || 0), 0, 'student account status values must be recognized');

  const visibilityCounts = query('ANALYTICS_DB', `
    SELECT
      (SELECT COUNT(*) FROM managed_site_content WHERE status='published') AS published_school,
      (SELECT COUNT(*) FROM managed_site_content WHERE status='draft') AS draft_school,
      (SELECT COUNT(*) FROM managed_bachelor_content WHERE status IN ('published','verified')) AS visible_csit,
      (SELECT COUNT(*) FROM managed_bachelor_content WHERE status='draft') AS draft_csit
  `);
  assert.ok(visibilityCounts.length === 1, 'managed content visibility counts must be readable');

  const mediaTables = query('MEDIA_DB', `
    SELECT name FROM sqlite_master
    WHERE type='table'
      AND name IN ('media_objects','media_chunks','media_upload_sessions','media_storage_usage')
  `);
  const presentMediaTables = new Set(mediaTables.map((row) => String(row.name)));
  for (const table of ['media_objects','media_chunks','media_upload_sessions','media_storage_usage']) {
    assert.ok(presentMediaTables.has(table), `MEDIA_DB is missing table ${table}`);
  }

  const usageRows = query('MEDIA_DB', 'SELECT quota_bytes, used_bytes, reserved_bytes FROM media_storage_usage WHERE id=1');
  assert.equal(usageRows.length, 1, 'MEDIA_DB storage usage singleton must be present');
  const usage = usageRows[0];
  assert.ok(Number(usage.quota_bytes) > 0, 'MEDIA_DB must have a positive storage quota');
  assert.ok(Number(usage.used_bytes) >= 0 && Number(usage.reserved_bytes) >= 0, 'MEDIA_DB byte counters must not be negative');
  assert.ok(Number(usage.used_bytes) + Number(usage.reserved_bytes) <= Number(usage.quota_bytes), 'MEDIA_DB used and reserved bytes must remain within quota');

  const orphanRows = query('MEDIA_DB', `
    SELECT COUNT(*) AS orphan_chunks
    FROM media_chunks AS chunks
    LEFT JOIN media_objects AS objects ON objects.id=chunks.media_id
    WHERE objects.id IS NULL
  `);
  assert.equal(Number(orphanRows[0]?.orphan_chunks || 0), 0, 'MEDIA_DB must not contain orphan chunks');

  const mediaInventory = query('MEDIA_DB', `
    SELECT upload_status, publication_status, COUNT(*) AS object_count,
           COALESCE(SUM(total_size), 0) AS total_bytes
    FROM media_objects
    WHERE deleted_at IS NULL
    GROUP BY upload_status, publication_status
    ORDER BY upload_status, publication_status
  `);
  const mediaIntegrity = query('MEDIA_DB', `
    SELECT COUNT(*) AS invalid_completed_objects
    FROM media_objects AS objects
    WHERE objects.upload_status='completed' AND objects.deleted_at IS NULL
      AND (
        objects.chunk_count != (SELECT COUNT(*) FROM media_chunks AS chunks WHERE chunks.media_id=objects.id)
        OR objects.total_size != (SELECT COALESCE(SUM(byte_length), 0) FROM media_chunks AS chunks WHERE chunks.media_id=objects.id)
      )
  `);
  assert.equal(Number(mediaIntegrity[0]?.invalid_completed_objects || 0), 0, 'every completed MEDIA_DB object must have the expected chunks and byte total');

  const visibility = await checkStudentVisibility();
  const media = await checkPublishedMedia('ANALYTICS_DB', 'MEDIA_DB');
  console.log('MEDIA_DB inventory:', JSON.stringify(mediaInventory));
  console.log('MEDIA_DB completed-object integrity: PASS');

  console.log(JSON.stringify({
    target,
    checks: {
      analyticsMigrations: 'PASS',
      supportTables: 'PASS',
      studentSupportReliabilitySchema: 'PASS',
      studentAccountControlMetadata: 'PASS',
      studentAccountStatusColumn: 'PASS',
      contentVisibilityTables: 'PASS',
      mediaSchemaAndQuota: 'PASS',
      mediaChunksIntegrity: 'PASS',
      studentVisibilityHttp: 'PASS',
      publishedMediaDelivery: media.deliveryChecked ? 'PASS' : 'NOT_EXERCISED_NO_PUBLISHED_PREVIEW_SAMPLE',
    },
    contentCounts: {
      publishedSchool: Number(visibilityCounts[0].published_school),
      draftSchool: Number(visibilityCounts[0].draft_school),
      visibleCsit: Number(visibilityCounts[0].visible_csit),
      draftCsit: Number(visibilityCounts[0].draft_csit),
    },
    mediaUsage: {
      quotaBytes: Number(usage.quota_bytes),
      usedBytes: Number(usage.used_bytes),
      reservedBytes: Number(usage.reserved_bytes),
    },
    studentVisibility: visibility,
    media,
  }, null, 2));
}

main().catch((error) => {
  console.error('P0 production acceptance failed:', error instanceof Error ? error.message : 'Unknown error');
  process.exitCode = 1;
});
