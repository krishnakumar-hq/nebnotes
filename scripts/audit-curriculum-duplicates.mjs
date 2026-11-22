import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';

const root = process.cwd();
const require = createRequire(import.meta.url);
const ts = require('../web/node_modules/typescript/lib/typescript.js');

function loadData(relativePath) {
  const filename = path.join(root, relativePath);
  const source = fs.readFileSync(filename, 'utf8');
  const js = ts.transpile(source, { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 });
  const exports = {};
  vm.runInNewContext(`(function(exports, require, module) { ${js}\n})`, { console }, { filename })(exports, require, { exports });
  return exports;
}

console.log('=== NEB NOTES NEPAL CONTENT & CURRICULUM AUDIT ===');
const curriculum = loadData('shared/data/curriculum.ts');
const subjects = curriculum.SUBJECTS;
const chapters = curriculum.CHAPTERS;

console.log(`Subjects count: ${subjects.length}`);
console.log(`Chapters count: ${chapters.length}`);

// Check subject IDs for duplicates
const subjectIds = new Set();
const duplicateSubjects = [];
for (const s of subjects) {
  if (subjectIds.has(s.id)) {
    duplicateSubjects.push(s.id);
  } else {
    subjectIds.add(s.id);
  }
}
console.log(`Duplicate subject IDs: ${duplicateSubjects.length}`);

// Check chapter IDs within each subject
const subjectChapterMap = new Map();
const duplicateChapters = [];
for (const ch of chapters) {
  const key = `${ch.subjectId}:::${ch.id}`;
  if (subjectChapterMap.has(key)) {
    duplicateChapters.push({ subjectId: ch.subjectId, chapterId: ch.id, title: ch.title });
  } else {
    subjectChapterMap.set(key, ch);
  }
}
console.log(`Duplicate chapter IDs within same subject: ${duplicateChapters.length}`);

// Grade distribution
const gradeCounts = {};
for (const s of subjects) {
  gradeCounts[s.grade] = (gradeCounts[s.grade] || 0) + 1;
}
console.log('Subjects by Grade:', gradeCounts);
