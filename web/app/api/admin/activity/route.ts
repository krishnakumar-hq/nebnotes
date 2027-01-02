import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsDb } from '../../../../lib/analytics/d1Client';
import { requirePermission, requireAdminMutation } from '../../../../lib/rbacServer';
import {
  describeRepoFilePath,
  detectGitHubSourceTool,
  recordAdminActivity,
  type AdminActivityEventRecord,
} from '../../../../lib/adminActivity';
import { readEnvVar } from '../../../../lib/edgeEnv';
import { BoundedRateLimiter, getClientIp } from '../../../../lib/securityUtils';


const limiter = new BoundedRateLimiter(60_000, 30);
const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
};

const REPO_OWNER = 'krishnakumar-hq';
const REPO_NAME = 'nebnotes';

function parsePaths(raw: string | null | undefined): string[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

async function verifyGitHubSignature(secret: string, bodyText: string, sigHeader: string | null): Promise<boolean> {
  if (!secret || !sigHeader || !sigHeader.startsWith('sha256=')) return false;
  try {
    const key = await crypto.subtle.importKey(
      'raw',
      new TextEncoder().encode(secret),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['sign']
    );
    const mac = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(bodyText));
    const expected = Array.from(new Uint8Array(mac))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
    const provided = sigHeader.slice('sha256='.length).toLowerCase();
    if (expected.length !== provided.length) return false;
    let diff = 0;
    for (let i = 0; i < expected.length; i++) {
      diff |= expected.charCodeAt(i) ^ provided.charCodeAt(i);
    }
    return diff === 0;
  } catch {
    return false;
  }
}

