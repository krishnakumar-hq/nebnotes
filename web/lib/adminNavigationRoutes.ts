/**
 * Stable, human-readable Admin Portal paths.
 *
 * The existing Admin Portal keeps its canonical state in the `?tab=` query
 * parameter. These aliases provide durable, shareable paths while preserving
 * that implementation and its browser-history behaviour.
 */
export const ADMIN_SECTION_ROUTE_ALIASES = {
  overview: 'overview',
  'website-pages': 'pages',
  'page-manager': 'pages',
  pages: 'pages',
  'command-centre': 'overview',
  analytics: 'analytics',
  'learning-analytics': 'analytics',
  students: 'students',
  'student-management': 'students',
  'school-content': 'schoolContent',
  'school-contents': 'schoolContent',
  'model-papers': 'modelPapers',
  'question-papers': 'modelPapers',
  flashcards: 'flashcards',
  library: 'library',
  'content-library': 'library',
  'unified-content-library': 'library',
  calendar: 'calendar',
  'academic-calendar': 'calendar',
  coverage: 'coverage',
  'curriculum-coverage': 'coverage',
  health: 'health',
  'system-health': 'health',
  csit: 'bachelors',
  'bsc-csit': 'bachelors',
  'academic-studio': 'academicStudio',
  reviews: 'reviews',
  'editorial-review': 'reviews',
  reports: 'reports',
  imports: 'import',
  'content-imports': 'import',
  roles: 'roles',
  administrators: 'roles',
  audit: 'audit',
  'audit-logs': 'audit',
  notifications: 'notifications',
  'admin-notifications': 'notifications',
  settings: 'settings',
  media: 'media',
  'media-library': 'media',
  contests: 'contests',
  'school-contests': 'contests',
} as const;

export type AdminRouteSection = (typeof ADMIN_SECTION_ROUTE_ALIASES)[keyof typeof ADMIN_SECTION_ROUTE_ALIASES];

/**
 * Resolve a single /admin/<section> path segment.
 * Multi-segment paths deliberately remain unknown instead of guessing a tab.
 */
export function resolveAdminSectionRoute(slugs: readonly string[]): AdminRouteSection | null {
  if (slugs.length !== 1) return null;
  const slug = slugs[0]?.trim().toLowerCase();
  if (!slug) return null;
  return ADMIN_SECTION_ROUTE_ALIASES[slug as keyof typeof ADMIN_SECTION_ROUTE_ALIASES] ?? null;
}
