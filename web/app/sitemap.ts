import { MetadataRoute } from 'next';
import { dataStore } from '../lib/dataStore';
import { GRADE11_MATH_TEXTBOOK_EXERCISES } from '../../shared/data/grade11MathTextbookStructure';

export const runtime = 'edge';

export default function sitemap(): MetadataRoute.Sitemap {
  // Search-index URLs always describe production; preview builds must not leak their hostnames.
  const baseUrl = 'https://nebnotes.pages.dev';

  // Core Static Routes
  const staticPaths = [
    '',
    '/grades',
    '/subjects',
    '/solutions',
    '/important-questions',
    '/model-papers',
    '/assignments',
    '/study-tools',
    '/ai-solver',
    '/about',
    '/dashboard',
  ];

  const staticRoutes: MetadataRoute.Sitemap = staticPaths.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1.0 : 0.8,
  }));

  // Dynamic Grade Routes
  const grades = dataStore.getGrades();
  const gradeRoutes: MetadataRoute.Sitemap = grades.map((g) => ({
    url: `${baseUrl}/grades/${g.id}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  // Dynamic Subject Routes
  const subjects = dataStore.getSubjects();
  const subjectRoutes: MetadataRoute.Sitemap = subjects.map((s) => ({
    url: `${baseUrl}/subjects/${s.id}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  // Dynamic Chapter / Lesson Routes
  const chapters = dataStore.getChapters();
  const chapterRoutes: MetadataRoute.Sitemap = chapters.map((c) => ({
    url: `${baseUrl}/subjects/${c.subjectId}/chapters/${c.id}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  const exerciseRoutes: MetadataRoute.Sitemap = GRADE11_MATH_TEXTBOOK_EXERCISES
    .filter((exercise) => exercise.dedicatedPage)
    .map((exercise) => ({
    url: `${baseUrl}/subjects/g11-sci-math/chapters/g11-mat-text-c${String(exercise.chapterNumber).padStart(2, '0')}/exercises/${exercise.exerciseId}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.7,
    }));

  return [...staticRoutes, ...gradeRoutes, ...subjectRoutes, ...chapterRoutes, ...exerciseRoutes];
}