async function fetchGitHubActivity(): Promise<{
  available: boolean;
  reason?: string;
  events: AdminActivityEventRecord[];
}> {
  const token = readEnvVar('GITHUB_TOKEN') || readEnvVar('GH_TOKEN');
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'NEB-Notes-Nepal-Admin-Portal',
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const [commitsRes, prsRes] = await Promise.all([
      fetch(`https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/commits?per_page=12`, { headers }),
      fetch(`https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/pulls?state=all&sort=updated&direction=desc&per_page=12`, { headers }),
    ]);

    if (!commitsRes.ok && !prsRes.ok) {
      const commitRemaining = commitsRes.headers.get('x-ratelimit-remaining');
      const pullRemaining = prsRes.headers.get('x-ratelimit-remaining');
      const exhausted = commitRemaining === '0' || pullRemaining === '0';
      const statusSummary = `commits HTTP ${commitsRes.status}; pull requests HTTP ${prsRes.status}`;
      const resetRaw = commitsRes.headers.get('x-ratelimit-reset') || prsRes.headers.get('x-ratelimit-reset');
      const resetAt = resetRaw && /^\d+$/.test(resetRaw)
        ? new Date(Number(resetRaw) * 1000).toISOString()
        : null;
      const reason = !token
        ? exhausted
          ? `GitHub's unauthenticated API rate limit is exhausted (${statusSummary}). Configure a read-only GITHUB_TOKEN secret on the application Worker/Pages deployment. Rate limit reset: ${resetAt || 'not supplied'}.`
          : `GitHub activity is unreachable without a configured GITHUB_TOKEN (${statusSummary}). If this repository is private, configure a fine-grained token with read-only Contents and Pull requests access for krishnakumar-hq/nebnotes.`
        : commitsRes.status === 401 || prsRes.status === 401
          ? `GitHub rejected the configured token (HTTP 401; ${statusSummary}). Replace the expired or revoked GITHUB_TOKEN/GH_TOKEN secret.`
          : `GitHub denied activity access (${statusSummary}). Check token repository access and read-only Contents/Pull requests permissions. Rate limit remaining: ${commitRemaining ?? 'unknown'}; reset: ${resetAt || 'not supplied'}.`;
      return { available: false, reason, events: [] };
    }

    const events: AdminActivityEventRecord[] = [];

    if (prsRes.ok) {
      const prs = (await prsRes.json()) as Array<{
        number: number;
        title: string;
        state: string;
        draft?: boolean;
        merged_at?: string | null;
        updated_at: string;
        html_url: string;
        user?: { login?: string };
        head?: { ref?: string; sha?: string };
      }>;
      for (const pr of prs) {
        const branch = pr.head?.ref || null;
        const detected = detectGitHubSourceTool({
          branch,
          commitMessage: pr.title,
          authorName: pr.user?.login || null,
        });
        const pubStatus = pr.merged_at ? 'Merged' : pr.draft ? 'Draft PR' : pr.state === 'open' ? 'Open PR' : 'Closed';
        events.push({
          id: `gh_pr_${pr.number}`,
          sourceTool: detected.sourceTool,
          actorUid: null,
          actorLabel: pr.user?.login || 'GitHub User',
          actionType: pr.merged_at ? 'pr_merged' : 'pr_opened',
          description: `PR #${pr.number}: ${pr.title}`,
          repository: `${REPO_OWNER}/${REPO_NAME}`,
          branch,
          commitSha: pr.head?.sha || null,
          prNumber: pr.number,
          prUrl: pr.html_url,
          changedPaths: [],
          recordId: null,
          recordType: 'pull_request',
          gradeOrSemester: null,
          subjectOrCourse: null,
          chapterOrUnit: null,
          previousSummary: null,
          newSummary: detected.label,
          diffSummary: null,
          publicationStatus: pubStatus,
          buildStatus: null,
          deploymentStatus: null,
          deploymentUrl: null,
          createdAt: pr.updated_at,
        });
      }
    }

    if (commitsRes.ok) {
      const commits = (await commitsRes.json()) as Array<{
        sha: string;
        html_url: string;
        commit: { message: string; author?: { name?: string; date?: string } };
        author?: { login?: string };
      }>;
      // Fetch file list for the top 4 recent commits so we display exact changed file paths without excessive API calls
      const detailedCommits = await Promise.all(
        commits.slice(0, 4).map(async (c) => {
          try {
            const detailRes = await fetch(`https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/commits/${c.sha}`, { headers });
            if (detailRes.ok) {
              const detail = (await detailRes.json()) as { files?: Array<{ filename: string }> };
              return { sha: c.sha, files: (detail.files || []).map((f) => f.filename) };
            }
          } catch {
            // ignore per-commit detail error
          }
          return { sha: c.sha, files: [] as string[] };
        })
      );
      const filesBySha = new Map(detailedCommits.map((d) => [d.sha, d.files]));

      for (const c of commits) {
        const messageLine = c.commit.message.split('\n')[0] || 'Commit';
        const detected = detectGitHubSourceTool({
          commitMessage: c.commit.message,
          authorName: c.author?.login || c.commit.author?.name || null,
        });
        const files = filesBySha.get(c.sha) || [];
        const firstMeta = files.length > 0 ? describeRepoFilePath(files[0]) : null;
        events.push({
          id: `gh_commit_${c.sha.slice(0, 12)}`,
          sourceTool: detected.sourceTool,
          actorUid: null,
          actorLabel: c.author?.login || c.commit.author?.name || 'GitHub Commit',
          actionType: 'commit',
          description: messageLine,
          repository: `${REPO_OWNER}/${REPO_NAME}`,
          branch: 'master',
          commitSha: c.sha,
          prNumber: null,
          prUrl: c.html_url,
          changedPaths: files,
          recordId: null,
          recordType: 'commit',
          gradeOrSemester: firstMeta?.gradeOrSemester || null,
          subjectOrCourse: firstMeta?.subjectOrCourse || null,
          chapterOrUnit: firstMeta?.chapterOrUnit || null,
          previousSummary: null,
          newSummary: detected.label,
          diffSummary: files.length > 0 ? `${files.length} file(s) changed` : null,
          publicationStatus: 'Committed',
          buildStatus: null,
          deploymentStatus: null,
          deploymentUrl: null,
          createdAt: c.commit.author?.date || new Date().toISOString(),
        });
      }
    }

    const reason = commitsRes.ok && prsRes.ok
      ? undefined
      : `Partial GitHub activity access: commits API ${commitsRes.ok ? 'available' : `returned HTTP ${commitsRes.status}`}; pull requests API ${prsRes.ok ? 'available' : `returned HTTP ${prsRes.status}`}. Check the configured token's read-only access to krishnakumar-hq/nebnotes.`;
    return { available: commitsRes.ok || prsRes.ok, reason, events };
  } catch {
    return {
      available: false,
      reason: 'GitHub API could not be reached from this edge worker.',
      events: [],
    };
  }
}

