import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SUBJECTS, STREAMS } from '../shared/data/curriculum';
import type { StreamId } from '../shared/types';
import {
  HIGHER_SECONDARY_STREAMS,
  filterSubjectsByAcademicScope,
  getSubjectCategoryLabel,
  getSubjectDisplayCode,
  getSubjectStreamLabel,
  subjectBelongsToStream,
  findSubjectForAcademicScope,
} from '../shared/subjectAcademicMetadata';
import { dataStore } from '../web/lib/dataStore';

const subjectById = new Map(SUBJECTS.map((subject) => [subject.id, subject]));
const read = (path: string) => readFileSync(path, 'utf8');
let checks = 0;
function check(condition: unknown, message: string) {
  assert.ok(condition, message);
  checks += 1;
}

check(HIGHER_SECONDARY_STREAMS.length === 5, 'Five higher-secondary pathways are configured');
check(
  HIGHER_SECONDARY_STREAMS.every((id) => STREAMS.some((stream) => stream.id === id)),
  'The public stream catalogue exposes all five higher-secondary pathways',
);
check(STREAMS.some((stream) => stream.id === 'general'), 'The compulsory/general pathway is present');

// Every non-literature curriculum subject must render units numerically and
// lessons in their explicit lesson sequence, regardless of source insertion order.
for (const subject of SUBJECTS) {
  const sections = dataStore.getCurriculumStructureBySubject(subject.id);
  for (const section of sections) {
    const unitGroups = section.groups.filter(
      (group) => !group.isLiterature && typeof group.unitNumber === 'number',
    );
    const unitNumbers = unitGroups.map((group) => group.unitNumber as number);
    const numericallySortedUnitNumbers = [...unitNumbers].sort((left, right) => left - right);
    check(
      unitNumbers.every((unitNumber, index) => unitNumber === numericallySortedUnitNumbers[index]),
      `${subject.id} curriculum units are in numeric order within ${section.sectionTitle}`,
    );

    for (const group of unitGroups) {
      const number = group.unitNumber as number;
      check(
        !new RegExp(`^Unit\\s+${number}\\s*:\\s*Unit\\s+${number}\\s*import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SUBJECTS, STREAMS } from '../shared/data/curriculum';
import type { StreamId } from '../shared/types';
import {
  HIGHER_SECONDARY_STREAMS,
  filterSubjectsByAcademicScope,
  getSubjectCategoryLabel,
  getSubjectDisplayCode,
  getSubjectStreamLabel,
  subjectBelongsToStream,
  findSubjectForAcademicScope,
} from '../shared/subjectAcademicMetadata';
import { dataStore } from '../web/lib/dataStore';

const subjectById = new Map(SUBJECTS.map((subject) => [subject.id, subject]));
const read = (path: string) => readFileSync(path, 'utf8');
let checks = 0;
function check(condition: unknown, message: string) {
  assert.ok(condition, message);
  checks += 1;
}

check(HIGHER_SECONDARY_STREAMS.length === 5, 'Five higher-secondary pathways are configured');
check(
  HIGHER_SECONDARY_STREAMS.every((id) => STREAMS.some((stream) => stream.id === id)),
  'The public stream catalogue exposes all five higher-secondary pathways',
);
, 'i').test(group.groupTitle),
        `${subject.id} Unit ${number} does not repeat its unit label in the heading`,
      );
      const chapterIds = group.chapters.map((chapter) => chapter.id);
      const expectedChapterIds = [...group.chapters]
        .sort((left, right) => (
          (left.lessonNumber ?? left.number) - (right.lessonNumber ?? right.number)
          || left.number - right.number
        ))
        .map((chapter) => chapter.id);
      check(
        chapterIds.every((id, index) => id === expectedChapterIds[index]),
        `${subject.id} Unit ${number} lessons follow their numeric curriculum sequence`,
      );
    }
  }
}

for (const subject of SUBJECTS) {
  if (subject.grade === '11' || subject.grade === '12') {
    if (subject.category !== 'compulsory') {
      check(
        Boolean((subject.applicableStreams && subject.applicableStreams.length > 0)
          || (subject.stream && subject.stream !== 'general')),
        `${subject.id} has an explicit higher-secondary stream classification`,
      );
    }
  }
  if (typeof subject.isCompulsory === 'boolean') {
    check(
      subject.isCompulsory === (subject.category === 'compulsory'),
      `${subject.id} has matching category and compulsory metadata`,
    );
  }
  check(Boolean(getSubjectCategoryLabel(subject)), `${subject.id} has a display category label`);
  check(
    getSubjectDisplayCode(subject) === (subject.cdcCurriculumCode?.trim() || subject.code),
    `${subject.id} displays its CDC code when available`,
  );
}

for (const grade of ['6', '7', '8', '9', '10'] as const) {
  check(
    filterSubjectsByAcademicScope(SUBJECTS, grade, 'science').length === 0,
    `Named higher-secondary streams never pollute Grade ${grade}`,
  );
}

for (const grade of ['11', '12'] as const) {
  const expectedCompulsory = SUBJECTS.filter(
    (subject) => subject.grade === grade && subject.category === 'compulsory',
  );
  const generalSubjects = filterSubjectsByAcademicScope(SUBJECTS, grade, 'general');
  check(
    generalSubjects.length === expectedCompulsory.length
      && generalSubjects.every((subject) => subject.category === 'compulsory'),
    `Grade ${grade} general pathway contains only compulsory subjects`,
  );

  for (const stream of HIGHER_SECONDARY_STREAMS) {
    const subjects = filterSubjectsByAcademicScope(SUBJECTS, grade, stream);
    check(subjects.length > 0, `Grade ${grade} ${stream} has an academic subject listing`);
    check(
      subjects.every((subject) => subjectBelongsToStream(subject, stream)),
      `Grade ${grade} ${stream} contains no inapplicable subjects`,
    );
    check(
      expectedCompulsory.every((subject) => subjects.some((item) => item.id === subject.id)),
      `Grade ${grade} compulsory subjects are visible in ${stream}`,
    );
  }
}

for (const id of ['g11-soc', 'g12-comp-social']) {
  const subject = subjectById.get(id);
  check(Boolean(subject && subject.category === 'compulsory'), `${id} remains compulsory`);
  for (const stream of HIGHER_SECONDARY_STREAMS) {
    check(
      Boolean(subject && subjectBelongsToStream(subject, stream)),
      `${id} is shared across ${stream}`,
    );
  }
}

for (const id of ['g11-eng', 'g11-nep', 'g12-eng', 'g12-nep']) {
  const subject = subjectById.get(id);
  check(Boolean(subject), `${id} exists in the catalogue`);
  if (subject) {
    check(subject.category === 'compulsory', `${id} is categorised as compulsory`);
    check(getSubjectStreamLabel(subject) === 'All streams', `${id} displays an all-streams badge`);
  }
}

for (const grade of ['11', '12'] as const) {
  for (const stream of HIGHER_SECONDARY_STREAMS) {
    const questionResults = dataStore.getQuestions({ grade, stream: stream as StreamId });
    for (const question of questionResults) {
      const subject = findSubjectForAcademicScope(SUBJECTS, question.subjectId);
      check(
        Boolean(subject && subjectBelongsToStream(subject, stream)),
        `Question ${question.id} does not leak into the ${stream} pathway`,
      );
    }
    const importantResults = dataStore.getImportantQuestions({ grade, stream: stream as StreamId });
    for (const question of importantResults) {
      const subject = subjectById.get(question.subjectId);
      check(
        Boolean(subject && subjectBelongsToStream(subject, stream)),
        `Important question ${question.id} does not leak into the ${stream} pathway`,
      );
    }
  }
}

const gradeDetail = read('web/app/grades/[grade]/GradeDetailClient.tsx');
const subjectsDirectory = read('web/app/subjects/page.tsx');
const subjectDetail = read('web/app/subjects/[subjectId]/SubjectDetailPageContent.tsx');
const subjectRouteLayout = read('web/app/subjects/[subjectId]/layout.tsx');
const solutions = read('web/app/solutions/page.tsx');
const important = read('web/app/important-questions/page.tsx');
const profile = read('web/app/profile/page.tsx');
const assignments = read('web/app/assignments/page.tsx');
const modelPapers = read('web/app/model-papers/page.tsx');
const adminCurriculum = read('web/components/admin/StitchCurriculumManager.tsx');
const mobileStore = read('mobile/src/store.ts');
const webStore = read('web/lib/dataStore.ts');

const streamFilterStart = gradeDetail.indexOf('/* Stream Filter Pills */');
const scopeFilterStart = gradeDetail.indexOf('/* Scope Counter & Secondary Filter */');
check(streamFilterStart >= 0 && scopeFilterStart > streamFilterStart, 'Grade stream filter block exists');
const streamFilter = gradeDetail.slice(streamFilterStart, scopeFilterStart);
check(streamFilter.includes('flex-wrap'), 'Grade stream filters wrap on narrow screens');
check(!streamFilter.includes('overflow-x-auto'), 'Grade stream filters do not force horizontal scrolling');
check(gradeDetail.includes('SubjectAcademicBadges'), 'Grade subject cards show standard academic badges');
check(gradeDetail.includes("label: 'All Streams'"), 'Grade pathway filter exposes the All Streams option');
check(
  read('web/app/globals.css').includes('.subject-academic-category-badge--optional-2')
    && read('web/components/SubjectAcademicMetadata.tsx').includes('subject-academic-category-badge--'),
  'Optional-subject category badges have a dedicated dark-mode contrast treatment',
);
check(gradeDetail.includes('getSubjectDisplayCode'), 'Grade cards prefer canonical CDC codes');

check(subjectsDirectory.includes('subject-directory-filters'), 'Subject directory uses the responsive filter layout');
check(subjectsDirectory.includes('min-w-0') && subjectsDirectory.includes('flex-wrap'), 'Subject directory controls can shrink and wrap on mobile');
check(subjectsDirectory.includes('SubjectAcademicBadges'), 'Subject directory cards show standard academic badges');
check(subjectsDirectory.includes('getSubjectCategoryLabel') || subjectsDirectory.includes('subjectMatchesCategoryFilter'), 'Subject directory filters use the canonical category taxonomy');
check(!subjectsDirectory.includes('min-w-[240px]'), 'Subject directory has no forced 240px search minimum');

check(subjectRouteLayout.includes('SUBJECTS.map((subject) => ({ subjectId: subject.id }))'), 'Every catalogue subject receives a generated subject route');
check(subjectDetail.includes('SubjectAcademicSummary'), 'Subject course details expose curriculum and assessment metadata');
check(subjectDetail.includes('renderSpecializedSubject'), 'Specialized course hubs use the common subject shell');
check(
  !subjectDetail.slice(subjectDetail.indexOf('const renderSpecializedSubject'), subjectDetail.indexOf("if (subjectId === 'g11-sci-chem')")).includes('Back to Grade {subject.grade} Subjects'),
  'Specialized subject shells do not duplicate the hub Back link',
);
check(subjectDetail.includes('Back to Grade {subject.grade} Subjects'), 'Specialized subject hubs provide grade navigation');
check(subjectDetail.includes('SubjectAcademicBadges'), 'Generic course headers use the shared category badges');

for (const [label, source] of [['Solutions', solutions], ['Important questions', important]] as const) {
  check(source.includes('getSubjectCategoryLabel(s)'), `${label} selectors label the category`);
  check(source.includes('getSubjectDisplayCode(s)'), `${label} selectors show the canonical subject code`);
  check(source.includes('selectedStreamStillApplies'), `${label} selector preserves valid cross-stream scope`);
}

for (const stream of ['science', 'management', 'humanities', 'education', 'law']) {
  check(profile.includes(`<option value="${stream}">`), `Student profile allows the ${stream} pathway`);
}
check(profile.includes('HIGHER_SECONDARY_STREAMS.includes'), 'Profile hydration and saving preserve all higher-secondary streams');
check(profile.includes('getSubjectCategoryLabel(s)') && profile.includes('getSubjectDisplayCode(s)'), 'Preferred subject choices show category and curriculum code');

check(assignments.includes('dataStore.getSubjects(') && assignments.includes('getSubjectCategoryLabel(s)'), 'Assignment picker scopes subjects by grade and shows category metadata');
check(assignments.includes("setSelectedSubject('all')"), 'Changing assignment grade resets the stale subject selection');
check(modelPapers.includes('getSubjectCategoryLabel(subject)') && modelPapers.includes('getSubjectDisplayCode(subject)'), 'Model paper picker shows subject category and code');
check(adminCurriculum.includes('filterSubjectsByAcademicScope'), 'Admin curriculum picker uses canonical subject filtering');
check(mobileStore.includes('filterSubjectsByAcademicScope') && mobileStore.includes('subjectBelongsToStream'), 'Mobile catalogue and question filters use canonical academic scope');
check(webStore.includes('subjectBelongsToStream'), 'Web question filters enforce subject stream applicability');

console.log(`Subject academic metadata verification passed: ${checks} assertions.`);
