import { getAnalyticsDb } from './analytics/d1Client';
import type { D1DatabaseLike } from './analytics/types';
import { CHAPTERS, SUBJECTS } from '../../shared/data/curriculum';
import { createSecureId } from './secureIds';
import { notifyForAdminActivity } from './adminNotifications';

export type ActivitySourceTool =
  | 'admin-portal'
  | 'python-studio'
  | 'github'
  | 'antigravity'
  | 'external-github'
  | 'cloudflare-pages';

export interface AdminActivityEventRecord {
  id: string;
  sourceTool: ActivitySourceTool | string;
  actorUid: string | null;
  actorLabel: string;
  actionType: string;
  description: string;
  repository: string;
  branch: string | null;
  commitSha: string | null;
  prNumber: number | null;
  prUrl: string | null;
  changedPaths: string[];
  recordId: string | null;
  recordType: string | null;
  gradeOrSemester: string | null;
  subjectOrCourse: string | null;
  chapterOrUnit: string | null;
  previousSummary: string | null;
  newSummary: string | null;
  diffSummary: string | null;
  publicationStatus: string | null;
  buildStatus: string | null;
  deploymentStatus: string | null;
  deploymentUrl: string | null;
  createdAt: string;
}

export interface PathLocationMeta {
  area: string;
  gradeOrSemester?: string;
  subjectOrCourse?: string;
  chapterOrUnit?: string;
  websiteRoute?: string;
}

/**
 * Maps a repository file path to curriculum metadata and website route when identifiable.
 */
export function describeRepoFilePath(filePath: string): PathLocationMeta {
  const clean = filePath.replace(/\\/g, '/').replace(/^\/+/, '');
  const schoolMatch = clean.match(
    /shared\/data\/(?:editor-content\/universal-studio\/)?school\/([^/]+)\/grade-(\d+)\/([^/]+)\/([^/]+)$/i
  );
  if (schoolMatch) {
    const [, kind, grade, subjectSlug, filename] = schoolMatch;
    const subject = SUBJECTS.find(
      (s) => s.id === subjectSlug || s.id.endsWith(`-${subjectSlug}`)
    );
    const chapterId = filename.replace(/(\.note)?\.json$/i, '');
    const chapter = CHAPTERS.find((c) => c.id === chapterId);
    return {
      area: `School ${kind}`,
      gradeOrSemester: `Grade ${grade}`,
      subjectOrCourse: subject?.name || subjectSlug,
      chapterOrUnit: chapter?.title || chapterId,
      websiteRoute: subject ? `/subjects/${subject.id}` : `/subjects`,
    };
  }

  const csitMatch = clean.match(
    /shared\/data\/bachelors\/(?:editor-content\/universal-studio\/)?([^/]+)\/unit-(\d+)\/([^/]+)$/i
  );
  if (csitMatch) {
    const [, courseId, unitNum, filename] = csitMatch;
    return {
      area: 'TU B.Sc. CSIT',
      subjectOrCourse: courseId.toUpperCase(),
      chapterOrUnit: `Unit ${unitNum} (${filename.replace(/\.json$/i, '')})`,
      websiteRoute: `/bachelors/csit`,
    };
  }

  if (clean.startsWith('web/app/admin/') || clean.startsWith('web/components/admin/')) {
    return { area: 'Admin Portal UI', websiteRoute: '/admin' };
  }
  if (clean.startsWith('web/app/api/')) {
    return { area: 'Edge API Endpoint' };
  }
  if (clean.startsWith('tools/python-studio/')) {
    return { area: 'Academic Content Studio' };
  }
  if (clean.startsWith('migrations/')) {
    return { area: 'D1 Database Migration' };
  }
  if (clean.startsWith('shared/data/')) {
    return { area: 'Shared Curriculum & Content Data' };
  }
  return { area: 'Repository File' };
}

/**
 * Infers source tool strictly from reliable commit/PR metadata without guessing AI tools.
 */
export function detectGitHubSourceTool(params: {
  branch?: string | null;
  commitMessage?: string | null;
  authorName?: string | null;
}): { sourceTool: ActivitySourceTool; label: string } {
  const branch = (params.branch || '').toLowerCase();
  const msg = (params.commitMessage || '').toLowerCase();

  if (branch.startsWith('content-studio/') || branch === 'python-studio-drafts' || msg.includes('[python-studio]') || msg.includes('source: python-studio')) {
    return { sourceTool: 'python-studio', label: 'Academic Content Studio' };
  }
  if (msg.includes('[admin-portal]') || msg.includes('source: admin-portal')) {
    return { sourceTool: 'admin-portal', label: 'Admin Portal' };
  }
  if (msg.includes('[antigravity]') || msg.includes('source: antigravity')) {
    return { sourceTool: 'antigravity', label: 'Antigravity' };
  }
  return {
    sourceTool: 'external-github',
    label: 'External GitHub change — source not identified',
  };
}

export async function recordAdminActivity(params: {
  sourceTool: ActivitySourceTool | string;
  actorUid?: string | null;
  actorLabel: string;
  actionType: string;
  description: string;
  repository?: string;
  branch?: string | null;
  commitSha?: string | null;
  prNumber?: number | null;
  prUrl?: string | null;
  changedPaths?: string[];
  recordId?: string | null;
  recordType?: string | null;
  gradeOrSemester?: string | null;
  subjectOrCourse?: string | null;
  chapterOrUnit?: string | null;
  previousSummary?: string | null;
  newSummary?: string | null;
  diffSummary?: string | null;
  publicationStatus?: string | null;
  buildStatus?: string | null;
  deploymentStatus?: string | null;
  deploymentUrl?: string | null;
  dbOverride?: D1DatabaseLike | null;
}): Promise<void> {
  const db = params.dbOverride !== undefined ? params.dbOverride : getAnalyticsDb();
  if (!db) return;

  try {
    const id = createSecureId('act');
    const createdAt = new Date().toISOString();
    await db
      .prepare(
        `INSERT INTO admin_activity_events (
          id, source_tool, actor_uid, actor_label, action_type, description,
          repository, branch, commit_sha, pr_number, pr_url, changed_paths_json,
          record_id, record_type, grade_or_semester, subject_or_course, chapter_or_unit,
          previous_summary, new_summary, diff_summary,
          publication_status, build_status, deployment_status, deployment_url, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .bind(
        id,
        params.sourceTool,
        params.actorUid || null,
        params.actorLabel.slice(0, 120),
        params.actionType.slice(0, 64),
        params.description.slice(0, 500),
        params.repository || 'krishnakumar-hq/nebnotes',
        params.branch || null,
        params.commitSha || null,
        params.prNumber ?? null,
        params.prUrl || null,
        JSON.stringify((params.changedPaths || []).slice(0, 50)),
        params.recordId || null,
        params.recordType || null,
        params.gradeOrSemester || null,
        params.subjectOrCourse || null,
        params.chapterOrUnit || null,
        params.previousSummary ? params.previousSummary.slice(0, 500) : null,
        params.newSummary ? params.newSummary.slice(0, 500) : null,
        params.diffSummary ? params.diffSummary.slice(0, 500) : null,
        params.publicationStatus || null,
        params.buildStatus || null,
        params.deploymentStatus || null,
        params.deploymentUrl || null,
        createdAt
      )
      .run();
    await notifyForAdminActivity(db, { actionType: params.actionType, description: params.description, recordId: params.recordId, publicationStatus: params.publicationStatus });
  } catch {
    // Activity and notification feeds must never break the primary mutation.
  }
}