export async function GET(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!limiter.check(ip)) {
    return NextResponse.json({ error: 'Too many requests.' }, { status: 429, headers: NO_STORE_HEADERS });
  }

  const auth = await requirePermission(req.headers, 'security.audit.read', {
    primaryOwnerOnly: true,
    auditAction: 'admin_activity_read',
    auditTarget: '/api/admin/activity',
  });
  if (!auth.authorized) {
    return NextResponse.json({ error: auth.error || 'Forbidden', code: auth.code }, { status: auth.status, headers: NO_STORE_HEADERS });
  }

  const sourceFilter = req.nextUrl.searchParams.get('sourceTool') || 'all';
  const branchFilter = (req.nextUrl.searchParams.get('branch') || '').trim().toLowerCase();
  const search = (req.nextUrl.searchParams.get('search') || '').trim().toLowerCase();
  const includeGithub = req.nextUrl.searchParams.get('includeGithub') !== 'false';

  const db = getAnalyticsDb();
  const events: AdminActivityEventRecord[] = [];

  if (db) {
    try {
      const actRows = await db
        .prepare(`SELECT * FROM admin_activity_events ORDER BY created_at DESC LIMIT 100`)
        .all<Record<string, unknown>>();
      for (const r of actRows.results ?? []) {
        events.push({
          id: String(r.id),
          sourceTool: String(r.source_tool),
          actorUid: r.actor_uid ? String(r.actor_uid) : null,
          actorLabel: String(r.actor_label),
          actionType: String(r.action_type),
          description: String(r.description),
          repository: String(r.repository || `${REPO_OWNER}/${REPO_NAME}`),
          branch: r.branch ? String(r.branch) : null,
          commitSha: r.commit_sha ? String(r.commit_sha) : null,
          prNumber: r.pr_number !== null && r.pr_number !== undefined ? Number(r.pr_number) : null,
          prUrl: r.pr_url ? String(r.pr_url) : null,
          changedPaths: parsePaths(r.changed_paths_json as string | undefined),
          recordId: r.record_id ? String(r.record_id) : null,
          recordType: r.record_type ? String(r.record_type) : null,
          gradeOrSemester: r.grade_or_semester ? String(r.grade_or_semester) : null,
          subjectOrCourse: r.subject_or_course ? String(r.subject_or_course) : null,
          chapterOrUnit: r.chapter_or_unit ? String(r.chapter_or_unit) : null,
          previousSummary: r.previous_summary ? String(r.previous_summary) : null,
          newSummary: r.new_summary ? String(r.new_summary) : null,
          diffSummary: r.diff_summary ? String(r.diff_summary) : null,
          publicationStatus: r.publication_status ? String(r.publication_status) : null,
          buildStatus: r.build_status ? String(r.build_status) : null,
          deploymentStatus: r.deployment_status ? String(r.deployment_status) : null,
          deploymentUrl: r.deployment_url ? String(r.deployment_url) : null,
          createdAt: String(r.created_at),
        });
      }
    } catch {
      // Migration 0013 pending
    }

    try {
      const schoolHist = await db
        .prepare(
          `SELECT h.content_id, h.version, h.action, h.actor_email, h.actor_uid, h.created_at,
                  c.title, c.content_type, c.destination_type, c.destination_id, c.status
           FROM managed_site_content_history h
           LEFT JOIN managed_site_content c ON c.id = h.content_id
           ORDER BY h.created_at DESC LIMIT 30`
        )
        .all<Record<string, unknown>>();
      for (const r of schoolHist.results ?? []) {
        events.push({
          id: `d1_school_${r.content_id}_v${r.version}`,
          sourceTool: 'admin-portal',
          actorUid: r.actor_uid ? String(r.actor_uid) : null,
          actorLabel: String(r.actor_email || r.actor_uid || 'Administrator'),
          actionType: String(r.action),
          description: `${String(r.action).replace(/_/g, ' ')}: ${String(r.title || r.content_id)} (v${r.version})`,
          repository: `${REPO_OWNER}/${REPO_NAME}`,
          branch: 'D1:ANALYTICS_DB',
          commitSha: null,
          prNumber: null,
          prUrl: null,
          changedPaths: [`d1://managed_site_content/${String(r.content_id)}`],
          recordId: String(r.content_id),
          recordType: r.content_type ? String(r.content_type) : 'school_content',
          gradeOrSemester: null,
          subjectOrCourse: r.destination_id ? String(r.destination_id) : null,
          chapterOrUnit: null,
          previousSummary: null,
          newSummary: null,
          diffSummary: `Version ${r.version}`,
          publicationStatus: r.status ? String(r.status) : null,
          buildStatus: null,
          deploymentStatus: null,
          deploymentUrl: null,
          createdAt: String(r.created_at),
        });
      }
    } catch {
      // ignore if table absent
    }

    try {
      const csitHist = await db
        .prepare(
          `SELECT h.resource_id, h.version, h.action, h.actor_email, h.actor_uid, h.created_at,
                  c.title, c.course_code, c.semester_number, c.unit_number, c.status
           FROM managed_bachelor_content_history h
           LEFT JOIN managed_bachelor_content c ON c.id = h.resource_id
           ORDER BY h.created_at DESC LIMIT 30`
        )
        .all<Record<string, unknown>>();
      for (const r of csitHist.results ?? []) {
        events.push({
          id: `d1_csit_${r.resource_id}_v${r.version}`,
          sourceTool: 'admin-portal',
          actorUid: r.actor_uid ? String(r.actor_uid) : null,
          actorLabel: String(r.actor_email || r.actor_uid || 'Administrator'),
          actionType: String(r.action),
          description: `CSIT ${String(r.action).replace(/_/g, ' ')}: ${String(r.title || r.resource_id)} (v${r.version})`,
          repository: `${REPO_OWNER}/${REPO_NAME}`,
          branch: 'D1:ANALYTICS_DB',
          commitSha: null,
          prNumber: null,
          prUrl: null,
          changedPaths: [`d1://managed_bachelor_content/${String(r.resource_id)}`],
          recordId: String(r.resource_id),
          recordType: 'bachelor_csit',
          gradeOrSemester: r.semester_number ? `Semester ${r.semester_number}` : null,
          subjectOrCourse: r.course_code ? String(r.course_code) : null,
          chapterOrUnit: r.unit_number ? `Unit ${r.unit_number}` : null,
          previousSummary: null,
          newSummary: null,
          diffSummary: `Version ${r.version}`,
          publicationStatus: r.status ? String(r.status) : null,
          buildStatus: null,
          deploymentStatus: null,
          deploymentUrl: null,
          createdAt: String(r.created_at),
        });
      }
    } catch {
      // ignore if table absent
    }
  }

  let githubSync = { available: false, reason: 'GitHub sync skipped.' as string | undefined };
  if (includeGithub) {
    const gh = await fetchGitHubActivity();
    githubSync = { available: gh.available, reason: gh.reason };
    events.push(...gh.events);
  }

  events.sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  let filtered = events;
  if (sourceFilter !== 'all') {
    filtered = filtered.filter((e) => e.sourceTool === sourceFilter);
  }
  if (branchFilter) {
    filtered = filtered.filter((e) => (e.branch || '').toLowerCase().includes(branchFilter));
  }
  if (search) {
    filtered = filtered.filter(
      (e) =>
        e.description.toLowerCase().includes(search) ||
        e.actorLabel.toLowerCase().includes(search) ||
        (e.commitSha || '').toLowerCase().includes(search) ||
        e.changedPaths.some((p) => p.toLowerCase().includes(search))
    );
  }

  return NextResponse.json(
    {
      configured: Boolean(db),
      githubSync,
      events: filtered.slice(0, 120),
    },
    { status: 200, headers: NO_STORE_HEADERS }
  );
}

