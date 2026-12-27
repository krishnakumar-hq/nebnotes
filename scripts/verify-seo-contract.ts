import assert from 'node:assert/strict';
import sitemap from '../web/app/sitemap';
import robots from '../web/app/robots';
import { GRADES, SUBJECTS, CHAPTERS } from '../shared/data/curriculum';
import { NOTICES } from '../shared/data/notices';
import { EDUCATIONAL_GUIDES } from '../shared/data/guides';
import { BACHELOR_SEMESTERS, ALL_BACHELOR_COURSES } from '../shared/data/bachelors';
import { GRADE11_MATH_TEXTBOOK_EXERCISES } from '../shared/data/grade11MathTextbookStructure';
import { generateMetadata as gradeMetadata } from '../web/app/grades/[grade]/layout';
import { generateMetadata as subjectMetadata } from '../web/app/subjects/[subjectId]/layout';
import { generateMetadata as chapterMetadata } from '../web/app/subjects/[subjectId]/chapters/[chapterId]/layout';
import { generateMetadata as noticeMetadata } from '../web/app/notices/[slug]/layout';
import { generateMetadata as bachelorUnitMetadata } from '../web/app/bachelors/csit/[semester]/[course]/[unit]/layout';
import { metadata as glossaryMetadata } from '../web/app/glossary/layout';
import { HOME_METADATA, SITE_ALTERNATE_NAME, SITE_DOMAIN_NAME, SITE_NAME, SITE_ORIGIN, SITE_STRUCTURED_DATA, SITE_URL } from '../web/lib/siteIdentity';

