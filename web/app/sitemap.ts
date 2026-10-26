import { MetadataRoute } from 'next';
import { dataStore } from '../lib/dataStore';

export const runtime = 'edge';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://nebnotesnepal.org';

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

  const exerciseRoutes: MetadataRoute.Sitemap = ['1-1', '1-2', '1-3'].map((exercise) => ({
    url: `${baseUrl}/subjects/g11-sci-math/chapters/g11-mat-c01/exercises/${exercise}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const chapter3ExerciseRoutes: MetadataRoute.Sitemap = ['2-1', '2-2'].map((exercise) => ({
    url: `${baseUrl}/subjects/g11-sci-math/chapters/g11-mat-c03/exercises/${exercise}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticRoutes, ...gradeRoutes, ...subjectRoutes, ...chapterRoutes, ...exerciseRoutes, ...chapter3ExerciseRoutes];
}
