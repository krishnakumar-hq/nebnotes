import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsDb } from '../../../../lib/analytics/d1Client';
import { getMediaBucket } from '../../../../lib/mediaBucket';
import { requirePermission, logSecurityAudit } from '../../../../lib/rbacServer';
import { recordAdminActivity } from '../../../../lib/adminActivity';
import { BoundedRateLimiter, getClientIp } from '../../../../lib/securityUtils';
import { createSecureId } from '../../../../lib/secureIds';
import { safeManagedAttachments } from '../../../../lib/managedContentAttachments';
import { safeManagedContentBlocks } from '../../../../../shared/data/managedContentBlocks';
import {
  isManagedContentType,
  isManagedDestination,
  type ManagedContentAttachment,
  type ManagedContentBlock,
  type ManagedContentStatus,
  type ManagedContentType,
  type ManagedDestinationType,
} from '../../../../../shared/data/managedSiteContent';
import { validManagedMcqMetadata } from '../../../../lib/managedSchoolMcqs';
import { getStaticSchoolMcqs as getStaticMcqs } from '../../../../lib/staticSchoolMcqs';
import publishedMcqs from '../../../../../shared/data/publishedMcqs.json';
import { STATIC_EDITOR_CONTENT_RECORDS } from '../../../../../shared/data/editorContentCatalog.generated';
import { staticSchoolSource } from '../../../../lib/staticSchoolMcqs';

const limiter = new BoundedRateLimiter(60_000, 5);
const packageReadLimiter = new BoundedRateLimiter(60_000, 30);
const MAX_PACKAGE_BYTES = 16 * 1024 * 1024;
const MAX_REQUEST_BYTES = 32 * 1024 * 1024;
const MAX_RECORDS = 200;
const IMPORT_ACTION = 'academic_package_import_stage';
const IMPORT_RESOURCE = 'academic_package';

type JsonRecord = Record<string, unknown>;
type NormalizedRecord = {
  contentType: ManagedContentType;
  destinationType: ManagedDestinationType;
  destinationId: string;
  title: string;
  summary: string;
  body: string;
  subtype: string;
  metadata: Record<string, string | number | boolean>;
  attachments: ManagedContentAttachment[];
  blocks: ManagedContentBlock[];
};

type PackageSource = {
  schemaVersion: 1 | 2;
  records: unknown[];
};

const HEADERS = { 'Cache-Control': 'no-store, no-cache, must-revalidate, private' };

function jsonError(error: string, status: number, code?: string) {
  return NextResponse.json({ error, ...(code ? { code } : {}) }, { status, headers: HEADERS });
}