export async function POST(req: NextRequest) {
  // Preserve the original request bytes for server-side operation binding;
  // the handler may parse req.json()/req.text() before the authorization step.
  const reauthRequest = req.clone();
  const ip = getClientIp(req.headers);
  if (!limiter.check(ip)) {
    return NextResponse.json({ error: 'Too many requests.' }, { status: 429, headers: NO_STORE_HEADERS });
  }

  const rawBody = await req.text();
  const ghSignature = req.headers.get('x-hub-signature-256');
  const webhookSecret = readEnvVar('GITHUB_WEBHOOK_SECRET');

  if (ghSignature) {
    if (!webhookSecret || !(await verifyGitHubSignature(webhookSecret, rawBody, ghSignature))) {
      return NextResponse.json({ error: 'Invalid webhook signature.' }, { status: 401, headers: NO_STORE_HEADERS });
    }
    let payload: Record<string, unknown>;
    try {
      payload = JSON.parse(rawBody) as Record<string, unknown>;
    } catch {
      return NextResponse.json({ error: 'Invalid webhook JSON.' }, { status: 400, headers: NO_STORE_HEADERS });
    }
    const eventType = req.headers.get('x-github-event') || 'push';
    const ref = typeof payload.ref === 'string' ? payload.ref.replace('refs/heads/', '') : null;
    const sender = (payload.sender as { login?: string } | undefined)?.login || 'GitHub Webhook';

    if (eventType === 'push') {
      const commits = Array.isArray(payload.commits) ? payload.commits : [];
      for (const c of commits.slice(0, 10) as Array<{ id?: string; message?: string; added?: string[]; modified?: string[]; removed?: string[]; url?: string }>) {
        const changed = [...(c.added || []), ...(c.modified || []), ...(c.removed || [])];
        const detected = detectGitHubSourceTool({ branch: ref, commitMessage: c.message || '', authorName: sender });
        const meta = changed[0] ? describeRepoFilePath(changed[0]) : null;
        await recordAdminActivity({
          sourceTool: detected.sourceTool,
          actorLabel: sender,
          actionType: 'commit',
          description: (c.message || 'GitHub push').split('\n')[0],
          branch: ref,
          commitSha: c.id || null,
          prUrl: c.url || null,
          changedPaths: changed,
          gradeOrSemester: meta?.gradeOrSemester || null,
          subjectOrCourse: meta?.subjectOrCourse || null,
          chapterOrUnit: meta?.chapterOrUnit || null,
          newSummary: detected.label,
          publicationStatus: 'Pushed',
        });
      }
    } else if (eventType === 'pull_request') {
      const pr = payload.pull_request as { number?: number; title?: string; html_url?: string; merged?: boolean; draft?: boolean; head?: { ref?: string; sha?: string } } | undefined;
      const prBranch = pr?.head?.ref || ref;
      const detected = detectGitHubSourceTool({ branch: prBranch, commitMessage: pr?.title || '', authorName: sender });
      await recordAdminActivity({
        sourceTool: detected.sourceTool,
        actorLabel: sender,
        actionType: pr?.merged ? 'pr_merged' : `pr_${String(payload.action || 'updated')}`,
        description: `PR #${pr?.number ?? '?'}: ${pr?.title || 'Pull Request'}`,
        branch: prBranch,
        commitSha: pr?.head?.sha || null,
        prNumber: pr?.number ?? null,
        prUrl: pr?.html_url || null,
        newSummary: detected.label,
        publicationStatus: pr?.merged ? 'Merged' : pr?.draft ? 'Draft PR' : 'Open PR',
      });
    }
    return NextResponse.json({ ok: true }, { status: 200, headers: NO_STORE_HEADERS });
  }

  const auth = await requireAdminMutation(reauthRequest, 'security.audit.read', {
    primaryOwnerOnly: true,
    auditAction: 'admin_activity_log',
    auditTarget: '/api/admin/activity',
  });
  if (!auth.authorized || !auth.uid) {
    return NextResponse.json({ error: auth.error || 'Forbidden', code: auth.code }, { status: auth.status, headers: NO_STORE_HEADERS });
  }

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(rawBody) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON.' }, { status: 400, headers: NO_STORE_HEADERS });
  }

  await recordAdminActivity({
    sourceTool: 'admin-portal',
    actorUid: auth.uid,
    actorLabel: auth.email || auth.uid,
    actionType: typeof body.actionType === 'string' ? body.actionType : 'manual_note',
    description: typeof body.description === 'string' ? body.description : 'Admin activity logged',
    changedPaths: Array.isArray(body.changedPaths) ? body.changedPaths.filter((p): p is string => typeof p === 'string') : [],
  });

  return NextResponse.json({ ok: true }, { status: 200, headers: NO_STORE_HEADERS });
}
