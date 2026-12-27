import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsDb } from '../../../../lib/analytics/d1Client';
import { requirePermission } from '../../../../lib/rbacServer';
import { hasPermission, type StaffRole } from '../../../../lib/rbac';
import { BoundedRateLimiter, getClientIp } from '../../../../lib/securityUtils';
const limiter = new BoundedRateLimiter(60_000, 60);
const HEADERS = { 'Cache-Control': 'no-store, no-cache, must-revalidate, private' };
type SearchItem = { id: string; type: string; title: string; description: string; section: 'schoolContent' | 'bachelors' | 'students' | 'contests' | 'audit'; updatedAt?: string };
export async function GET(req: NextRequest) {
  if (!limiter.check(getClientIp(req.headers))) return NextResponse.json({ error: 'Too many search requests.' }, { status: 429, headers: HEADERS });
  const auth = await requirePermission(req.headers, 'dashboard.view', {
    primaryOwnerOnly: true,
    auditAction: 'admin_global_search',
    auditTarget: '/api/admin/search',
  });
  if (!auth.authorized) return NextResponse.json({ error: auth.error || 'Forbidden', code: auth.code }, { status: auth.status, headers: HEADERS });
  const query = (req.nextUrl.searchParams.get('q') || '').trim().slice(0, 80);
  if (query.length < 2) return NextResponse.json({ results: [] }, { headers: HEADERS });
  const db = getAnalyticsDb();
  if (!db) return NextResponse.json({ error: 'Admin search storage is unavailable.' }, { status: 503, headers: HEADERS });
  const pattern = '%' + query + '%'; const results: SearchItem[] = [];
  const role = auth.role as StaffRole | null | undefined;
  const can = (permission: Parameters<typeof hasPermission>[1]) => Boolean(role && hasPermission(role, permission));
  const addRows = (rows: Record<string, unknown>[], type: string, section: SearchItem['section'], map: (row: Record<string, unknown>) => Omit<SearchItem, 'type' | 'section'>) => { for (const row of rows) { const item = map(row); if (item.title) results.push({ ...item, type, section }); } };
  if (can('content.read')) {
    try { const rows = await db.prepare('SELECT id,title,summary,content_type,status,updated_at FROM managed_site_content WHERE title LIKE ?1 OR summary LIKE ?1 ORDER BY updated_at DESC LIMIT 10').bind(pattern).all<Record<string, unknown>>(); addRows(rows.results || [], 'school_content', 'schoolContent', (r) => ({ id: String(r.id), title: String(r.title || 'Untitled school content'), description: [String(r.content_type || 'Content'), String(r.status || 'draft'), String(r.summary || '').slice(0, 140)].filter(Boolean).join(' · '), updatedAt: String(r.updated_at || '') })); } catch { /* Optional in older preview databases. */ }
  }
  if (can('content.read')) {
    try { const rows = await db.prepare('SELECT id,title,summary,content_type,status,updated_at FROM managed_bachelor_content WHERE title LIKE ?1 OR summary LIKE ?1 ORDER BY updated_at DESC LIMIT 8').bind(pattern).all<Record<string, unknown>>(); addRows(rows.results || [], 'bachelor_content', 'bachelors', (r) => ({ id: String(r.id), title: String(r.title || 'Untitled B.Sc. CSIT content'), description: [String(r.content_type || 'Resource'), String(r.status || 'draft'), String(r.summary || '').slice(0, 140)].filter(Boolean).join(' · '), updatedAt: String(r.updated_at || '') })); } catch { /* Optional before bachelor content migrations. */ }
    try { const rows = await db.prepare('SELECT id,title,category,status,start_date,updated_at FROM school_contests WHERE title LIKE ?1 OR description LIKE ?1 ORDER BY updated_at DESC LIMIT 8').bind(pattern).all<Record<string, unknown>>(); addRows(rows.results || [], 'contest', 'contests', (r) => ({ id: String(r.id), title: String(r.title || 'School contest'), description: [String(r.category || 'Competition'), String(r.status || 'draft'), String(r.start_date || '')].filter(Boolean).join(' · '), updatedAt: String(r.updated_at || '') })); } catch { /* Contest migration may not be applied. */ }
  }
  if (can('students.read')) { try { const rows = await db.prepare('SELECT id,subject,category,priority,status,student_label,updated_at FROM student_support_tickets WHERE subject LIKE ?1 OR student_label LIKE ?1 ORDER BY updated_at DESC LIMIT 8').bind(pattern).all<Record<string, unknown>>(); addRows(rows.results || [], 'student_support', 'students', (r) => ({ id: String(r.id), title: String(r.subject || 'Student support ticket'), description: [String(r.status || 'open'), String(r.priority || 'normal'), String(r.category || 'general'), String(r.student_label || 'Student')].join(' · '), updatedAt: String(r.updated_at || '') })); } catch { /* Optional in isolated databases. */ } }
  if (can('security.audit.read')) { try { const rows = await db.prepare('SELECT id,action_type,description,actor_label,created_at FROM admin_activity_events WHERE description LIKE ?1 OR action_type LIKE ?1 OR actor_label LIKE ?1 ORDER BY created_at DESC LIMIT 8').bind(pattern).all<Record<string, unknown>>(); addRows(rows.results || [], 'activity', 'audit', (r) => ({ id: String(r.id), title: String(r.action_type || 'Administrative activity'), description: [String(r.actor_label || 'Administrator'), String(r.description || '').slice(0, 160)].join(' · '), updatedAt: String(r.created_at || '') })); } catch { /* Optional before migration 0013. */ } }
  results.sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')));
  return NextResponse.json({ results: results.slice(0, 30) }, { headers: HEADERS });
}
