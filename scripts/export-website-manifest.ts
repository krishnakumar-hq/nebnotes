import fs from 'node:fs';
import path from 'node:path';
import { GRADES, STREAMS, SUBJECTS, CHAPTERS } from '../shared/data/curriculum';
import { BACHELOR_PROGRAMMES, BACHELOR_SEMESTERS, ALL_BACHELOR_COURSES } from '../shared/data/bachelors';
import { MANAGED_CONTENT_TYPES } from '../shared/data/managedSiteContent';

const ROOT = path.resolve(__dirname, '..');
const VERSION_PATH = path.join(ROOT, 'tools', 'python-studio', 'VERSION');
const MANIFEST_PATH = path.join(ROOT, 'shared', 'data', 'studioManifest.json');

function readStudioVersion(): string {
  try {
    return fs.readFileSync(VERSION_PATH, 'utf8').trim() || '2.1.0';
  } catch {
    return '2.1.0';
  }
}

export function buildWebsiteManifest() {
  return {
    schemaVersion: '2026-12-19',
    manifestVersion: 2,
    studioVersion: readStudioVersion(),
    generatedAt: new Date().toISOString(),
    websiteOrigin: 'https://nebnotes.pages.dev',
    timezone: 'Asia/Kathmandu',
    themeTokens: {
      appearance: 'light',
      background: '#F7F7F5',
      surface: '#FFFFFF',
      primary: '#176B3A',
      primaryHover: '#12552E',
      accent: '#0071E3',
      textPrimary: '#1D1D1F',
      textSecondary: '#6E6E73',
      border: '#E5E5EA',
      fontSans: 'Segoe UI',
    },
    mediaRules: {
      maxD1AssetBytes: 12 * 1024 * 1024,
      recommendedImageMaxWidth: 1600,
      allowedImageExtensions: ['.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg'],
      allowedDocumentExtensions: ['.pdf', '.pptx', '.docx'],
      allowedAudioExtensions: ['.mp3', '.wav', '.ogg', '.m4a'],
      allowedVideoExtensions: ['.mp4', '.webm'],
      preserveAnimatedGif: true,
    },
    supportedBlocks: [
      'heading',
      'paragraph',
      'equation',
      'list',
      'table',
      'image',
      'diagram',
      'pdf',
      'pptx',
      'docx',
      'audio',
      'video',
      'link',
      'code',
      'callout',
    ],
    publishingMethods: {
      schoolContent: 'cloudflare-d1',
      noticesAndResults: 'cloudflare-d1',
      academicCalendar: 'cloudflare-d1',
      bachelorsCsit: 'cloudflare-d1',
      staticCurriculumAndMcqs: 'github-pr',
    },
    contentTypes: [...MANAGED_CONTENT_TYPES, 'mcq', 'calendar'],
    grades: GRADES.map((g, index) => ({
      id: g.id,
      name: g.name,
      level: g.level,
      order: index + 1,
    })),
    streams: STREAMS.map((s, index) => ({
      id: s.id,
      name: s.name,
      applicableGrades: s.applicableGrades,
      order: index + 1,
    })),
    subjects: SUBJECTS.map((sub, index) => ({
      id: sub.id,
      name: sub.name,
      grade: sub.grade,
      stream: sub.stream || '',
      order: index + 1,
      route: `/subjects/${sub.id}`,
    })),
    chapters: CHAPTERS.map((ch, index) => ({
      id: ch.id,
      subjectId: ch.subjectId,
      title: ch.title,
      chapterNumber: ch.chapterNumber,
      order: index + 1,
      route: `/subjects/${ch.subjectId}/chapters/${ch.id}`,
      topics: (ch.topics || []).map((t) => ({ id: t.id, title: t.title })),
    })),
    bachelorProgrammes: BACHELOR_PROGRAMMES.map((p) => ({
      id: p.id,
      name: p.shortName || p.name,
      route: `/bachelors/${p.slug}`,
    })),
    bachelorSemesters: BACHELOR_SEMESTERS.map((s) => ({
      number: s.semesterNumber,
      title: s.title,
    })),
    bachelorCourses: ALL_BACHELOR_COURSES.map((c, index) => ({
      id: c.id,
      code: c.code,
      title: c.title,
      semesterNumber: c.semesterNumber,
      slug: c.slug,
      order: index + 1,
      route: `/bachelors/csit/semester/${c.semesterNumber}/${c.slug}`,
      units: (c.units || []).map((u) => ({
        id: u.id,
        unitNumber: u.unitNumber,
        title: u.title,
      })),
    })),
  };
}

if (require.main === module) {
  const manifest = buildWebsiteManifest();
  const asJson = JSON.stringify(manifest, null, 2) + '\n';
  if (process.argv.includes('--write')) {
    fs.writeFileSync(MANIFEST_PATH, asJson, 'utf8');
    console.log(`Wrote ${MANIFEST_PATH} (${manifest.subjects.length} subjects, ${manifest.chapters.length} chapters, ${manifest.bachelorCourses.length} bachelor courses)`);
  } else if (process.argv.includes('--json')) {
    process.stdout.write(asJson);
  } else {
    console.log(`Manifest ready: ${manifest.subjects.length} subjects, ${manifest.chapters.length} chapters, ${manifest.bachelorCourses.length} bachelor courses.`);
  }
}
