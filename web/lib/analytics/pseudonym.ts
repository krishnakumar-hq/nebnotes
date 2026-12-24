import { getAnalyticsPepper } from './d1Client';

/**
 * Derives a deterministic, non-reversible pseudonymous student_key from a verified Firebase UID.
 * Keeps student UIDs, emails, names, and phone numbers out of D1 analytics tables.
 */
export async function deriveStudentKey(
  uid: string,
  headers?: Headers,
  requestUrl?: string
): Promise<string> {
  const input = `${getAnalyticsPepper(headers, requestUrl)}:${uid.trim()}`;
  const bytes = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  const hex = Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
  return `stu_${hex.slice(0, 28)}`;
}
