const fs = require('node:fs');
const path = require('node:path');
require('tsx/cjs');
const { getStaticSchoolMcqs } = require('../web/lib/staticSchoolMcqs.ts');

const questions = getStaticSchoolMcqs();
const markers = new Map();
for (const question of questions) {
  const explanation = question.mcqExplanation || '';
  if (explanation.length >= 60 && !markers.has(question.chapterId)) {
    markers.set(question.chapterId, explanation.slice(0, 60));
  }
}
let files = 0;
const hits = [];
function scan(directory) {
  if (!fs.existsSync(directory)) throw new Error('Missing build directory ' + directory);
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) scan(file);
    else if (/\.(js|html|rsc|txt)$/.test(entry.name)) {
      files++;
      const text = fs.readFileSync(file, 'utf8');
      for (const [chapter, marker] of markers) if (text.includes(marker)) hits.push({ file, chapter });
    }
  }
}
scan('web/.next/static');
scan('web/.open-next/assets');
scan('web/.next/server/app/subjects/g11-sci-physics/chapters');
scan('web/.next/server/app/subjects/g11-sci-math/chapters');
scan('web/.next/server/app/subjects/g11-sci-cs/chapters');
if (hits.length) {
  console.error('Sampled explanations found in public output:', hits.slice(0, 10));
  process.exitCode = 1;
} else console.log(`PASS: ${markers.size} chapter explanation samples absent from ${files} public build files`);
