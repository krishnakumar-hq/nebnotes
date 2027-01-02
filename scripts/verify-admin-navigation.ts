import assert from 'node:assert/strict';
import {
  ADMIN_SECTION_ROUTE_ALIASES,
  resolveAdminSectionRoute,
} from '../web/lib/adminNavigationRoutes';

const expectedSections = [
  'overview',
  'pages',
  'analytics',
  'students',
  'schoolContent',
  'modelPapers',
  'flashcards',
  'library',
  'calendar',
  'coverage',
  'health',
  'bachelors',
  'academicStudio',
  'reviews',
  'reports',
  'import',
  'roles',
  'audit',
  'notifications',
  'settings',
  'media',
  'contests',
] as const;

const routedSections = new Set(Object.values(ADMIN_SECTION_ROUTE_ALIASES));
assert.deepEqual(
  [...routedSections].sort(),
  [...expectedSections].sort(),
  'every existing Admin Portal section must have a stable direct route',
);

for (const [slug, section] of Object.entries(ADMIN_SECTION_ROUTE_ALIASES)) {
  assert.equal(
    resolveAdminSectionRoute([slug]),
    section,
    `/admin/${slug} must resolve to the ${section} section`,
  );
}

assert.equal(resolveAdminSectionRoute(['LEARNING-ANALYTICS']), 'analytics');
assert.equal(resolveAdminSectionRoute([]), null);
assert.equal(resolveAdminSectionRoute(['unknown-section']), null);
assert.equal(resolveAdminSectionRoute(['students', 'edit']), null);

console.log(
  `Admin navigation route contract passed: ${routedSections.size} sections and ${Object.keys(ADMIN_SECTION_ROUTE_ALIASES).length} stable aliases.`,
);
