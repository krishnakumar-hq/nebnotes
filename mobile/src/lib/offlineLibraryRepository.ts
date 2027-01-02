import {
  OFFLINE_LIBRARY_DATABASE_VERSION,
  OFFLINE_LIBRARY_MIGRATIONS,
} from './offlineLibrarySchema';
import type {
  OfflineDownloadRecord,
  OfflineLibraryStore,
  OfflineResource,
} from './offlineLibraryTypes';
import type { LearningSqlDatabase } from './learningRepository';

type DownloadRow = {
  resource_id: string;
  track: 'school' | 'csit';
  title: string;
  format: 'pdf' | 'markdown';
  mime_type: string;
  subject_id: string;
  subject_name: string;
  grade: string | null;
  stream: string | null;
  semester: number | null;
  course_id: string | null;
  course_name: string | null;
  unit_id: string | null;
  unit_number: number | null;
  chapter_id: string | null;
  source_url: string;
  source_version: string;
  expected_file_size: number | null;
  status: OfflineDownloadRecord['status'];
  local_file_name: string | null;
  local_version: string | null;
  downloaded_bytes: number;
  total_bytes: number | null;
  file_size: number;
  checksum_md5: string | null;
  downloaded_at: string | null;
  validated_at: string | null;
  last_error: string | null;
  temp_file_name: string | null;
  created_at: string;
  updated_at: string;
};

const timestamp = () => new Date().toISOString();

