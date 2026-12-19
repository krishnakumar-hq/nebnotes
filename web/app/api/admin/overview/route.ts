import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsDb } from '../../../../lib/analytics/d1Client';
import { requirePermission } from '../../../../lib/rbacServer';
import { BoundedRateLimiter, getClientIp } from '../../../../lib/securityUtils';

export const runtime = 'edge';

const overviewLimiter = new BoundedRateLimiter(60_000, 40);

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
};

export async function GET(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!overviewLimiter.check(ip)) {
    return NextResponse.json({ error: 'Too many requests.' }, { status: 429, headers: NO_STORE_HEADERS });
  }

  const auth = await requirePermission(req.headers, 'dashboard.view', {
    primaryOwnerOnly: true,
    auditAction: 'admin_overview_read',
    auditTarget: '/api/admin/overview',
  });
  if (!auth.authorized) {
    return NextResponse.json(
      { error: auth.error || 'Forbidden', code: auth.code },
      { status: auth.status, headers: NO_STORE_HEADERS }
    );
  }

  const db = getAnalyticsDb();
  if (!db) {
    return NextResponse.json(
      {
        configured: false,
        stats: null,
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  try {
    const usersRow = await db
      .prepare(
        `SELECT
           COUNT(*) as total_students,
           SUM(CASE WHEN education_level = 'bachelors' THEN 1 ELSE 0 END) as bachelors_students,
           SUM(CASE WHEN education_level = 'school' THEN 1 ELSE 0 END) as school_students,
           SUM(CASE WHEN current_streak > 0 THEN 1 ELSE 0 END) as active_streak_students
         FROM analytics_users WHERE deleted_at IS NULL`
      )
      .first<Record<string, number>>();

    const gradeDist = await db
      .prepare(
        `SELECT COALESCE(grade_or_programme, 'Unspecified') as grade_or_programme, COUNT(*) as student_count
         FROM analytics_users WHERE deleted_at IS NULL
         GROUP BY COALESCE(grade_or_programme, 'Unspecified')
         ORDER BY student_count DESC LIMIT 12`
      )
      .all<{ grade_or_programme: string; student_count: number }>();

    const recentSessions = await db
      .prepare(
        `SELECT COUNT(*) as sessions_7d, COALESCE(SUM(active_seconds), 0) as active_seconds_7d
         FROM learning_sessions WHERE started_at >= datetime('now', '-7 days')`
      )
      .first<Record<string, number>>();

    let pendingReviews = 0;
    let publishedSubmissions = 0;
    let recentAuditCount = 0;
    let deniedEventsCount = 0;
    let publishedSchoolResources = 0;
    let draftSchoolResources = 0;
    let needsReviewSchoolResources = 0;
    let publishedNotices = 0;
    let publishedCsitResources = 0;
    let draftCsitResources = 0;
    let upcomingCalendarEvents = 0;
    let recentContentChanges: Array<{ id: string; title: string; contentType: string; status: string; updatedAt: string }> = [];
    let recentAdminActivity: Array<{ action: string; actorEmail: string | null; target: string | null; result: string; createdAt: string }> = [];

    try {
      const subRow = await db
        .prepare(
          `SELECT
             SUM(CASE WHEN status IN ('pending_review', 'revision_requested') THEN 1 ELSE 0 END) as pending_reviews,
             SUM(CASE WHEN status = 'published' THEN 1 ELSE 0 END) as published_count
           FROM content_submissions`
        )
        .first<{ pending_reviews: number; published_count: number }>();
      pendingReviews = subRow?.pending_reviews ?? 0;
      publishedSubmissions = subRow?.published_count ?? 0;
    } catch {
      // Migration 0004 pending
    }

    try {
      const schoolRow = await db
        .prepare(
          `SELECT
             SUM(CASE WHEN status = 'published' AND content_type != 'notice' THEN 1 ELSE 0 END) as published_school,
             SUM(CASE WHEN status = 'draft' THEN 1 ELSE 0 END) as draft_school,
             SUM(CASE WHEN status = 'needs_review' THEN 1 ELSE 0 END) as review_school,
             SUM(CASE WHEN status = 'published' AND content_type = 'notice' THEN 1 ELSE 0 END) as published_notices
           FROM managed_site_content`
        )
        .first<{ published_school: number; draft_school: number; review_school: number; published_notices: number }>();
      publishedSchoolResources = schoolRow?.published_school ?? 0;
      draftSchoolResources = schoolRow?.draft_school ?? 0;
      needsReviewSchoolResources = schoolRow?.review_school ?? 0;
      publishedNotices = schoolRow?.published_notices ?? 0;

      const recentSchool = await db
        .prepare(
          `SELECT id, title, content_type, status, updated_at
           FROM managed_site_content
           ORDER BY updated_at DESC LIMIT 5`
        )
        .all<{ id: string; title: string; content_type: string; status: string; updated_at: string }>();
      recentContentChanges = (recentSchool.results ?? []).map((row) => ({
        id: row.id,
        title: row.title,
        contentType: row.content_type,
        status: row.status,
        updatedAt: row.updated_at,
      }));
    } catch {
      // Migration 0005+ pending
    }

    try {
      const csitRow = await db
        .prepare(
          `SELECT
             SUM(CASE WHEN status IN ('published', 'verified') THEN 1 ELSE 0 END) as published_csit,
             SUM(CASE WHEN status = 'draft' THEN 1 ELSE 0 END) as draft_csit,
             SUM(CASE WHEN status = 'needs_review' THEN 1 ELSE 0 END) as review_csit,
             SUM(CASE WHEN status = 'archived' THEN 1 ELSE 0 END) as archived_csit
           FROM managed_bachelor_content`
        )
        .first<{ published_csit: number; draft_csit: number; review_csit: number; archived_csit: number }>();
      publishedCsitResources = csitRow?.published_csit ?? 0;
      draftCsitResources = csitRow?.draft_csit ?? 0;
      needsReviewSchoolResources += csitRow?.review_csit ?? 0;
    } catch {
      // Bachelor D1 table pending
    }

    try {
      const todayIso = new Date().toISOString().slice(0, 10);
      const calRow = await db
        .prepare(
          `SELECT COUNT(*) as upcoming_count
           FROM managed_calendar_events
           WHERE status = 'published' AND date_iso >= ?`
        )
        .bind(todayIso)
        .first<{ upcoming_count: number }>();
      upcomingCalendarEvents = calRow?.upcoming_count ?? 0;
    } catch {
      // Calendar table pending
    }

    let activeAdminsCount = 1;
    try {
      const adminRow = await db
        .prepare(`SELECT COUNT(*) as active_admins FROM staff_roles WHERE status = 'active'`)
        .first<{ active_admins: number }>();
      activeAdminsCount = Math.max(1, adminRow?.active_admins ?? 1);
    } catch {
      // Staff roles table pending
    }

    try {
      const audRow = await db
        .prepare(
          `SELECT
             COUNT(*) as total_24h,
             SUM(CASE WHEN result = 'denied' THEN 1 ELSE 0 END) as denied_24h
           FROM security_audit_logs WHERE created_at >= datetime('now', '-1 day')`
        )
        .first<{ total_24h: number; denied_24h: number }>();
      recentAuditCount = audRow?.total_24h ?? 0;
      deniedEventsCount = audRow?.denied_24h ?? 0;

      const recentAud = await db
        .prepare(
          `SELECT action, actor_uid, actor_role, target_resource, result, created_at
           FROM security_audit_logs
           ORDER BY created_at DESC LIMIT 6`
        )
        .all<{ action: string; actor_uid: string | null; actor_role: string | null; target_resource: string | null; result: string; created_at: string }>();
      recentAdminActivity = (recentAud.results ?? []).map((row) => ({
        action: row.action,
        actorEmail: row.actor_uid ? `${row.actor_role || 'STAFF'} (${row.actor_uid.slice(0, 8)})` : null,
        target: row.target_resource,
        result: row.result,
        createdAt: row.created_at,
      }));
    } catch {
      // Migration 0004 pending
    }

    return NextResponse.json(
      {
        configured: true,
        dataRefreshedAt: new Date().toISOString(),
        dataSource: 'Cloudflare D1 analytics & CMS',
        stats: {
          totalStudents: usersRow?.total_students ?? 0,
          bachelorsStudents: usersRow?.bachelors_students ?? 0,
          schoolStudents: usersRow?.school_students ?? 0,
          activeStreakStudents: usersRow?.active_streak_students ?? 0,
          sessions7d: recentSessions?.sessions_7d ?? 0,
          activeMinutes7d: Math.round((recentSessions?.active_seconds_7d ?? 0) / 60),
          pendingReviews: pendingReviews + needsReviewSchoolResources,
          publishedSubmissions,
          publishedSchoolResources,
          draftSchoolResources,
          needsReviewSchoolResources,
          publishedNotices,
          publishedCsitResources,
          draftCsitResources,
          upcomingCalendarEvents,
          activeAdminsCount,
          recentAuditCount,
          deniedEventsCount,
          gradeDistribution: gradeDist.results ?? [],
          recentContentChanges,
          recentAdminActivity,
        },
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  } catch {
    return NextResponse.json({ configured: true, stats: null }, { status: 200, headers: NO_STORE_HEADERS });
  }
}
