import { ALL_RESOURCE_DOCUMENTS } from '../../../shared/data/resourceDocuments';
import { SUBJECTS } from '../../../shared/data/curriculum';
import { BACHELOR_RESOURCES } from '../../../shared/data/bachelors/csitResources';
import { ALL_BACHELOR_COURSES } from '../../../shared/data/bachelors';
import type { ResourceDocument } from '../../../shared/types';
import type { BachelorCourseResource } from '../../../shared/types/bachelors';
import type { OfflineResource } from './offlineLibraryTypes';

export const OFFLINE_API_ORIGIN = 'https://nebnotes.pages.dev';
const TRUSTED_PDF_HOSTS = new Set([
  'lib.moecdc.gov.np',
  'moecdc.gov.np',
  'www.moecdc.gov.np',
  'neb.gov.np',
  'www.neb.gov.np',
  'butwal.neb.gov.np',
  'see.gov.np',
  'www.see.gov.np',
  'collegenp.com',
  'www.collegenp.com',
  'hupen.com.np',
  'www.hupen.com.np',
  'prasiddhaacharya.com.np',
  'www.prasiddhaacharya.com.np',
]);

export function normalizeTrustedPdfSource(raw: string | undefined): string | null {
  if (!raw) return null;
  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch {
    return null;
  }
  if (
    (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') ||
    parsed.username || parsed.password || parsed.port || parsed.hash ||
    !TRUSTED_PDF_HOSTS.has(parsed.hostname.toLowerCase())
  ) return null;

  const directPdf = parsed.pathname.toLowerCase().endsWith('.pdf');
  const cdcDownload = parsed.hostname.toLowerCase() === 'lib.moecdc.gov.np' &&
    parsed.pathname === '/elibrary/pages/download.php' &&
    parsed.searchParams.get('direct') === '1' &&
    parsed.searchParams.get('ext')?.toLowerCase() === 'pdf';
  if (!directPdf && !cdcDownload) return null;
  parsed.protocol = 'https:';
  parsed.hostname = parsed.hostname.toLowerCase();
  if (parsed.searchParams.get('k') === '') parsed.searchParams.delete('k');
  return parsed.toString();
}

function schoolResource(resource: ResourceDocument): OfflineResource | null {
  if (!resource.isVerified) return null;
  const sourceUrl = normalizeTrustedPdfSource(resource.sourceUrl);
  const subject = SUBJECTS.find((item) => item.id === resource.subjectId);
  if (!sourceUrl || !subject) return null;
  return {
    resourceId: resource.id,
    track: 'school',
    title: resource.title,
    format: 'pdf',
    mimeType: 'application/pdf',
    subjectId: subject.id,
    subjectName: subject.name,
    grade: String(subject.grade),
    ...(subject.stream ? { stream: subject.stream } : {}),
    ...(resource.chapterId ? { chapterId: resource.chapterId } : {}),
    sourceUrl,
    downloadUrl: OFFLINE_API_ORIGIN + '/api/proxy-pdf?url=' + encodeURIComponent(sourceUrl),
    sourceVersion: resource.updatedAt || (resource.year ? 'year-' + resource.year : 'catalog-v1'),
  };
}

function hasUnsupportedEmbeddedAssets(resource: BachelorCourseResource): boolean {
  if (Array.isArray(resource.attachments) && resource.attachments.length > 0) return true;
  return /!\[[^\]]*\]\([^)]+\)|<img\b|<svg\b|src\s*=\s*["']\/images\//i.test(resource.content || '');
}

function csitResource(resource: BachelorCourseResource): OfflineResource | null {
  if (
    resource.programmeId !== 'csit' ||
    resource.unitNumber !== 1 ||
    (resource.status !== 'published' && resource.status !== 'verified') ||
    !resource.content?.trim() ||
    hasUnsupportedEmbeddedAssets(resource)
  ) return null;
  const course = ALL_BACHELOR_COURSES.find((item) => item.id === resource.courseId);
  if (!course) return null;
  return {
    resourceId: resource.id,
    track: 'csit',
    title: resource.title,
    format: 'markdown',
    mimeType: 'text/markdown',
    subjectId: resource.courseId,
    subjectName: course.title,
    semester: resource.semesterNumber,
    courseId: course.id,
    courseName: course.title,
    ...(resource.unitId ? { unitId: resource.unitId } : {}),
    ...(resource.unitNumber == null ? {} : { unitNumber: resource.unitNumber }),
    sourceUrl: 'bundle:' + resource.id,
    sourceVersion: String(resource.version || resource.updatedAt || 'catalog-v1'),
    content: resource.content,
  };
}

export function buildOfflineCatalogue(): OfflineResource[] {
  const school = ALL_RESOURCE_DOCUMENTS.map(schoolResource).filter(
    (item): item is OfflineResource => Boolean(item),
  );
  const csit = BACHELOR_RESOURCES.map(csitResource).filter(
    (item): item is OfflineResource => Boolean(item),
  );
  const seen = new Set<string>();
  return [...school, ...csit].filter((item) => {
    if (seen.has(item.resourceId)) return false;
    seen.add(item.resourceId);
    return true;
  });
}

export function getSchoolResourcesForSubject(subjectId: string): OfflineResource[] {
  return buildOfflineCatalogue().filter((item) => item.track === 'school' && item.subjectId === subjectId);
}

export function findOfflineResource(resourceId: string): OfflineResource | undefined {
  return buildOfflineCatalogue().find((item) => item.resourceId === resourceId);
}

export function isSafeProxyDownloadUrl(value: string | undefined): boolean {
  if (!value) return false;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' &&
      url.hostname === 'nebnotes.pages.dev' &&
      url.pathname === '/api/proxy-pdf' &&
      Boolean(url.searchParams.get('url')) &&
      url.username === '' && url.password === '' && url.port === '';
  } catch {
    return false;
  }
}
