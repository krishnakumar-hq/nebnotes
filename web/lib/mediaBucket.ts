import {
  D1MediaStorageAdapter,
  getMediaDb,
  type MediaObjectBody,
  type MediaObjectMetadata,
  type MediaStorageAdapter,
} from './d1MediaStorage';

export type { MediaObjectBody, MediaObjectMetadata };
export type MediaBucketLike = MediaStorageAdapter;

/**
 * Returns the D1-backed managed media storage adapter bound via MEDIA_DB.
 * R2 is intentionally not used so NEB Notes Nepal remains 100% free-tier.
 */
export function getMediaStorage(): D1MediaStorageAdapter | null {
  const db = getMediaDb();
  if (!db) return null;
  return new D1MediaStorageAdapter(db);
}

export const getMediaBucket = getMediaStorage;
