import { NextRequest, NextResponse } from 'next/server';
import { requirePermission } from '../../../../../lib/rbacServer';
import { BoundedRateLimiter, getClientIp } from '../../../../../lib/securityUtils';
import { deriveStudentKey } from '../../../../../lib/analytics/pseudonym';
import {
  escapeCsvCell,
  getAdminAnalyticsData,
  logAdminAuditAction,
} from '../../../../../lib/analytics/service';

export const runtime = 'edge';

const exportLimiter = new BoundedRateLimiter(60_000, 20);

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
};

export async function GET(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!exportLimiter.check(ip)) {
    return NextResponse.json(
      { error: 'Too many export requests.' },
      { status: 429, headers: NO_STORE_HEADERS }
    );
  }

  const auth = await requirePermission(req.headers, 'analytics.read', {
    auditAction: 'analytics_export_csv',
    auditTarget: '/api/analytics/admin/export',
  });
  if (!auth.authorized || !auth.uid) {
    return NextResponse.json(
      { error: auth.error || 'Forbidden' },
      { status: auth.status, headers: NO_STORE_HEADERS }
    );
  }

  const adminKey = await deriveStudentKey(auth.uid);
  const { searchParams } = new URL(req.url);
  const reportType = searchParams.get('type') || 'overall';
  const dateFrom = searchParams.get('dateFrom') || undefined;
  const dateTo = searchParams.get('dateTo') || undefined;

  const data = await getAdminAnalyticsData({
    educationLevel: searchParams.get('educationLevel') || undefined,
    gradeOrProgramme: searchParams.get('gradeOrProgramme') || undefined,
    subjectId: searchParams.get('subjectId') || undefined,
    dateFrom,
    dateTo,
  });

  if (!data.configured) {
    return NextResponse.json(
      { error: 'Analytics database binding (ANALYTICS_DB) is not available.' },
      { status: 503, headers: NO_STORE_HEADERS }
    );
  }

  await logAdminAuditAction(adminKey, 'export_csv', reportType, { dateFrom, dateTo });

  const lines: string[] = [];
  if (reportType === 'mcqs') {
    lines.push('question_id,subject_id,topic_id,unique_students,total_attempts,correct_attempts,incorrect_attempts,accuracy_percent,repeated_attempts,avg_time_ms,difficulty_flag');
    for (const m of data.mcqStats) {
      lines.push(
        [
          m.questionId,
          m.subjectId,
          m.topicId ?? '',
          m.uniqueStudents,
          m.totalAttempts,
          m.correctAttempts,
          m.incorrectAttempts,
          m.accuracyPercent,
          m.repeatedAttempts,
          m.avgTimeMs,
          m.difficultyFlag,
        ]
          .map(escapeCsvCell)
          .join(',')
      );
    }
  } else if (reportType === 'subjects') {
    lines.push('subject_id,education_level,grade_or_programme,semester,total_attempts,correct_attempts,accuracy_percent,avg_time_ms');
    for (const s of data.subjectStats) {
      lines.push(
        [
          s.subjectId,
          s.educationLevel,
          s.gradeOrProgramme,
          s.semester ?? '',
          s.totalAttempts,
          s.correctAttempts,
          s.accuracyPercent,
          s.avgTimeMs,
        ]
          .map(escapeCsvCell)
          .join(',')
      );
    }
  } else if (reportType === 'activity') {
    lines.push('stat_date,total_visits,total_sessions,active_seconds_total,mcq_attempts_total,mcq_correct_total,lessons_completed_total');
    for (const d of data.dailyTrends) {
      lines.push(
        [
          d.stat_date,
          d.total_visits,
          d.total_sessions,
          d.active_seconds_total,
          d.mcq_attempts_total,
          d.mcq_correct_total,
          d.lessons_completed_total,
        ]
          .map(escapeCsvCell)
          .join(',')
      );
    }
  } else {
    lines.push('metric,value');
    const ov = data.overview;
    if (ov) {
      const pairs: Array<[string, unknown]> = [
        ['total_registered_students', ov.totalRegisteredStudents],
        ['daily_active_students', ov.dailyActiveStudents],
        ['weekly_active_students', ov.weeklyActiveStudents],
        ['monthly_active_students', ov.monthlyActiveStudents],
        ['total_sessions', ov.totalSessions],
        ['anonymous_sessions', ov.anonymousSessions],
        ['returning_sessions', ov.returningSessions],
        ['total_visits', ov.totalVisits],
        ['total_active_hours', ov.totalActiveHours],
        ['avg_session_seconds', ov.avgSessionSeconds],
        ['total_mcq_attempts', ov.totalMcqAttempts],
        ['overall_accuracy_percent', ov.overallAccuracy],
      ];
      for (const [k, v] of pairs) {
        lines.push(`${escapeCsvCell(k)},${escapeCsvCell(v)}`);
      }
    }
  }

  const csvBody = lines.join('\n');
  return new NextResponse(csvBody, {
    status: 200,
    headers: {
      ...NO_STORE_HEADERS,
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="nebnotes-${reportType}-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
