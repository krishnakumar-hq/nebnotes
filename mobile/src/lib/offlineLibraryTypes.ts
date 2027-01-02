export type OfflineTrack = 'school' | 'csit';
export type OfflineFormat = 'pdf' | 'markdown';
export type OfflineDownloadStatus = 'available' | 'queued' | 'downloading' | 'completed' | 'failed' | 'cancelled';

export interface OfflineResource {
  resourceId: string;
  track: OfflineTrack;
  title: string;
  format: OfflineFormat;
  mimeType: string;
  subjectId: string;
  subjectName: string;
  grade?: string;
  stream?: string;
  semester?: number;
  courseId?: string;
  courseName?: string;
  unitId?: string;
  unitNumber?: number;
  chapterId?: string;
  sourceUrl: string;
  downloadUrl?: string;
  sourceVersion: string;
  expectedFileSize?: number;
  content?: string;
}

export interface OfflineDownloadRecord extends OfflineResource {
  status: OfflineDownloadStatus;
  localFileName: string | null;
  localVersion: string | null;
  downloadedBytes: number;
  totalBytes: number | null;
  fileSize: number;
  checksumMd5: string | null;
  downloadedAt: string | null;
  validatedAt: string | null;
  lastError: string | null;
  tempFileName: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface OfflineFileInfo {
  exists: boolean;
  isDirectory?: boolean;
  size?: number;
  md5?: string;
}

export interface OfflineDownloadProgress {
  totalBytesWritten: number;
  totalBytesExpectedToWrite: number;
}

export interface OfflineDownloadResult {
  uri: string;
  status: number;
  mimeType: string | null;
  headers: Record<string, string>;
  md5?: string;
}

export interface OfflineDownloadTask {
  downloadAsync(): Promise<OfflineDownloadResult | null>;
  cancelAsync(): Promise<void>;
}

export interface OfflineFileSystem {
  documentDirectory: string | null;
  makeDirectoryAsync(uri: string, options?: { intermediates?: boolean }): Promise<void>;
  readDirectoryAsync(uri: string): Promise<string[]>;
  createDownloadResumable(
    url: string,
    fileUri: string,
    options: { md5?: boolean; headers?: Record<string, string> },
    callback?: (progress: OfflineDownloadProgress) => void,
  ): OfflineDownloadTask;
  writeAsStringAsync(uri: string, contents: string): Promise<void>;
  readAsStringAsync(uri: string, options?: { encoding?: 'base64' | 'utf8'; position?: number; length?: number }): Promise<string>;
  getInfoAsync(uri: string, options?: { md5?: boolean }): Promise<OfflineFileInfo>;
  moveAsync(options: { from: string; to: string }): Promise<void>;
  deleteAsync(uri: string, options?: { idempotent?: boolean }): Promise<void>;
}

export interface OfflineLibraryStore {
  initialize(): Promise<void>;
  getAll(): Promise<OfflineDownloadRecord[]>;
  getById(resourceId: string): Promise<OfflineDownloadRecord | null>;
  getStorageUsedBytes(): Promise<number>;
  upsertResource(resource: OfflineResource): Promise<void>;
  markQueued(resourceId: string): Promise<void>;
  markDownloading(resourceId: string, tempFileName: string): Promise<void>;
  updateProgress(resourceId: string, written: number, expected: number | null): Promise<void>;
  complete(resourceId: string, input: {
    fileName: string;
    localVersion: string;
    fileSize: number;
    checksumMd5: string | null;
  }): Promise<string | null>;
  markFailed(resourceId: string, message: string): Promise<void>;
  markCancelled(resourceId: string, message: string): Promise<void>;
  markMissing(resourceId: string, message: string): Promise<void>;
  remove(resourceId: string): Promise<string[]>;
  removeAll(): Promise<string[]>;
  getReferencedFileNames(): Promise<string[]>;
  subscribe(listener: () => void): () => void;
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  let value = bytes;
  let index = 0;
  while (value >= 1024 && index < units.length - 1) {
    value /= 1024;
    index += 1;
  }
  return (index === 0 ? String(Math.round(value)) : value.toFixed(1)) + ' ' + units[index];
}

export function hasDownloadedVersion(record: OfflineDownloadRecord | null): boolean {
  return Boolean(record?.localFileName && record.localVersion);
}

export function hasUpdateAvailable(record: OfflineDownloadRecord | null): boolean {
  return hasDownloadedVersion(record) && Boolean(record?.sourceVersion && record.localVersion !== record.sourceVersion);
}
