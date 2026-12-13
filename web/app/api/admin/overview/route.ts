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
    } catch {
      // Migration 0004 pending
    }

    return NextResponse.json(
      {
        configured: true,
        dataRefreshedAt: new Date().toISOString(),
        dataSource: 'Cloudflare D1 analytics',
        stats: {
          totalStudents: usersRow?.total_students ?? 0,
          bachelorsStudents: usersRow?.bachelors_students ?? 0,
          schoolStudents: usersRow?.school_students ?? 0,
          activeStreakStudents: usersRow?.active_streak_students ?? 0,
          sessions7d: recentSessions?.sessions_7d ?? 0,
          activeMinutes7d: Math.round((recentSessions?.active_seconds_7d ?? 0) / 60),
          pendingReviews,
          publishedSubmissions,
          recentAuditCount,
          deniedEventsCount,
          gradeDistribution: gradeDist.results ?? [],
        },
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  } catch {
    return NextResponse.json({ configured: true, stats: null }, { status: 200, headers: NO_STORE_HEADERS });
  }
}