function isRecord(value: unknown): value is JsonRecord {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function containsUnsafeKey(value: unknown, depth = 0): boolean {
  if (depth > 24) return true;
  if (Array.isArray(value)) return value.some((item) => containsUnsafeKey(item, depth + 1));
  if (!isRecord(value)) return false;
  return Object.entries(value).some(([key, item]) =>
    key === '__proto__' || key === 'constructor' || key === 'prototype' ||
    containsUnsafeKey(item, depth + 1)
  );
}

function parsePackage(value: unknown): PackageSource | { error: string } {
  if (Array.isArray(value)) return { schemaVersion: 1, records: value };
  if (!isRecord(value)) return { error: 'The package must be a JSON object or an array of content records.' };

  if (value.schema === 'nebnotes-admin-panel-import') {
    if (value.schemaVersion !== 2 || !isRecord(value.payload)) {
      return { error: 'The Python Studio admin-panel import must use schema version 2 and contain a payload object.' };
    }
    if (value.endpoint !== undefined && value.endpoint !== '/api/admin/site-content') {
      return { error: 'This Python Studio export targets an unsupported Admin API endpoint.' };
    }
    if (value.warnings !== undefined && (!Array.isArray(value.warnings) || value.warnings.some((item) => typeof item !== 'string'))) {
      return { error: 'The Python Studio export contains an invalid warnings field.' };
    }
    if (Array.isArray(value.warnings) && value.warnings.length > 0) {
      return { error: 'The Python Studio export contains validation warnings. Resolve them in Python Studio and export the admin-panel-import.json again.' };
    }
    return { schemaVersion: 2, records: [value.payload] };
  }

  if (value.schema === 'nebnotes-academic-package') {
    return { error: 'Paste the Python Studio admin-panel-import.json file, not the academic-package manifest or ZIP archive.' };
  }
  if ('payload' in value || 'schema' in value || 'schemaVersion' in value || 'records' in value) {
    return { error: 'Unsupported package wrapper. Use a raw content record, a content-record array, or Python Studio admin-panel-import.json v2.' };
  }
  return { schemaVersion: 1, records: [value] };
}

function normalizeMetadata(value: unknown): Record<string, string | number | boolean> {
  if (value === undefined) return {};
  if (!isRecord(value)) throw new Error('Record metadata must be a JSON object.');
  const output: Record<string, string | number | boolean> = {};
  for (const [key, item] of Object.entries(value).slice(0, 30)) {
    if (!/^[a-zA-Z][a-zA-Z0-9_-]{0,39}$/.test(key)) continue;
    if (['__proto__', 'constructor', 'prototype', '_editorialReviewStatus', '_editorialReviewerUid', '_editorialReviewedAt', '_editorialReviewComment', '_editorialChecklistScore'].includes(key)) continue;
    if (typeof item === 'boolean' || (typeof item === 'number' && Number.isFinite(item)) ||
      (typeof item === 'string' && item.length <= (key === 'mcqExplanation' ? 8000 : 500))) {
      output[key] = item;
    }
  }
  return output;
}

function normalizeRecord(value: unknown, index: number): NormalizedRecord {
  if (!isRecord(value)) throw new Error('Record ' + (index + 1) + ' must be a JSON object.');
  if ('id' in value || 'version' in value || value.makePrimary === true) {
    throw new Error('Record ' + (index + 1) + ' attempts to update or publish existing content. Package imports create new private drafts only.');
  }
  const contentType = value.contentType;
  if (!isManagedContentType(contentType)) {
    throw new Error('Record ' + (index + 1) + ' has an unsupported contentType.');
  }
  if (isRecord(value.metadata) && value.metadata.programme === 'csit') {
    throw new Error('This importer stages NEB school content only. TU B.Sc. CSIT material must use the existing CSIT authoring workflow so it is saved to the correct CSIT content store.');
  }
  const destinationType = value.destinationType;
  const destinationId = value.destinationId;
  if (!isManagedDestination(contentType, destinationType, destinationId)) {
    throw new Error('Record ' + (index + 1) + ' targets an unregistered academic destination.');
  }

  const title = typeof value.title === 'string' ? value.title.trim() : '';
  const summary = typeof value.summary === 'string' ? value.summary.trim() : '';
  const body = typeof value.body === 'string' ? value.body.trim() : '';
  const subtype = typeof value.subtype === 'string' ? value.subtype.trim().slice(0, 80) : '';
  if (!title || title.length > 200 || !body || body.length > 80_000 || summary.length > 800) {
    throw new Error('Record ' + (index + 1) + ' has an empty or over-limit title, summary or body.');
  }

  const metadata = normalizeMetadata(value.metadata);
  for (const field of ['publishAt', 'expiresAt'] as const) {
    if (field in metadata && (typeof metadata[field] !== 'string' || !Number.isFinite(Date.parse(metadata[field] as string)))) {
      throw new Error('Record ' + (index + 1) + ' has an invalid notice schedule date.');
    }
  }
  if (typeof metadata.publishAt === 'string' && typeof metadata.expiresAt === 'string' &&
      Date.parse(metadata.expiresAt) <= Date.parse(metadata.publishAt)) {
    throw new Error('Record ' + (index + 1) + ' has an expiry date that is not later than its publication date.');
  }
  if (subtype === 'mcq' && (contentType !== 'question' || destinationType !== 'chapter' || !validManagedMcqMetadata(metadata))) {
    throw new Error('Record ' + (index + 1) + ' is an MCQ without four valid options and a correct answer.');
  }

  if (value.attachments !== undefined && !Array.isArray(value.attachments)) {
    throw new Error('Record ' + (index + 1) + ' attachments must be an array.');
  }
  const rawAttachments = Array.isArray(value.attachments) ? value.attachments : [];
  const attachments = safeManagedAttachments(rawAttachments);
  if (rawAttachments.length > 20 || attachments.length !== rawAttachments.length) {
    throw new Error('Record ' + (index + 1) + ' contains an invalid attachment. Use safe HTTPS, site-relative or owned managed-media references; maximum 20 attachments.');
  }
  if (value.blocks !== undefined && !Array.isArray(value.blocks)) {
    throw new Error('Record ' + (index + 1) + ' blocks must be an array.');
  }
  if (Array.isArray(value.blocks) && value.blocks.length > 80) {
    throw new Error('Record ' + (index + 1) + ' contains more than 80 ordered content blocks.');
  }
  const blocks = safeManagedContentBlocks(value.blocks, attachments, body);

  return {
    contentType,
    destinationType: destinationType as ManagedDestinationType,
    destinationId,
    title,
    summary,
    body,
    subtype,
    metadata,
    attachments,
    blocks,
  };
}

async function sha256(value: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

function itemSnapshot(item: NormalizedRecord, id: string, uid: string, email: string | undefined, now: string) {
  const actor = email || uid;
  return JSON.stringify({
    id,
    contentType: item.contentType,
    destinationType: item.destinationType,
    destinationId: item.destinationId,
    title: item.title,
    summary: item.summary,
    body: item.body,
    subtype: item.subtype,
    metadata: item.metadata,
    attachments: item.attachments,
    blocks: item.blocks,
    status: 'draft' as ManagedContentStatus,
    version: 1,
    updatedAt: now,
    updatedBy: actor,
    createdAt: now,
    createdBy: actor,
    publishedAt: null,
  });
}


type AcademicPackageManifest = {
  recordIds: string[];
  records?: Array<{
    id?: string;
    title?: string;
    contentType?: string;
    destinationType?: string;
    destinationId?: string;
  }>;
};

type AcademicPackageRow = {
  id: string;
  package_sha256: string;
  schema_version: number;
  record_count: number;
  asset_count: number;
  status: string;
  manifest_json: string;
  actor_uid: string;
  created_at: string;
  updated_at: string;
};

type AcademicPackageContentRow = {
  id: string;
  created_by_uid: string;
  content_type: string;
  destination_type: string;
  destination_id: string;
  title: string;
  status: ManagedContentStatus;
  version: number;
  updated_at: string;
  updated_by_email: string | null;
  created_at: string;
  created_by_email: string | null;
  published_at: string | null;
  metadata_json?: string;
};

type AcademicPackageCounts = {
  draft: number;
  needsReview: number;
  changesRequested: number;
  approved: number;
  published: number;
  rejected: number;
  unpublished: number;
  archived: number;
  missing: number;
  other: number;
};

function parseAcademicPackageManifest(value: string): AcademicPackageManifest | null {
  try {
    const parsed: unknown = JSON.parse(value);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
    const candidate = parsed as Record<string, unknown>;
    if (!Array.isArray(candidate.recordIds) || candidate.recordIds.length < 1 ||
        candidate.recordIds.length > MAX_RECORDS ||
        !candidate.recordIds.every((id) => typeof id === 'string' && /^[a-zA-Z0-9_-]{6,96}$/.test(id))) {
      return null;
    }
    if (new Set(candidate.recordIds).size !== candidate.recordIds.length) return null;
    const records = Array.isArray(candidate.records)
      ? candidate.records.filter((record): record is NonNullable<AcademicPackageManifest['records']>[number] =>
          Boolean(record) && typeof record === 'object' && !Array.isArray(record))
      : [];
    return { recordIds: candidate.recordIds as string[], records };
  } catch {
    return null;
  }
}

function editorialState(row: AcademicPackageContentRow | undefined): keyof AcademicPackageCounts {
  if (!row) return 'missing';
  let metadata: Record<string, unknown> = {};
  try {
    const parsed: unknown = JSON.parse(row.metadata_json || '{}');
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) metadata = parsed as Record<string, unknown>;
  } catch {
    metadata = {};
  }
  const review = metadata._editorialReviewStatus;
  if (row.status === 'published') return 'published';
  if (row.status === 'needs_review' && review === 'approved') return 'approved';
  if (row.status === 'needs_review') return 'needsReview';
  if (row.status === 'draft' && review === 'revision_requested') return 'changesRequested';
  if (row.status === 'archived' && review === 'rejected') return 'rejected';
  if (row.status === 'draft') return 'draft';
  if (row.status === 'unpublished') return 'unpublished';
  if (row.status === 'archived') return 'archived';
  return 'other';
}

function emptyPackageCounts(): AcademicPackageCounts {
  return {
    draft: 0, needsReview: 0, changesRequested: 0, approved: 0,
    published: 0, rejected: 0, unpublished: 0, archived: 0, missing: 0, other: 0,
  };
}

function packageWorkflowLabel(counts: AcademicPackageCounts, recordCount: number): string {
  if (counts.missing > 0) return 'Integrity check needed';
  if (counts.published === recordCount) return 'All records published';
  const started = recordCount - counts.draft - counts.missing;
  if (started === 0) return 'Staged · private drafts';
  if (counts.approved === recordCount) return 'Approved · awaiting publication';
  if (counts.published > 0) return 'Partially published';
  return 'Partially reviewed';
}

async function readPackageRecordRows(
  db: NonNullable<ReturnType<typeof getAnalyticsDb>>,
  recordIds: string[],
): Promise<Map<string, AcademicPackageContentRow>> {
  const found = new Map<string, AcademicPackageContentRow>();
  const chunkSize = 800;
  for (let offset = 0; offset < recordIds.length; offset += chunkSize) {
    const chunk = recordIds.slice(offset, offset + chunkSize);
    const placeholders = chunk.map((_, index) => '?' + (index + 1)).join(',');
    const sql = 'SELECT id,created_by_uid,content_type,destination_type,destination_id,title,status,version,updated_at,updated_by_email,created_at,created_by_email,published_at,metadata_json ' +
      'FROM managed_site_content WHERE id IN (' + placeholders + ')';
    const result = await db.prepare(sql).bind(...chunk).all<AcademicPackageContentRow>();
    for (const row of result.results ?? []) found.set(row.id, row);
  }
  return found;
}

function packageSummary(
  row: AcademicPackageRow,
  manifest: AcademicPackageManifest,
  contentRows: Map<string, AcademicPackageContentRow>,
) {
  const counts = emptyPackageCounts();
  for (const id of manifest.recordIds) counts[editorialState(contentRows.get(id))] += 1;
  return {
    id: row.id,
    packageSha256: row.package_sha256,
    schemaVersion: row.schema_version,
    recordCount: row.record_count,
    assetCount: row.asset_count,
    status: row.status,
    actorUid: row.actor_uid,
    stagedAt: row.created_at,
    updatedAt: row.updated_at,
    progress: counts,
    workflowLabel: packageWorkflowLabel(counts, row.record_count),
  };
}

export async function GET(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!packageReadLimiter.check(ip)) {
    return jsonError('Too many academic-package reads. Please wait and retry.', 429, 'ACADEMIC_PACKAGE_READ_RATE_LIMITED');
  }

  const auth = await requirePermission(req.headers, 'content.read', {
    primaryOwnerOnly: true,
    auditAction: 'academic_package_imports_read',
    auditTarget: '/api/admin/academic-packages',
  });
  if (!auth.authorized || !auth.uid) {
    return jsonError(auth.error || 'Forbidden', auth.status, auth.code);
  }

  const db = getAnalyticsDb();
  if (!db) return jsonError('ANALYTICS_DB is unavailable. Private package records could not be read.', 503, 'ACADEMIC_PACKAGE_STORAGE_UNAVAILABLE');

  try {
    const packageId = new URL(req.url).searchParams.get('id');
    let rows: AcademicPackageRow[];
    if (packageId) {
      if (!/^[a-zA-Z0-9_-]{6,96}$/.test(packageId)) {
        return jsonError('Invalid academic package ID.', 400, 'INVALID_ACADEMIC_PACKAGE_ID');
      }
      const row = await db.prepare(
        'SELECT id,package_sha256,schema_version,record_count,asset_count,status,manifest_json,actor_uid,created_at,updated_at ' +
        'FROM academic_package_imports WHERE id = ?1 LIMIT 1'
      ).bind(packageId).first<AcademicPackageRow>();
      if (!row) return jsonError('Academic package was not found.', 404, 'ACADEMIC_PACKAGE_NOT_FOUND');
      rows = [row];
    } else {
      const result = await db.prepare(
        'SELECT id,package_sha256,schema_version,record_count,asset_count,status,manifest_json,actor_uid,created_at,updated_at ' +
        'FROM academic_package_imports ORDER BY created_at DESC LIMIT 25'
      ).all<AcademicPackageRow>();
      rows = result.results ?? [];
    }

    const parsedPackages = rows.map((row) => {
      const manifest = parseAcademicPackageManifest(row.manifest_json);
      if (!manifest || manifest.recordIds.length !== Number(row.record_count)) {
        throw new Error('ACADEMIC_PACKAGE_MANIFEST_INVALID');
      }
      return { row, manifest };
    });
    const uniqueIds: string[] = [];
    for (const { manifest } of parsedPackages) {
      for (const id of manifest.recordIds) {
        if (!uniqueIds.includes(id)) uniqueIds.push(id);
      }
    }
    const contentRows = uniqueIds.length ? await readPackageRecordRows(db, uniqueIds) : new Map<string, AcademicPackageContentRow>();
    for (const { row, manifest } of parsedPackages) {
      for (const id of manifest.recordIds) {
        const content = contentRows.get(id);
        if (content && content.created_by_uid !== row.actor_uid) {
          throw new Error('ACADEMIC_PACKAGE_RECORD_ASSOCIATION_INVALID');
        }
      }
    }

    if (!packageId) {
      return NextResponse.json({
        items: parsedPackages.map(({ row, manifest }) => packageSummary(row, manifest, contentRows)),
      }, { headers: HEADERS });
    }

    const { row, manifest } = parsedPackages[0];
    const records = manifest.recordIds.map((id) => {
      const content = contentRows.get(id);
      const descriptor = manifest.records?.find((entry) => entry.id === id);
      const state = editorialState(content);
      return {
        id,
        title: content?.title || descriptor?.title || 'Unavailable imported record',
        contentType: content?.content_type || descriptor?.contentType || 'unknown',
        destinationType: content?.destination_type || descriptor?.destinationType || '',
        destinationId: content?.destination_id || descriptor?.destinationId || '',
        status: content?.status || 'missing',
        editorialState: state,
        version: content?.version ?? null,
        updatedAt: content?.updated_at || null,
        updatedBy: content?.updated_by_email || null,
        createdAt: content?.created_at || null,
        createdBy: content?.created_by_email || null,
        publishedAt: content?.published_at || null,
      };
    });

    return NextResponse.json({
      item: {
        ...packageSummary(row, manifest, contentRows),
        records,
        manifestSchema: 'nebnotes-academic-package-import',
        stagedAs: 'private-drafts',
      },
    }, { headers: HEADERS });
  } catch (error) {
    if (error instanceof Error && error.message === 'ACADEMIC_PACKAGE_MANIFEST_INVALID') {
      return jsonError('The saved package manifest is invalid. Records were not changed; investigate the package audit entry before proceeding.', 503, 'ACADEMIC_PACKAGE_MANIFEST_INVALID');
    }
    if (error instanceof Error && error.message === 'ACADEMIC_PACKAGE_RECORD_ASSOCIATION_INVALID') {
      return jsonError('A package record does not belong to the package staging actor. The association was not exposed; investigate the import audit entry.', 503, 'ACADEMIC_PACKAGE_RECORD_ASSOCIATION_INVALID');
    }
    console.error('[admin/academic-packages] Failed to read staged package metadata.', {
      message: error instanceof Error ? error.message.slice(0, 300) : 'Unknown error',
    });
    return jsonError('Academic package metadata could not be loaded. No content was changed.', 503, 'ACADEMIC_PACKAGE_READ_FAILED');
  }
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!limiter.check(ip)) return jsonError('Too many academic-package import attempts. Please wait and retry.', 429);

  const rawRequest = await req.text().catch(() => '');
  if (!rawRequest || new TextEncoder().encode(rawRequest).byteLength > MAX_REQUEST_BYTES) {
    return jsonError('The import request is empty or exceeds the 32 MiB request-envelope limit.', 413, 'ACADEMIC_PACKAGE_TOO_LARGE');
  }

  let requestBody: unknown;
  try {
    requestBody = JSON.parse(rawRequest);
  } catch {
    return jsonError('The import request is not valid JSON.', 400);
  }
  if (!isRecord(requestBody) || typeof requestBody.packageJson !== 'string') {
    return jsonError('A packageJson string is required.', 400);
  }
  const packageJson = requestBody.packageJson;
  if (new TextEncoder().encode(packageJson).byteLength > MAX_PACKAGE_BYTES) {
    return jsonError('The academic package exceeds the 16 MiB limit.', 413, 'ACADEMIC_PACKAGE_TOO_LARGE');
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(packageJson);
  } catch {
    return jsonError('The academic package is not valid JSON.', 400);
  }
  if (containsUnsafeKey(parsed)) return jsonError('The academic package contains a prohibited object key.', 400, 'UNSAFE_PACKAGE_KEY');

  const packageSource = parsePackage(parsed);
  if ('error' in packageSource) return jsonError(packageSource.error, 400, 'INVALID_ACADEMIC_PACKAGE');
  if (packageSource.records.length < 1 || packageSource.records.length > MAX_RECORDS) {
    return jsonError('Provide between 1 and 200 content records per import.', 400, 'INVALID_ACADEMIC_PACKAGE_SIZE');
  }

  let records: NormalizedRecord[];
  try {
    records = packageSource.records.map((record, index) => normalizeRecord(record, index));
  } catch (error) {
    return jsonError(error instanceof Error ? error.message : 'The academic package contains an invalid record.', 400, 'INVALID_ACADEMIC_PACKAGE_RECORD');
  }

  const assetCount = records.reduce((total, item) => total + item.attachments.length, 0);
  if (assetCount > 1000) return jsonError('An academic package may contain at most 1,000 attachments.', 400);

  const payloadHash = await sha256(packageJson);
  const auth = await requirePermission(req.headers, 'content.create', {
    primaryOwnerOnly: true,
    requireReauthProof: true,
    reauthBinding: {
      action: IMPORT_ACTION,
      resourceType: IMPORT_RESOURCE,
      resourceId: '*',
      payloadHash,
    },
    auditAction: IMPORT_ACTION,
    auditTarget: '/api/admin/academic-packages',
  });
  if (!auth.authorized || !auth.uid || !auth.role) {
    return jsonError(auth.error || 'Forbidden', auth.status, auth.code);
  }

  const db = getAnalyticsDb();
  if (!db) return jsonError('ANALYTICS_DB is unavailable. No package records were staged.', 503);

  const mediaAttachments = records.flatMap((item) => item.attachments);
  const managedMedia = mediaAttachments.filter((item) => item.storageKey);
  if (mediaAttachments.some((item) => item.url.startsWith('/api/media/') && !item.storageKey)) {
    return jsonError('A managed-media reference is missing its storage key. Reattach the file from the media library and export the package again.', 400);
  }
  if (managedMedia.some((item) => !item.storageKey?.startsWith('school/' + auth.uid + '/'))) {
    return jsonError('A package attachment does not belong to the current administrator account.', 403, 'MEDIA_OWNER_MISMATCH');
  }
  if (managedMedia.length) {
    const bucket = getMediaBucket();
    if (!bucket) return jsonError('MEDIA_DB is unavailable. No package records were staged.', 503, 'MEDIA_DB_UNAVAILABLE');
    try {
      const checks = await Promise.all(managedMedia.map((item) => bucket.head(item.storageKey!)));
      if (checks.some((object) => !object)) {
        return jsonError('One or more package media objects no longer exist. Refresh the media library and export the package again.', 409, 'MEDIA_OBJECT_MISSING');
      }
    } catch {
      return jsonError('Package media could not be verified. No content was staged.', 503, 'MEDIA_VERIFY_FAILED');
    }
  }

  const mcqRecords = records.filter((item) => item.subtype === 'mcq');
  const mcqKeys = new Set<string>();
  for (const item of mcqRecords) {
    const key = item.destinationId + '\u0000' + item.body;
    if (mcqKeys.has(key)) return jsonError('The package contains the same MCQ more than once for one chapter.', 409, 'DUPLICATE_MCQ');
    mcqKeys.add(key);
  }
  if (mcqRecords.length) {
    const index = await db.prepare("SELECT name FROM sqlite_master WHERE type='index' AND name='idx_managed_school_mcq_prompt'").first();
    if (!index) return jsonError('MCQ package imports require migration 0016 in this database.', 503, 'MCQ_MIGRATION_REQUIRED');
    for (const item of mcqRecords) {
      const legacyDuplicate = publishedMcqs.some((candidate) =>
        candidate.status === 'published' && candidate.chapterId === item.destinationId && candidate.questionText?.trim() === item.body
      );
      if (legacyDuplicate) return jsonError('An MCQ in this package already exists in the published question bank.', 409, 'DUPLICATE_MCQ');
      const duplicate = await db.prepare("SELECT id FROM managed_site_content WHERE content_type='question' AND subtype='mcq' AND destination_type='chapter' AND destination_id=?1 AND body=?2 LIMIT 1")
        .bind(item.destinationId, item.body).first();
      if (duplicate) return jsonError('An MCQ in this package already exists in the managed question bank.', 409, 'DUPLICATE_MCQ');
      const sourceIdentifier = typeof item.metadata.sourceIdentifier === 'string' ? item.metadata.sourceIdentifier : '';
      const duplicateStatic = getStaticMcqs(item.destinationId).find((candidate) =>
        candidate.questionText?.trim() === item.body && candidate.id !== sourceIdentifier
      );
      if (duplicateStatic) return jsonError('An MCQ in this package already exists in the static question bank. Adopt that source instead.', 409, 'DUPLICATE_MCQ');
    }
  }

  const staticSourceRecords = records.filter((item) => item.metadata.sourceType === 'static-json');
  const staticSourceIds = new Set<string>();
  for (const item of staticSourceRecords) {
    const sourceIdentifier = typeof item.metadata.sourceIdentifier === 'string' ? item.metadata.sourceIdentifier : '';
    if (!sourceIdentifier || staticSourceIds.has(sourceIdentifier)) {
      return jsonError('The package contains a missing or repeated static source identifier.', 409, 'STATIC_SOURCE_ALREADY_ADOPTED');
    }
    staticSourceIds.add(sourceIdentifier);
    const source = STATIC_EDITOR_CONTENT_RECORDS.find((entry) => entry.sourceIdentifier === sourceIdentifier) || staticSchoolSource(sourceIdentifier);
    if (source && staticSchoolSource(sourceIdentifier) && (!staticSchoolSource(sourceIdentifier)?.adoptable || item.subtype !== 'mcq')) {
      return jsonError('This static MCQ source cannot be imported with the selected question type.', 400, 'INVALID_STATIC_SOURCE');
    }
    if (!source || !['note', 'question'].includes(source.type) || !source.record.chapterId ||
        item.contentType !== source.type || item.destinationType !== 'chapter' || item.destinationId !== source.record.chapterId) {
      return jsonError('A static source or its chapter destination is not supported for adoption.', 400, 'INVALID_STATIC_SOURCE');
    }
    const existing = await db.prepare(
      "SELECT id FROM managed_site_content WHERE json_extract(CASE WHEN json_valid(metadata_json) THEN metadata_json ELSE '{}' END, '$.sourceType')='static-json' AND json_extract(CASE WHEN json_valid(metadata_json) THEN metadata_json ELSE '{}' END, '$.sourceIdentifier')=?1 LIMIT 1"
    ).bind(sourceIdentifier).first<{ id: string }>();
    if (existing) return jsonError('A static source in this package already has a managed copy. Open the existing record instead.', 409, 'STATIC_SOURCE_ALREADY_ADOPTED');
    const guard = await db.prepare("SELECT name FROM sqlite_master WHERE type='index' AND name='idx_managed_content_static_source'").first();
    if (!guard) return jsonError('Static-source adoption requires migration 0014 in this database.', 503, 'STATIC_VISIBILITY_MIGRATION_REQUIRED');
  }

  const packageSha = await sha256(JSON.stringify({ schemaVersion: packageSource.schemaVersion, records }));
  const existingPackage = await db.prepare(
    "SELECT id FROM academic_package_imports WHERE package_sha256=?1 AND status IN ('staged','restored') LIMIT 1"
  ).bind(packageSha).first<{ id: string }>();
  if (existingPackage) return jsonError('This exact academic package has already been staged. No duplicate drafts were created.', 409, 'ACADEMIC_PACKAGE_ALREADY_STAGED');

  const now = new Date().toISOString();
  const importId = createSecureId('pkg');
  const recordIds = records.map(() => createSecureId('site'));
  const manifest = JSON.stringify({
    schema: 'nebnotes-academic-package-import',
    schemaVersion: packageSource.schemaVersion,
    packageSha256: packageSha,
    recordCount: records.length,
    assetCount,
    recordIds,
    records: records.map((item, index) => ({
      id: recordIds[index],
      contentType: item.contentType,
      destinationType: item.destinationType,
      destinationId: item.destinationId,
      title: item.title,
    })),
    stagedAs: 'private-drafts',
  });

  const statements = [
    db.prepare(
      "INSERT INTO academic_package_imports (id, package_sha256, schema_version, record_count, asset_count, status, manifest_json, actor_uid, created_at, updated_at) " +
      "SELECT ?1,?2,?3,?4,?5,'staged',?6,?7,?8,?8 WHERE NOT EXISTS (" +
      "SELECT 1 FROM academic_package_imports WHERE package_sha256=?2 AND status IN ('staged','restored'))"
    ).bind(importId, packageSha, packageSource.schemaVersion, records.length, assetCount, manifest, auth.uid, now),
    ...records.flatMap((item, index) => {
      const id = recordIds[index];
      const snapshot = itemSnapshot(item, id, auth.uid!, auth.email, now);
      return [
        db.prepare(
          "INSERT INTO managed_site_content (id,content_type,destination_type,destination_id,title,summary,body,status,version," +
          "created_by_uid,created_by_email,updated_by_uid,updated_by_email,created_at,updated_at,published_at,subtype,metadata_json,attachments_json,blocks_json) " +
          "SELECT ?1,?2,?3,?4,?5,?6,?7,CASE WHEN EXISTS (SELECT 1 FROM academic_package_imports WHERE id=?15 AND package_sha256=?16 AND status='staged') THEN 'draft' ELSE NULL END,1,?8,?9,?8,?9,?10,?10,NULL,?11,?12,?13,?14"
        ).bind(id, item.contentType, item.destinationType, item.destinationId, item.title, item.summary, item.body,
          auth.uid, auth.email || null, now, item.subtype, JSON.stringify(item.metadata), JSON.stringify(item.attachments),
          JSON.stringify(item.blocks), importId, packageSha),
        db.prepare(
          "INSERT INTO managed_site_content_history (content_id,version,action,snapshot_json,actor_uid,actor_email,created_at) " +
          "SELECT ?1,?2,?3,?4,CASE WHEN EXISTS (" +
          "SELECT 1 FROM managed_site_content WHERE id=?1 AND version=?2 AND status='draft' AND created_by_uid=?5) " +
          "AND EXISTS (SELECT 1 FROM academic_package_imports WHERE id=?8 AND package_sha256=?9 AND status='staged') " +
          "THEN ?5 ELSE NULL END,?6,?7"
        ).bind(id, 1, 'created', snapshot, auth.uid, auth.email || null, now, importId, packageSha),
      ];
    }),
  ];

  try {
    const results = await db.batch(statements);
    if (results.length !== statements.length || results.some((result) =>
      !result.success || Number(result.meta?.changes || 0) !== 1
    )) {
      throw new Error('The academic-package batch did not insert exactly one audit, content and history row per package record.');
    }
  } catch (error) {
    try {
      const duplicate = await db.prepare(
        "SELECT id FROM academic_package_imports WHERE package_sha256=?1 AND status IN ('staged','restored') LIMIT 1"
      ).bind(packageSha).first<{ id: string }>();
      if (duplicate) return jsonError('This exact academic package has already been staged. No duplicate drafts were created.', 409, 'ACADEMIC_PACKAGE_ALREADY_STAGED');
    } catch {
      // Preserve the original batch failure; schema errors are reported below.
    }
    const message = error instanceof Error ? error.message : String(error);
    if (/no such table:\s*academic_package_imports/i.test(message)) {
      return jsonError('The academic-package audit table is unavailable. Confirm that existing migration 0019 is applied to this environment; do not reapply it blindly.', 503, 'ACADEMIC_PACKAGE_SCHEMA_REQUIRED');
    }
    return jsonError('The package was not staged. D1 rejected the atomic import batch, so no partial package was committed.', 503, 'ACADEMIC_PACKAGE_STAGE_FAILED');
  }

  await logSecurityAudit({
    actorUid: auth.uid,
    actorRole: auth.role,
    action: IMPORT_ACTION,
    targetResource: 'academic_package_imports/' + importId,
    result: 'success',
    context: { packageSha256: packageSha, schemaVersion: packageSource.schemaVersion, recordCount: records.length, assetCount },
    ip,
  });
  await recordAdminActivity({
    sourceTool: 'admin-portal',
    actorUid: auth.uid,
    actorLabel: auth.email || auth.uid,
    actionType: 'academic_package_import_staged',
    description: 'Staged ' + records.length + ' academic content records as private drafts (package ' + importId + ').',
    recordId: importId,
    recordType: 'academic_package_import',
  });

  return NextResponse.json({
    ok: true,
    import: { id: importId, packageSha256: packageSha, schemaVersion: packageSource.schemaVersion, recordCount: records.length, assetCount, status: 'staged' },
    items: records.map((item, index) => ({ id: recordIds[index], title: item.title, contentType: item.contentType, status: 'draft' })),
    message: 'All records were staged as private drafts. Nothing was published.',
  }, { headers: HEADERS });
}