async function main() {
const productionOrigin = 'https://nebnotes.pages.dev';
assert.equal(SITE_ORIGIN, productionOrigin, 'site identity must use the production origin');
assert.equal(SITE_URL, `${productionOrigin}/`, 'site identity must use the canonical homepage URL');
assert.equal(HOME_METADATA.alternates?.canonical, '/', 'homepage must keep its root canonical');
assert.equal(HOME_METADATA.openGraph?.siteName, SITE_NAME, 'homepage Open Graph must explicitly preserve og:site_name');
assert.equal(SITE_NAME, 'NEB Notes Nepal', 'preferred brand name must be stable');
assert.equal(SITE_ALTERNATE_NAME, 'NEB Notes', 'alternate brand name must be stable');

const organizationNode = SITE_STRUCTURED_DATA['@graph'][0];
const websiteNode = SITE_STRUCTURED_DATA['@graph'][1];
assert.equal(organizationNode['@type'], 'Organization');
assert.equal(organizationNode.name, SITE_NAME);
assert.equal(organizationNode.alternateName, SITE_ALTERNATE_NAME, 'Organization schema must use the same short brand alias as WebSite schema');
assert.equal(organizationNode.url, SITE_URL);
assert.equal(organizationNode.logo.url, `${SITE_URL}neb-notes-logo-optimized.webp`);
assert.equal(websiteNode['@type'], 'WebSite');
assert.equal(websiteNode.name, SITE_NAME, 'homepage WebSite schema must set the preferred site name');
assert.deepEqual(websiteNode.alternateName, [SITE_ALTERNATE_NAME, SITE_DOMAIN_NAME], 'homepage WebSite schema must expose the brand alias followed by the lowercase domain fallback');
assert.equal(websiteNode.url, SITE_URL, 'WebSite schema must use the canonical homepage URL');
assert.equal(websiteNode.publisher['@id'], organizationNode['@id'], 'WebSite publisher must reference the site organization');
assert.doesNotMatch(JSON.stringify(SITE_STRUCTURED_DATA), /cloudflare/i, 'hosting provider must not be emitted as the website brand');

const entries = sitemap();
const byPath = new Map(entries.map((entry) => [new URL(entry.url).pathname, entry]));
assert.equal(byPath.size, entries.length, 'sitemap URLs must be unique');
assert.equal(robots().sitemap, `${SITE_URL}sitemap.xml`, 'robots.txt must reference the canonical sitemap');

for (const entry of entries) {
  const url = new URL(entry.url);
  assert.equal(url.origin, productionOrigin, `canonical production origin expected: ${entry.url}`);
  assert.equal(url.search, '', `sitemap URL must not contain a query: ${entry.url}`);
  assert.ok(!/\.pages\.dev\//.test(url.pathname), 'deployment hostname must not be embedded in a path');
  assert.ok(!/^\/(admin|developer|api|auth|profile|dashboard)(\/|$)/.test(url.pathname), `private route in sitemap: ${url.pathname}`);
  const unitMatch = url.pathname.match(/^\/bachelors\/csit\/.*\/unit-(\d+)(?:\/|$)/);
  assert.ok(!unitMatch || unitMatch[1] === '1', `protected CSIT unit route in sitemap: ${url.pathname}`);
  assert.ok(!/^\/community(?:\/|$)/.test(url.pathname), 'user discussion pages must not be indexable from sitemap');
  if (entry.lastModified) {
    const time = new Date(entry.lastModified).getTime();
    assert.ok(Number.isFinite(time), `invalid lastmod: ${url.pathname}`);
    assert.ok(time <= Date.now() + 24 * 60 * 60 * 1000, `future lastmod: ${url.pathname}`);
  }
}

const expectedPaths = [
  '/', '/grades', '/subjects', '/notices', '/results', '/calendar', '/solutions',
  '/important-questions', '/model-papers', '/assignments', '/study-tools', '/ai-solver',
  '/about', '/contact', '/contribute-notes', '/guides', '/glossary', '/privacy', '/terms', '/cookies', '/bachelors', '/bachelors/csit',
  ...EDUCATIONAL_GUIDES.map((guide) => `/guides/${guide.slug}`),
  ...NOTICES.map((notice) => `/notices/${notice.slug}`),
  ...GRADES.map((grade) => `/grades/${grade.id}`),
  ...SUBJECTS.map((subject) => `/subjects/${subject.id}`),
  ...CHAPTERS.map((chapter) => `/subjects/${chapter.subjectId}/chapters/${chapter.id}`),
  ...GRADE11_MATH_TEXTBOOK_EXERCISES.filter((exercise) => exercise.dedicatedPage)
    .map((exercise) => `/subjects/g11-sci-math/chapters/g11-mat-text-c${String(exercise.chapterNumber).padStart(2, '0')}/exercises/${exercise.exerciseId}`),
  ...BACHELOR_SEMESTERS.map((semester) => `/bachelors/csit/${semester.slug}`),
  ...ALL_BACHELOR_COURSES.map((course) => `/bachelors/csit/semester-${course.semesterNumber}/${course.slug}`),
  ...ALL_BACHELOR_COURSES.flatMap((course) => course.units
    .filter((unit) => unit.unitNumber === 1)
    .map((unit) => `/bachelors/csit/semester-${course.semesterNumber}/${course.slug}/${unit.slug}`)),
];
assert.deepEqual([...byPath.keys()].sort(), [...expectedPaths].sort(), 'sitemap must track the current public route registry');

const rules = Array.isArray(robots().rules) ? robots().rules : [robots().rules];
for (const userAgent of ['*', 'Googlebot']) {
  const rule = rules.find((candidate) => candidate.userAgent === userAgent);
  assert.ok(rule, `missing robots rule for ${userAgent}`);
  const disallow = Array.isArray(rule.disallow) ? rule.disallow : [rule.disallow];
  for (const path of ['/admin', '/developer', '/api/', '/auth/', '/profile', '/dashboard']) {
    assert.ok(disallow.includes(path), `${userAgent} must disallow ${path}`);
  }
}

assert.ok(entries.filter((entry) => entry.lastModified).length < entries.length / 2, 'only routes with real content timestamps should expose lastmod');
assert.equal(byPath.get('/subjects/g12-sci-chem')?.lastModified, undefined, 'curriculum routes without an update date must omit lastmod');

const metadataSamples = [
  await gradeMetadata({ params: { grade: '12' } }),
  await subjectMetadata({ params: { subjectId: 'g12-sci-chem' } }),
  await chapterMetadata({ params: { subjectId: 'g12-sci-chem', chapterId: 'g12-chem-c01' } }),
  await noticeMetadata({ params: { slug: NOTICES[0].slug } }),
];
for (const metadata of metadataSamples) {
  assert.equal(typeof metadata.title, 'string', 'important public route needs a distinct title');
  assert.ok(typeof metadata.description === 'string' && metadata.description.length > 0, 'important public route needs a description');
  assert.ok(metadata.alternates?.canonical, 'important public route needs a canonical');
  assert.equal((metadata.openGraph as { siteName?: string } | undefined)?.siteName, SITE_NAME, 'public page Open Graph must consistently identify the site');
}
assert.match(String(metadataSamples[0].title), /Grade 12/);
assert.match(String(metadataSamples[1].title), /Chemistry/);
assert.match(String(metadataSamples[2].title), /Grade 12 Chemistry/);
assert.match(String(glossaryMetadata.title), /Glossary and Abbreviations/);
assert.ok(typeof glossaryMetadata.description === 'string' && glossaryMetadata.description.length > 0);
assert.ok(glossaryMetadata.alternates?.canonical, 'student glossary needs a canonical URL');

const sampleCourse = ALL_BACHELOR_COURSES[0];
const publicUnit = sampleCourse.units.find((unit) => unit.unitNumber === 1);
const protectedUnit = sampleCourse.units.find((unit) => unit.unitNumber === 2);
assert.ok(publicUnit && protectedUnit, 'CSIT course must contain both public Unit 1 and protected Unit 2');
const publicUnitMetadata = await bachelorUnitMetadata({
  params: {
    semester: `semester-${sampleCourse.semesterNumber}`,
    course: sampleCourse.slug,
    unit: publicUnit.slug,
  },
});
assert.ok(publicUnitMetadata.alternates?.canonical, 'public CSIT Unit 1 needs a canonical');
assert.ok(!(publicUnitMetadata.robots && typeof publicUnitMetadata.robots === 'object'
  && 'index' in publicUnitMetadata.robots && publicUnitMetadata.robots.index === false), 'public CSIT Unit 1 must remain indexable');
const protectedUnitMetadata = await bachelorUnitMetadata({
  params: {
    semester: `semester-${sampleCourse.semesterNumber}`,
    course: sampleCourse.slug,
    unit: protectedUnit.slug,
  },
});
assert.equal(protectedUnitMetadata.robots && typeof protectedUnitMetadata.robots === 'object' && 'index' in protectedUnitMetadata.robots
  ? protectedUnitMetadata.robots.index
  : undefined, false, 'CSIT Unit 2 must emit noindex');
assert.equal(protectedUnitMetadata.alternates, undefined, 'protected CSIT units must not publish canonicals');

console.log(`SEO contract passed: ${entries.length} unique public URLs; site-name signals, canonical origins, private-route exclusions, robots rules and lastmod checked.`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
