import type { BachelorCourseResource } from '../../types/bachelors';
import { CSC115_ADDITIONAL_PRACTICALS } from './csitCsc115AdditionalPracticals';
import {
  CSC115_CANONICAL_PRACTICAL_CONTENT,
  CSC115_SOURCE_PRACTICAL_INDEX,
  CSC115_SUPPLEMENTARY_PRACTICAL_CONTENT,
} from './csitCsc115PracticalsSource';
import type { Csc115PracticalIndexEntry } from './csitCsc115PracticalsSource';

const UPDATED_AT = '2026-12-10T00:00:00.000Z';

function headingId(numberLabel: string, title: string): string {
  const heading = `Practical ${numberLabel}: ${title}`;
  return `lesson-${heading
    .toLowerCase()
    .replace(/&amp;/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')}`;
}

function renderPracticalIndex(entries: Csc115PracticalIndexEntry[]): string {
  const groups = new Map<string, Csc115PracticalIndexEntry[]>();
  entries.forEach((entry) => {
    const group = groups.get(entry.category) || [];
    group.push(entry);
    groups.set(entry.category, group);
  });

  const lines = ['## Practical Index', ''];
  groups.forEach((items, category) => {
    lines.push(`### ${category}`, '');
    items.forEach((item) => {
      lines.push(
        `- [Practical ${item.numberLabel}: ${item.title}](#${headingId(
          item.numberLabel,
          item.title
        )})`
      );
    });
    lines.push('');
  });
  return lines.join('\n');
}

function renderAdditionalPractical(practical: (typeof CSC115_ADDITIONAL_PRACTICALS)[number]): string {
  const sections = [
    `### Practical ${practical.number}: ${practical.title}`,
    '',
    `**Original question:** ${practical.question}`,
    '',
    '**Aim:**',
    practical.aim,
    '',
    '**Concept and formula:**',
    practical.concept,
    '',
    '**Algorithm:**',
    ...practical.algorithm.map((step, index) => `${index + 1}. ${step}`),
    '',
    '**Complete C program:**',
    '',
    '```c',
    practical.code.trim(),
    '```',
  ];

  if (practical.sampleInput) {
    sections.push('', '**Sample input:**', '', '```text', practical.sampleInput, '```');
  }
  sections.push(
    '',
    '**Sample output:**',
    '',
    '```text',
    practical.sampleOutput,
    '```',
    '',
    '**Explanation:**',
    practical.explanation,
    '',
    '**Important notes:**',
    practical.notes
  );
  return sections.join('\n');
}

const sourceIndex = CSC115_SOURCE_PRACTICAL_INDEX;
const canonicalIndex = sourceIndex.slice(0, 99).map((entry) =>
  entry.numberLabel === '22?23' ? { ...entry, numberLabel: '22–23' } : entry
);
const supplementaryIndex = sourceIndex.slice(99);
const authoredIndex: Csc115PracticalIndexEntry[] = CSC115_ADDITIONAL_PRACTICALS.map((practical) => ({
  numberLabel: String(practical.number),
  title: practical.title,
  category: 'Additional Practical Questions (101–120)',
}));
const practicalIndex = [...canonicalIndex, ...authoredIndex, ...supplementaryIndex];

const setupGuide = `# C Programming Practical / Lab Reports

## Using VS Code and GCC

Visual Studio Code (VS Code) is the editor; GCC is the compiler that builds each C program. Install a working GCC toolchain and a suitable C/C++ extension for editing, diagnostics and running programs in VS Code. Save each independent program in a file ending in \`.c\`, then compile and run it from the integrated terminal.

Compile a program on Windows with GCC/MinGW:

\`\`\`text
gcc -std=c11 -Wall -Wextra -Wpedantic program.c -o program.exe -lm
.\\program.exe
\`\`\`

Compile and run on Linux or macOS:

\`\`\`text
gcc -std=c11 -Wall -Wextra -Wpedantic program.c -o program -lm
./program
\`\`\`

The \`-lm\` option links the standard math library used by programs that call functions such as \`sqrt()\` and \`pow()\`. The Windows GCC/MinGW command above was checked with the available MinGW toolchain. Compile one practical at a time because each complete example has its own \`main()\` function.`;

const additionalSection = `## Additional Practical Questions (101–120)

These 20 exercises and their solutions are newly authored for this practical collection. They are followed by two distinct supplementary practicals from the supplied material.`;

const practicalContent = [
  setupGuide,
  renderPracticalIndex(practicalIndex),
  CSC115_CANONICAL_PRACTICAL_CONTENT.replace(
    /Practical 22\?23/g,
    'Practical 22–23'
  ),
  additionalSection,
  ...CSC115_ADDITIONAL_PRACTICALS.map(renderAdditionalPractical),
  CSC115_SUPPLEMENTARY_PRACTICAL_CONTENT,
].join('\n\n');

export const CSC115_PRACTICAL_RESOURCES: BachelorCourseResource[] = [
  {
    id: 'csit-2079-csc115-practical-lab-reports',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-csc115',
    resourceType: 'practical_lab',
    title: 'C Programming Practical Lab Reports',
    summary:
      'Practise C programming through laboratory experiments, programming exercises and complete solutions covering the practical concepts of the CSC115 course.',
    content: practicalContent,
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
  },
];
