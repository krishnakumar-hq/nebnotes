import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { SOLVED_QUESTIONS } from '../shared/data/questions';
import { ALL_BACHELOR_COURSES, BACHELOR_RESOURCES } from '../shared/data/bachelors';
import { SERVER_PROTECTED_BACHELOR_RESOURCES } from '../shared/data/bachelors/serverProtectedResources';

const root = path.resolve(process.cwd());
const dataDir = path.join(root, 'shared', 'data');

const keyMap: Record<string, string[]> = {};
const keySources: Record<string, string> = {};

function registerKey(id: string, accepted: string[], source: string) {
  const normalized = Array.from(
    new Set(accepted.map((a) => String(a).trim().toLowerCase()).filter(Boolean))
  ).sort();
  if (normalized.length === 0) return;

  const existing = keyMap[id];
  if (existing) {
    const existingSorted = [...existing].sort();
    const identical =
      existingSorted.length === normalized.length &&
      existingSorted.every((v, idx) => v === normalized[idx]);
    if (!identical) {
      throw new Error(
        `MCQ answer-key collision for "${id}": ${keySources[id]} (${existingSorted.join(',')}) vs ${source} (${normalized.join(',')})`
      );
    }
    return;
  }
  keyMap[id] = normalized;
  keySources[id] = source;
}

// 1. SOLVED_QUESTIONS (Grades 6-12)
for (const q of SOLVED_QUESTIONS) {
  if (q.type === 'mcq' && q.correctOptionKey) {
    registerKey(q.id, [String(q.correctOptionKey)], 'SOLVED_QUESTIONS');
  }
}

// Helper to extract MCQ arrays from module files
async function extractModuleMcqs() {
  const files = fs.readdirSync(dataDir);

  // Chemistry Units 1..17
  for (const file of files) {
    const chemMatch = file.match(/^chemistryUnit(\d+)Learning\.ts$/);
    if (chemMatch) {
      const unitNum = Number(chemMatch[1]);
      const mod = await import(pathToFileURL(path.join(dataDir, file)).href);
      const mcqs = mod[`CHEMISTRY_UNIT${unitNum}_MCQS`];
      if (Array.isArray(mcqs)) {
        for (const m of mcqs) {
          const accepted = Array.isArray(m.acceptedAnswers)
            ? m.acceptedAnswers.map((idx: number) => String(idx))
            : typeof m.correctIndex === 'number'
              ? [String(m.correctIndex)]
              : [];
          if (accepted.length > 0 && (m.number !== undefined || m.id)) {
            const qNum = m.number ?? m.id;
            registerKey(`chem-u${unitNum}-mcq-${qNum}`, accepted, file);
          }
        }
      }
    }

    // Physics Chapters 1..26
    const phyMatch = file.match(/^physicsChapter(\d+)Learning\.ts$/);
    if (phyMatch) {
      const chNum = Number(phyMatch[1]);
      const mod = await import(pathToFileURL(path.join(dataDir, file)).href);
      const mcqs = mod[`PHYSICS_CHAPTER${chNum}_MCQS`];
      if (Array.isArray(mcqs)) {
        for (const m of mcqs) {
          if (typeof m.correctIndex === 'number') {
            const idPart = m.id || `mcq-${m.questionNumber}`;
            registerKey(`phy-c${chNum}-${idPart}`, [String(m.correctIndex)], file);
          }
        }
      }
    }

    // Computer Units 1..8
    const compMatch = file.match(/^computerUnit(\d+)Learning\.ts$/);
    if (compMatch) {
      const unitNum = Number(compMatch[1]);
      const mod = await import(pathToFileURL(path.join(dataDir, file)).href);
      const mcqs = mod[`COMPUTER_UNIT${unitNum}_MCQS`];
      if (Array.isArray(mcqs)) {
        for (const m of mcqs) {
          if (typeof m.correctIndex === 'number') {
            const idPart = m.id || `mcq-${m.questionNumber}`;
            registerKey(`comp-u${unitNum}-${idPart}`, [String(m.correctIndex)], file);
          }
        }
      }
    }

    // Math Chapters (grade11MathChapter1Learning.ts, etc.)
    const mathMatch = file.match(/^grade\d+MathChapter(\d+)Learning\.ts$/);
    if (mathMatch) {
      const chNum = Number(mathMatch[1]);
      const mod = await import(pathToFileURL(path.join(dataDir, file)).href);
      const mcqs = mod[`MATH_CHAPTER${chNum}_MCQS`];
      if (Array.isArray(mcqs)) {
        for (const m of mcqs) {
          if (m.id && typeof m.correctOptionKey === 'string') {
            registerKey(`math-c${chNum}-${m.id}`, [m.correctOptionKey], file);
          }
        }
      }
    }
  }

  // Bachelor's CSIT MCQs (public + protected units)
  const courseCodeById = new Map<string, string>();
  for (const c of ALL_BACHELOR_COURSES) {
    courseCodeById.set(c.id, c.courseCode.toLowerCase());
  }
  for (const res of [...BACHELOR_RESOURCES, ...SERVER_PROTECTED_BACHELOR_RESOURCES]) {
    const code = courseCodeById.get(res.courseId);
    if (!code || !Array.isArray(res.questions)) continue;
    res.questions.forEach((q, qIdx) => {
      if (Array.isArray(q.options) && q.options.length > 0 && typeof q.correctIndex === 'number') {
        const key = `${code}-u${res.unitNumber || 1}-${res.id}-${qIdx}`;
        registerKey(key, [String(q.correctIndex)], `bachelors:${res.id}`);
      }
    });
  }
}

async function main() {
  await extractModuleMcqs();
  const sortedEntries = Object.entries(keyMap).sort(([a], [b]) => a.localeCompare(b));
  const sortedObj = Object.fromEntries(sortedEntries);
  const outPath = path.join(dataDir, 'mcqAnswerKeyMap.ts');
  const content = `// Auto-generated compact MCQ answer key registry for server-side validation.
// Contains only question IDs and accepted option keys/indices to keep Cloudflare Edge bundle minimal.
export const MCQ_ANSWER_KEY_MAP: Record<string, readonly string[]> = ${JSON.stringify(sortedObj, null, 2)};\n`;
  fs.writeFileSync(outPath, content, 'utf8');
  console.log(`Generated ${outPath} with ${sortedEntries.length} MCQ answer keys.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