function mapRow(row: DownloadRow): OfflineDownloadRecord {
  return {
    resourceId: row.resource_id,
    track: row.track,
    title: row.title,
    format: row.format,
    mimeType: row.mime_type,
    subjectId: row.subject_id,
    subjectName: row.subject_name,
    ...(row.grade ? { grade: row.grade } : {}),
    ...(row.stream ? { stream: row.stream } : {}),
    ...(row.semester == null ? {} : { semester: row.semester }),
    ...(row.course_id ? { courseId: row.course_id } : {}),
    ...(row.course_name ? { courseName: row.course_name } : {}),
    ...(row.unit_id ? { unitId: row.unit_id } : {}),
    ...(row.unit_number == null ? {} : { unitNumber: row.unit_number }),
    ...(row.chapter_id ? { chapterId: row.chapter_id } : {}),
    sourceUrl: row.source_url,
    sourceVersion: row.source_version,
    ...(row.expected_file_size == null ? {} : { expectedFileSize: row.expected_file_size }),
    status: row.status,
    localFileName: row.local_file_name,
    localVersion: row.local_version,
    downloadedBytes: Number(row.downloaded_bytes || 0),
    totalBytes: row.total_bytes == null ? null : Number(row.total_bytes),
    fileSize: Number(row.file_size || 0),
    checksumMd5: row.checksum_md5,
    downloadedAt: row.downloaded_at,
    validatedAt: row.validated_at,
    lastError: row.last_error,
    tempFileName: row.temp_file_name,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export class OfflineLibraryStorageError extends Error {
  constructor(message: string, cause?: unknown) {
    super(message);
    this.name = 'OfflineLibraryStorageError';
    if (cause !== undefined) (this as Error & { cause?: unknown }).cause = cause;
  }
}

export class OfflineLibraryRepository implements OfflineLibraryStore {
  private initialized = false;
  private transactionTail: Promise<void> = Promise.resolve();
  private listeners = new Set<() => void>();
  private readonly db: LearningSqlDatabase;

  constructor(database: LearningSqlDatabase) {
    this.db = database;
  }

  async initialize(): Promise<void> {
    if (this.initialized) return;
    try {
      const integrity = await this.db.getFirstAsync<{ integrity_check: string }>('PRAGMA integrity_check');
      if (integrity && integrity.integrity_check !== 'ok') {
        throw new Error('Offline-library SQLite integrity check failed.');
      }
      const current = await this.db.getFirstAsync<{ user_version: number }>('PRAGMA user_version');
      const installed = Number(current?.user_version ?? 0);
      for (const migration of OFFLINE_LIBRARY_MIGRATIONS) {
        if (migration.version <= installed) continue;
        await this.runSerializedTransaction(async (transaction) => {
          await transaction.execAsync(migration.sql);
          await transaction.execAsync('PRAGMA user_version = ' + migration.version);
        });
      }
      const verified = await this.db.getFirstAsync<{ user_version: number }>('PRAGMA user_version');
      if (Number(verified?.user_version ?? 0) !== OFFLINE_LIBRARY_DATABASE_VERSION) {
        throw new Error('Offline-library schema version did not advance.');
      }
      this.initialized = true;
    } catch (error) {
      throw new OfflineLibraryStorageError(
        'Offline downloads could not be initialized. Existing student learning data was not changed.',
        error,
      );
    }
  }

  private runSerializedTransaction(task: (transaction: LearningSqlDatabase) => Promise<void>): Promise<void> {
    const next = this.transactionTail.then(() => this.db.withTransactionAsync(task));
    this.transactionTail = next.then(() => undefined, () => undefined);
    return next;
  }

  private ready(): void {
    if (!this.initialized) throw new OfflineLibraryStorageError('Offline library is still initializing.');
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private emit(): void {
    this.listeners.forEach((listener) => listener());
  }

  async getAll(): Promise<OfflineDownloadRecord[]> {
    this.ready();
    const rows = await this.db.getAllAsync<DownloadRow>(
      'SELECT * FROM offline_downloads ORDER BY updated_at DESC, title COLLATE NOCASE',
    );
    return rows.map(mapRow);
  }

  async getById(resourceId: string): Promise<OfflineDownloadRecord | null> {
    this.ready();
    const row = await this.db.getFirstAsync<DownloadRow>(
      'SELECT * FROM offline_downloads WHERE resource_id = ? LIMIT 1',
      resourceId,
    );
    return row ? mapRow(row) : null;
  }

  async getStorageUsedBytes(): Promise<number> {
    this.ready();
    const row = await this.db.getFirstAsync<{ used: number }>(
      'SELECT COALESCE(SUM(file_size), 0) AS used FROM offline_downloads WHERE local_file_name IS NOT NULL',
    );
    return Number(row?.used ?? 0);
  }

  async upsertResource(resource: OfflineResource): Promise<void> {
    this.ready();
    const now = timestamp();
    await this.db.runAsync(
      'INSERT INTO offline_downloads (resource_id, track, title, format, mime_type, subject_id, subject_name, grade, stream, semester, course_id, course_name, unit_id, unit_number, chapter_id, source_url, source_version, expected_file_size, status, created_at, updated_at) ' +
      "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'available', ?, ?) " +
      'ON CONFLICT(resource_id) DO UPDATE SET track=excluded.track, title=excluded.title, format=excluded.format, mime_type=excluded.mime_type, subject_id=excluded.subject_id, subject_name=excluded.subject_name, grade=excluded.grade, stream=excluded.stream, semester=excluded.semester, course_id=excluded.course_id, course_name=excluded.course_name, unit_id=excluded.unit_id, unit_number=excluded.unit_number, chapter_id=excluded.chapter_id, source_url=excluded.source_url, source_version=excluded.source_version, expected_file_size=excluded.expected_file_size, updated_at=excluded.updated_at',
      resource.resourceId,
      resource.track,
      resource.title,
      resource.format,
      resource.mimeType,
      resource.subjectId,
      resource.subjectName,
      resource.grade ?? null,
      resource.stream ?? null,
      resource.semester ?? null,
      resource.courseId ?? null,
      resource.courseName ?? null,
      resource.unitId ?? null,
      resource.unitNumber ?? null,
      resource.chapterId ?? null,
      resource.sourceUrl,
      resource.sourceVersion,
      resource.expectedFileSize ?? null,
      now,
      now,
    );
    this.emit();
  }

  async markQueued(resourceId: string): Promise<void> {
    this.ready();
    await this.db.runAsync(
      "UPDATE offline_downloads SET status='queued', downloaded_bytes=0, total_bytes=NULL, last_error=NULL, updated_at=? WHERE resource_id=?",
      timestamp(),
      resourceId,
    );
    this.emit();
  }

  async markDownloading(resourceId: string, tempFileName: string): Promise<void> {
    this.ready();
    await this.db.runAsync(
      "UPDATE offline_downloads SET status='downloading', downloaded_bytes=0, total_bytes=NULL, temp_file_name=?, last_error=NULL, updated_at=? WHERE resource_id=?",
      tempFileName,
      timestamp(),
      resourceId,
    );
    this.emit();
  }

  async updateProgress(resourceId: string, written: number, expected: number | null): Promise<void> {
    this.ready();
    await this.db.runAsync(
      "UPDATE offline_downloads SET downloaded_bytes=?, total_bytes=?, updated_at=? WHERE resource_id=? AND status IN ('queued', 'downloading')",
      Math.max(0, Math.floor(written)),
      expected == null || expected < 0 ? null : Math.floor(expected),
      timestamp(),
      resourceId,
    );
    this.emit();
  }

  async complete(resourceId: string, input: {
    fileName: string;
    localVersion: string;
    fileSize: number;
    checksumMd5: string | null;
  }): Promise<string | null> {
    this.ready();
    const existing = await this.getById(resourceId);
    if (!existing) throw new OfflineLibraryStorageError('Download metadata disappeared before commit.');
    await this.runSerializedTransaction(async (transaction) => {
      await transaction.runAsync(
        "UPDATE offline_downloads SET status='completed', local_file_name=?, local_version=?, downloaded_bytes=?, total_bytes=?, file_size=?, checksum_md5=?, downloaded_at=?, validated_at=?, last_error=NULL, temp_file_name=NULL, updated_at=? WHERE resource_id=?",
        input.fileName,
        input.localVersion,
        input.fileSize,
        input.fileSize,
        input.fileSize,
        input.checksumMd5,
        timestamp(),
        timestamp(),
        timestamp(),
        resourceId,
      );
    });
    this.emit();
    return existing.localFileName && existing.localFileName !== input.fileName
      ? existing.localFileName
      : null;
  }

  async markFailed(resourceId: string, message: string): Promise<void> {
    this.ready();
    await this.db.runAsync(
      "UPDATE offline_downloads SET status='failed', last_error=?, temp_file_name=NULL, updated_at=? WHERE resource_id=?",
      message.slice(0, 500),
      timestamp(),
      resourceId,
    );
    this.emit();
  }

  async markCancelled(resourceId: string, message: string): Promise<void> {
    this.ready();
    await this.db.runAsync(
      "UPDATE offline_downloads SET status='cancelled', last_error=?, temp_file_name=NULL, downloaded_bytes=0, total_bytes=NULL, updated_at=? WHERE resource_id=?",
      message.slice(0, 500),
      timestamp(),
      resourceId,
    );
    this.emit();
  }

  async markMissing(resourceId: string, message: string): Promise<void> {
    this.ready();
    await this.db.runAsync(
      "UPDATE offline_downloads SET status='failed', local_file_name=NULL, local_version=NULL, file_size=0, checksum_md5=NULL, downloaded_bytes=0, last_error=?, validated_at=?, updated_at=? WHERE resource_id=?",
      message.slice(0, 500),
      timestamp(),
      timestamp(),
      resourceId,
    );
    this.emit();
  }

  async remove(resourceId: string): Promise<string[]> {
    this.ready();
    const current = await this.getById(resourceId);
    await this.db.runAsync('DELETE FROM offline_downloads WHERE resource_id=?', resourceId);
    this.emit();
    return [current?.localFileName, current?.tempFileName].filter((value): value is string => Boolean(value));
  }

  async removeAll(): Promise<string[]> {
    this.ready();
    const rows = await this.getAll();
    await this.db.runAsync('DELETE FROM offline_downloads');
    this.emit();
    return rows.flatMap((row) => [row.localFileName, row.tempFileName].filter((value): value is string => Boolean(value)));
  }

  async getReferencedFileNames(): Promise<string[]> {
    this.ready();
    const rows = await this.db.getAllAsync<{ local_file_name: string | null; temp_file_name: string | null }>(
      'SELECT local_file_name, temp_file_name FROM offline_downloads',
    );
    return rows.flatMap((row) => [row.local_file_name, row.temp_file_name].filter((value): value is string => Boolean(value)));
  }
}
