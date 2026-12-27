import { MetadataRoute } from 'next';
import { GRADES, SUBJECTS, CHAPTERS } from '../../shared/data/curriculum';
import { GRADE11_MATH_TEXTBOOK_EXERCISES } from '../../shared/data/grade11MathTextbookStructure';
import { NOTICES } from '../../shared/data/notices';
import { BACHELOR_SEMESTERS, ALL_BACHELOR_COURSES } from '../../shared/data/bachelors';
import { EDUCATIONAL_GUIDES } from '../../shared/data/guides';

export default function sitemap(): MetadataRoute.Sitemap {
  // Search-index URLs always describe production; preview builds must not leak their hostnames.
  const baseUrl = 'https://nebnotes.pages.dev';

  // Core Static Routes
  const staticPaths = [
    '',
    '/grades',
    '/subjects',
    '/notices',
    '/results',
    '/calendar',
    '/solutions',
    '/important-questions',
    '/model-papers',
    '/assignments',
    '/study-tools',
    '/ai-solver',
    '/about',
    '/contact',
    '/contribute-notes',
    '/guides',
    '/glossary',
    '/privacy',
    '/terms',
    '/cookies',
    '/bachelors',
    '/bachelors/csit',
  ];

  const staticRoutes: MetadataRoute.Sitemap = staticPaths.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: 'weekly',
    priority: route === '' ? 1.0 : 0.8,
  }));

  const guideRoutes: MetadataRoute.Sitemap = EDUCATIONAL_GUIDES.map((guide) => ({
    url: `${baseUrl}/guides/${guide.slug}`,
    lastModified: new Date(guide.updatedAt),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  // Dynamic Notice Routes
  const noticeRoutes: MetadataRoute.Sitemap = NOTICES.map((n) => ({
    url: `${baseUrl}/notices/${n.slug}`,
    ...(n.updatedAtAD && Number.isFinite(Date.parse(n.updatedAtAD))
      ? { lastModified: new Date(n.updatedAtAD) }
      : {}),
    changeFrequency: 'weekly',
    priority: n.pinned ? 0.9 : 0.75,
  }));

  // Dynamic Grade Routes
  const gradeRoutes: MetadataRoute.Sitemap = GRADES.map((g) => ({
    url: `${baseUrl}/grades/${g.id}`,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  // Dynamic Subject Routes
  const subjectRoutes: MetadataRoute.Sitemap = SUBJECTS.map((s) => ({
    url: `${baseUrl}/subjects/${s.id}`,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  // Dynamic Chapter / Lesson Routes
  const chapterRoutes: MetadataRoute.Sitemap = CHAPTERS.map((c) => ({
    url: `${baseUrl}/subjects/${c.subjectId}/chapters/${c.id}`,
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  const exerciseRoutes: MetadataRoute.Sitemap = GRADE11_MATH_TEXTBOOK_EXERCISES
    .filter((exercise) => exercise.dedicatedPage)
    .map((exercise) => ({
      url: `${baseUrl}/subjects/g11-sci-math/chapters/g11-mat-text-c${String(exercise.chapterNumber).padStart(2, '0')}/exercises/${exercise.exerciseId}`,
      changeFrequency: 'monthly',
      priority: 0.7,
    }));

  const bachelorSemesterRoutes: MetadataRoute.Sitemap = BACHELOR_SEMESTERS.map((sem) => ({
    url: `${baseUrl}/bachelors/csit/${sem.slug}`,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  const bachelorCourseRoutes: MetadataRoute.Sitemap = ALL_BACHELOR_COURSES.map((course) => ({
    url: `${baseUrl}/bachelors/csit/semester-${course.semesterNumber}/${course.slug}`,
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  // Unit 1 is public. Units 2 onward require verified student authentication and stay out of search.
  const publicBachelorUnitRoutes: MetadataRoute.Sitemap = ALL_BACHELOR_COURSES.flatMap((course) =>
    course.units
      .filter((unit) => unit.unitNumber === 1)
      .map((unit) => ({
        url: `${baseUrl}/bachelors/csit/semester-${course.semesterNumber}/${course.slug}/${unit.slug}`,
        changeFrequency: 'monthly' as const,
        priority: 0.7,
      }))
  );

  return [
    ...staticRoutes,
    ...guideRoutes,
    ...noticeRoutes,
    ...gradeRoutes,
    ...subjectRoutes,
    ...chapterRoutes,
    ...exerciseRoutes,
    ...bachelorSemesterRoutes,
    ...bachelorCourseRoutes,
    ...publicBachelorUnitRoutes,
  ];
}
