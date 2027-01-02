import { BACHELOR_RESOURCES } from '../shared/data/bachelors/csitResources';
import { getBachelorResourcesForCourse } from '../shared/data/bachelors/csitResources';
import * as fs from 'fs';
import * as path from 'path';
import { createRequire } from 'module';
import {
  GRADES,
  SUBJECTS,
  CHAPTERS,
  BACHELOR_PROGRAMMES,
  CURRICULUM_PROFILES,
  BACHELOR_SEMESTERS,
  ALL_BACHELOR_COURSES,
  getSemestersForProfile,
  getCoursesForSemester,
  getBachelorCourseBySlugOrCode,
} from '../shared';
import { SERVER_PROTECTED_BACHELOR_RESOURCES } from '../shared/data/bachelors/serverProtectedResources';
import { MathRenderer } from '../web/components/MathRenderer';
import { CSC115_ADDITIONAL_PRACTICALS } from '../shared/data/bachelors/csitCsc115AdditionalPracticals';
import { dataStore } from '../web/lib/dataStore';

function runVerification() {
  console.log('====================================================');
  console.log("NEB NOTES NEPAL - BACHELOR'S (CSIT) VERIFICATION");
  console.log('====================================================');

  let passed = 0;
  let failed = 0;

  function assert(condition: boolean, msg: string) {
    if (condition) {
      console.log(`PASS: ${msg}`);
      passed++;
    } else {
      console.error(`FAIL: ${msg}`);
      failed++;
    }
  }

  // 1. Route files existence
  const expectedRoutes = [
    '../web/app/bachelors/page.tsx',
    '../web/app/bachelors/csit/page.tsx',
    '../web/app/bachelors/csit/[semester]/page.tsx',
    '../web/app/bachelors/csit/[semester]/[course]/page.tsx',
    '../web/app/bachelors/csit/[semester]/[course]/[unit]/page.tsx',
  ];
  expectedRoutes.forEach((rel) => {
    assert(fs.existsSync(path.join(__dirname, rel)), `Route exists: ${rel}`);
  });

  // 2. Navigation & Homepage entry
  const navbarCode = fs.readFileSync(path.join(__dirname, '../web/components/Navbar.tsx'), 'utf8');
  assert(
    navbarCode.includes('href="/bachelors"') && navbarCode.includes("Bachelor&apos;s"),
    'Navbar includes prominent top-level Bachelor\'s link'
  );
  const homeCode = fs.readFileSync(path.join(__dirname, '../web/app/HomeClient.tsx'), 'utf8');
  assert(
    homeCode.includes('href="/bachelors/csit"') && homeCode.includes('TU B.Sc. CSIT'),
    'Homepage includes Bachelor\'s and CSIT portal entry'
  );

  // 3. Programmes & Curriculum Profile
  const implementedProgrammes = BACHELOR_PROGRAMMES.filter((p) => p.isImplemented);
  assert(implementedProgrammes.length === 1, `Exactly 1 implemented programme (found ${implementedProgrammes.length})`);
  assert(implementedProgrammes[0]?.id === 'csit', 'Implemented programme is CSIT');
  assert(CURRICULUM_PROFILES.length >= 1, 'At least 1 curriculum profile registered');

  const activeProfile = CURRICULUM_PROFILES.find((p) => p.id === 'csit-2079-grading');
  assert(Boolean(activeProfile), 'Active CSIT 2079 Grading System profile exists');
  assert(
    Boolean(
      activeProfile?.provenance.sourceDocument &&
        activeProfile?.provenance.sourceUrl &&
        activeProfile?.provenance.verificationDate
    ),
    'Curriculum profile preserves internal source provenance metadata'
  );

  // 4. University-neutral public identity check
  const publicUiFiles = [
    '../web/app/bachelors/page.tsx',
    '../web/app/bachelors/csit/page.tsx',
    '../web/app/bachelors/csit/[semester]/page.tsx',
    '../web/app/bachelors/csit/[semester]/[course]/page.tsx',
    '../web/components/bachelors/BachelorSubnav.tsx',
    '../web/components/bachelors/CsitSemesterDashboard.tsx',
    '../web/components/bachelors/CsitCourseDetailView.tsx',
  ];
  const forbiddenUniTerms = ['tribhuvan', 'iost', 'cdcsit'];
  publicUiFiles.forEach((rel) => {
    const content = fs.readFileSync(path.join(__dirname, rel), 'utf8').toLowerCase();
    const leak = forbiddenUniTerms.find((kw) => content.includes(kw));
    assert(!leak, `No university name leak in public UI file ${rel} (found: ${leak || 'none'})`);
  });

  ALL_BACHELOR_COURSES.forEach((course) => {
    const publicText = `${course.title} ${course.description} ${course.objectives.join(' ')} ${course.laboratoryWork || ''} ${course.units.map((u) => u.title + ' ' + u.topicsRaw).join(' ')}`.toLowerCase();
    const leak = forbiddenUniTerms.find((kw) => publicText.includes(kw));
    assert(!leak, `University-neutral course data for ${course.courseCode} (leak: ${leak || 'none'})`);
  });

  // 5. All 8 semesters present & totals verified
  const sems = getSemestersForProfile('csit-2079-grading');
  assert(sems.length === 8, `All 8 semesters present (found ${sems.length})`);

  const expectedSemCredits: Record<number, number> = {
    1: 15,
    2: 15,
    3: 15,
    4: 15,
    5: 18,
    6: 18,
    7: 15,
    8: 15,
  };
  let sumCredits = 0;
  let sumMarks = 0;
  sems.forEach((sem) => {
    const courses = getCoursesForSemester('csit-2079-grading', sem.semesterNumber);
    const compulsory = sem.compulsoryCourseIds
      .map((id) => courses.find((c) => c.id === id))
      .filter(Boolean);
    assert(
      compulsory.length === sem.compulsoryCourseIds.length,
      `Sem ${sem.semesterNumber}: all ${sem.compulsoryCourseIds.length} compulsory courses resolve`
    );

    const compCredits = compulsory.reduce((s, c) => s + (c?.creditHours || 0), 0);
    const elecCredits = sem.electiveGroups.reduce(
      (s, g) => s + g.chooseCount * g.creditsPerElective,
      0
    );
    assert(
      compCredits + elecCredits === expectedSemCredits[sem.semesterNumber] &&
        sem.totalCredits === expectedSemCredits[sem.semesterNumber],
      `Sem ${sem.semesterNumber}: credits total matches ${expectedSemCredits[sem.semesterNumber]} (computed ${compCredits + elecCredits})`
    );
    sumCredits += sem.totalCredits;
    sumMarks += sem.totalFullMarks;

    sem.electiveGroups.forEach((g) => {
      g.courseIds.forEach((eid) => {
        const ec = courses.find((c) => c.id === eid);
        assert(
          Boolean(ec && ec.category === 'elective'),
          `Sem ${sem.semesterNumber}: elective ${eid} exists and is classified as elective`
        );
      });
    });
  });

  assert(sumCredits === 126, `Total CSIT credits across 8 semesters equals 126 (got ${sumCredits})`);
  assert(sumMarks === 4200, `Total CSIT full marks across 8 semesters equals 4200 (got ${sumMarks})`);

  // 6. Course integrity, uniqueness, units, codes
  assert(ALL_BACHELOR_COURSES.length === 66, `Total CSIT 2079 course entries = 66 (got ${ALL_BACHELOR_COURSES.length})`);
  const ids = new Set(ALL_BACHELOR_COURSES.map((c) => c.id));
  const codes = new Set(ALL_BACHELOR_COURSES.map((c) => c.courseCode));
  const slugs = new Set(ALL_BACHELOR_COURSES.map((c) => c.slug));
  assert(ids.size === ALL_BACHELOR_COURSES.length, 'No duplicate course IDs');
  assert(codes.size === ALL_BACHELOR_COURSES.length, 'No duplicate course codes');
  assert(slugs.size === ALL_BACHELOR_COURSES.length, 'No duplicate course slugs');

  ALL_BACHELOR_COURSES.forEach((course) => {
    assert(
      course.curriculumProfileId === 'csit-2079-grading',
      `${course.courseCode} isolated to csit-2079-grading`
    );
    assert(/^[A-Z]{3}\d{3}$/.test(course.courseCode), `${course.courseCode} valid format`);
    if (course.nature === 'Theory' || course.nature === 'Theory + Lab') {
      assert(course.units.length > 0, `${course.courseCode} has unit-wise syllabus (${course.units.length} units)`);
    } else {
      assert(
        Boolean(course.structuredGuidelines && course.structuredGuidelines.length > 0),
        `${course.courseCode} (${course.nature}) has structured guidelines`
      );
    }
    course.units.forEach((u) => {
      assert(u.courseId === course.id, `${course.courseCode} unit ${u.unitNumber} connected to ${course.id}`);
    });
  });

  // Lookup by Sem 7 alternate code CSC409 -> CSC419
  const sem7JavaByAlt = getBachelorCourseBySlugOrCode('csit-2079-grading', 'CSC409', 7);
  assert(sem7JavaByAlt?.courseCode === 'CSC419', 'Sem 7 lookup resolves alternate code CSC409 to CSC419');

  // 7. Existing Grades 6-12 intact
  assert(GRADES.length === 7, `Existing Grades 6-12 intact (found ${GRADES.length})`);
  assert(SUBJECTS.length > 30, `Existing School subjects intact (found ${SUBJECTS.length})`);
  assert(CHAPTERS.length > 100, `Existing School chapters intact (found ${CHAPTERS.length})`);

  // 8. Global search integration & separation
  const cscSearch = dataStore.search('CSC115', { scope: 'bachelors' });
  assert(
    cscSearch.some((r) => r.courseCode === 'CSC115' && r.learningSection === 'bachelors'),
    'Search finds CSC115 under Bachelor\'s scope'
  );
  const schoolOnlyCsc = dataStore.search('CSC115', { scope: 'school' });
  assert(schoolOnlyCsc.length === 0, 'School-only search excludes Bachelor\'s CSC115');
  const schoolTorque = dataStore.search('torque', { scope: 'school' });
  assert(
    schoolTorque.length > 0 && schoolTorque.every((r) => r.learningSection === 'school'),
    'School search continues working for existing physics topics'
  );

  // 9. CSC115 Units 7 and 8 implementation integrity
  const csc115 = getBachelorCourseBySlugOrCode('csit-2079-grading', 'CSC115', 1);
  assert(csc115?.units.some((u) => u.unitNumber === 7 && u.title === 'Functions'), 'CSC115 Unit 7 title is Functions');
  assert(
    csc115?.units.some((u) => u.unitNumber === 8 && u.title === 'Structure and Union'),
    'CSC115 Unit 8 title is Structure and Union'
  );
  for (const unitNumber of [7, 8]) {
    const file = path.join(__dirname, `../shared/data/bachelors/csitCsc115Unit${unitNumber}.ts`);
    assert(fs.existsSync(file), `CSC115 Unit ${unitNumber} data module exists`);
    if (fs.existsSync(file)) {
      const text = fs.readFileSync(file, 'utf8');
      const expectedTypes = ["'notes'", "'solved_questions'", "'important_questions'", "'mcqs'"];
      expectedTypes.forEach((type) => {
        assert(text.includes(`resourceType: ${type}`), `CSC115 Unit ${unitNumber} includes ${type} resource`);
      });
      assert(text.indexOf("'notes'") < text.indexOf("'solved_questions'"), `CSC115 Unit ${unitNumber} notes precede solved questions`);
      assert(text.indexOf("'solved_questions'") < text.indexOf("'important_questions'"), `CSC115 Unit ${unitNumber} supplied questions precede additional questions`);
      assert(text.indexOf("'important_questions'") < text.indexOf("'mcqs'"), `CSC115 Unit ${unitNumber} solved questions precede MCQs`);
    }
  }
  assert(
    fs.existsSync(path.join(__dirname, '../public/images/csit/csc115/unit7-function-flow.svg')),
    'CSC115 Unit 7 SVG diagram exists'
  );
  assert(
    fs.existsSync(path.join(__dirname, '../public/images/csit/csc115/unit8-structure-union.svg')),
    'CSC115 Unit 8 SVG diagram exists'
  );

  // 10. CSC115 Units 9–11 content integrity
  const expectedNewUnits = [
    { number: 9, title: 'Pointers', supplied: 13, additional: 19, mcqs: 12, topics: ['pointer arithmetic', 'dynamic memory allocation', 'function returning pointers'] },
    { number: 10, title: 'File Handling in C', supplied: 10, additional: 33, mcqs: 12, topics: ['random access in file', 'error handling in files', 'input output operations in file'] },
    { number: 11, title: 'Introduction to Graphics', supplied: 7, additional: 30, mcqs: 12, topics: ['graphics initialization and modes', 'graphics function', 'concepts of graphics'] },
  ];
  const protectedResourceTypes = ["'notes'", "'solved_questions'", "'important_questions'", "'mcqs'"];
  expectedNewUnits.forEach(({ number, title, supplied, additional, mcqs, topics }) => {
    assert(
      csc115?.units.some((unit) => unit.unitNumber === number && unit.title === title),
      `CSC115 Unit ${number} curriculum title is ${title}`
    );
    const modulePath = path.join(__dirname, `../shared/data/bachelors/csitCsc115Unit${number}.ts`);
    assert(fs.existsSync(modulePath), `CSC115 Unit ${number} data module exists`);
    if (!fs.existsSync(modulePath)) return;
    const moduleText = fs.readFileSync(modulePath, 'utf8').toLowerCase();
    protectedResourceTypes.forEach((type) => {
      assert(moduleText.includes(`resourcetype: ${type}`), `CSC115 Unit ${number} includes ${type} resource`);
    });
    const notesIndex = moduleText.indexOf("resourcetype: 'notes'");
    const suppliedIndex = moduleText.indexOf("resourcetype: 'solved_questions'");
    const additionalIndex = moduleText.indexOf("resourcetype: 'important_questions'");
    const mcqIndex = moduleText.indexOf("resourcetype: 'mcqs'");
    assert(notesIndex < suppliedIndex && suppliedIndex < additionalIndex && additionalIndex < mcqIndex, `CSC115 Unit ${number} follows notes → supplied questions → additional questions → MCQs`);
    topics.forEach((topic) => {
      assert(moduleText.includes(topic), `CSC115 Unit ${number} notes cover ${topic}`);
    });
    assert(!/krishna|aarav|ram sharma/i.test(moduleText), `CSC115 Unit ${number} does not expose source example names`);
    const resources = SERVER_PROTECTED_BACHELOR_RESOURCES.filter((resource) => resource.courseId === 'csit-2079-csc115' && resource.unitNumber === number);
    assert(resources.length === 4, `CSC115 Unit ${number} is registered as four protected resources`);
    assert(resources[1]?.questions?.length === supplied, `CSC115 Unit ${number} includes all ${supplied} supplied original questions`);
    assert(resources[2]?.questions?.length === additional, `CSC115 Unit ${number} includes all ${additional} further and authored questions`);
    assert(resources[3]?.questions?.length === mcqs, `CSC115 Unit ${number} includes ${mcqs} MCQs`);
    resources.forEach((resource) => {
      assert(
        (resource.questions ?? []).every((question) => typeof question.answer === 'string' && question.answer.trim().length > 0),
        `CSC115 Unit ${number} ${resource.resourceType} questions all have answers`
      );
    });
    assert(
      (resources[3]?.questions ?? []).every((question) =>
        Boolean(
          question.options &&
            question.options.length >= 2 &&
            question.correctIndex !== undefined &&
            question.correctIndex >= 0 &&
            question.correctIndex < question.options.length
        )
      ),
      `CSC115 Unit ${number} MCQ options and correct-answer indices are valid`
    );
  });
  [
    'unit9-pointer-memory.svg',
    'unit10-file-stream.svg',
    'unit10-file-position.svg',
    'unit11-graphics-coordinates.svg',
  ].forEach((asset) => {
    const assetPath = path.join(__dirname, `../web/public/images/csit/csc115/${asset}`);
    assert(fs.existsSync(assetPath), `CSC115 diagram exists: ${asset}`);
    if (fs.existsSync(assetPath)) {
      const svg = fs.readFileSync(assetPath, 'utf8');
      assert(svg.includes('<title') && svg.includes('<desc'), `CSC115 diagram has accessible title and description: ${asset}`);
    }
  });
  const webRequire = createRequire(path.join(__dirname, '../web/package.json'));
  const { createElement } = webRequire('react');
  const { renderToStaticMarkup } = webRequire('react-dom/server');
  const pointerInlineHtml = renderToStaticMarkup(
    createElement(MathRenderer, { content: 'Keep `int *p`, `*p`, and `int (*rows)[5]` literal.' })
  );
  assert(
    pointerInlineHtml.includes('int *p') &&
      pointerInlineHtml.includes('*p') &&
      pointerInlineHtml.includes('int (*rows)[5]') &&
      !pointerInlineHtml.includes('<em'),
    'Inline C pointer syntax remains literal instead of becoming Markdown emphasis'
  );

  // 11. CSC115 practical collection: counts, completeness, and server-only registration
  const practicalId = 'csit-2079-csc115-practical-lab-reports';
  const practicalResource = SERVER_PROTECTED_BACHELOR_RESOURCES.find(
    (resource) => resource.id === practicalId
  );
  assert(Boolean(practicalResource), 'CSC115 practical collection is registered server-side');
  assert(
    practicalResource?.resourceType === 'practical_lab' &&
      practicalResource.status === 'published' &&
      practicalResource.unitNumber === undefined &&
      practicalResource.unitId === undefined,
    'CSC115 practical collection is published and separate from theory units'
  );
  assert(
    !BACHELOR_RESOURCES.some((resource) => resource.id === practicalId) &&
      !getBachelorResourcesForCourse('csit-2079-csc115', 'csit-2079-grading').some(
        (resource) => resource.id === practicalId
      ),
    'CSC115 practical collection is not exposed through the public static resource index'
  );
  const practicalHeadings =
    practicalResource?.content.match(/^### Practical \d+(?:[–-]\d+)?: /gm) ?? [];
  assert(
    practicalHeadings.length === 121,
    `CSC115 practical resource contains 121 practicals (found ${practicalHeadings.length})`
  );
  assert(
    practicalResource?.content.includes('### Practical 1:') &&
      practicalResource.content.includes('### Practical 120:') &&
      practicalResource.content.includes('### Practical 121:') &&
      practicalResource.content.includes('### Practical 122:') &&
      practicalResource.content.includes('### Practical 22–23:') &&
      !practicalResource.content.includes('Practical 22?23'),
    'CSC115 resource contains the original, authored, and supplementary number ranges'
  );
  assert(
    practicalResource?.content.includes('## Using VS Code and GCC') &&
      practicalResource.content.includes('## Practical Index') &&
      !practicalResource.content.includes('END OF DOCUMENT'),
    'CSC115 resource includes setup/index content without source-document delimiters'
  );
  assert(
    CSC115_ADDITIONAL_PRACTICALS.length === 20 &&
      CSC115_ADDITIONAL_PRACTICALS.every(
        (practical, index) =>
          practical.number === 101 + index &&
          practical.algorithm.length > 0 &&
          practical.code.includes('int main') &&
          practical.sampleOutput.trim().length > 0
      ),
    'CSC115 practicals 101–120 are sequential and include complete programs and examples'
  );
  const resourceRoute = fs.readFileSync(
    path.join(__dirname, '../web/app/api/bachelors/resources/route.ts'),
    'utf8'
  );
  assert(
    resourceRoute.includes('filterCourseWideResources(') &&
      resourceRoute.includes('isVerifiedUser') &&
      !resourceRoute.includes(`r.id === '${practicalId}'`),
    'Course-wide API responses filter all protected resources, including CSC115 practical reports, unless the user is verified'
  );
  const managedStudentRoute = fs.readFileSync(path.join(__dirname, '../web/app/api/bachelors/resources/route.ts'), 'utf8');
  const managedAdminRoute = fs.readFileSync(path.join(__dirname, '../web/app/api/admin/bachelor-resources/route.ts'), 'utf8');
  const managedMigration = fs.readFileSync(path.join(__dirname, '../migrations/0006_managed_bachelor_content.sql'), 'utf8');
  assert(managedStudentRoute.includes('mergeWithD1Precedence') && managedStudentRoute.includes("source: 'cloudflare-d1'") && managedStudentRoute.includes("source: 'legacy-firestore'"), 'CSIT student API merges D1, legacy Firestore, and static resources with explicit precedence');
  assert(managedStudentRoute.includes("item.status === 'published' || item.status === 'verified'") && managedStudentRoute.includes('managedItems.filter((item) => isVerifiedUser || item.unitNumber === 1)'), 'CSIT managed drafts stay hidden and Unit 2+ managed records remain gated');
  assert(managedAdminRoute.includes('getAnalyticsDb()') && managedAdminRoute.includes('managed_bachelor_content_history') && !managedAdminRoute.includes("method: 'PATCH'"), 'CSIT admin writes and version history use D1 without Firestore write fallback');
  assert(managedAdminRoute.includes('STALE_VERSION') && managedAdminRoute.includes("raw.restoreVersion === true") && managedMigration.includes('CREATE TABLE IF NOT EXISTS managed_bachelor_content_history'), 'CSIT edit conflicts, history, and restoration are versioned by additive migration 0006');
  assert(managedAdminRoute.includes("const makePrimary = raw.makePrimary === true") && managedAdminRoute.includes('primaryVisibilityStatements') && managedAdminRoute.includes("'status','unpublished'"), 'CSIT replace-publish policy atomically preserves and unpublishes older same-unit resources');
  const adminDashboard = fs.readFileSync(path.join(__dirname, '../web/app/admin/AdminDashboardClient.tsx'), 'utf8');
  assert(
    adminDashboard.includes('makePrimaryBachelorOnPublish') &&
      adminDashboard.includes('Keep A only:') &&
      adminDashboard.includes('Show A + B:') &&
      adminDashboard.includes('Show only B (replace existing student-visible resources'),
    'CSIT admin editor clearly explains keep-existing, keep-both and replace-existing choices'
  );
  assert(adminDashboard.includes('nebnotes:csit-template-handoff') && adminDashboard.includes('setBachelorBlocks([{ id: \'csit-template-'), 'CSIT templates can populate the existing protected course editor as a draft');


  // 11A. MTH117 Unit 6 resource order, question counts, and presentation contract
  const mth117Unit6 = SERVER_PROTECTED_BACHELOR_RESOURCES.filter(
    (resource) => resource.courseId === 'csit-2079-mth117' && resource.unitNumber === 6
  );
  assert(
    mth117Unit6.map((resource) => resource.resourceType).join(',') ===
      'notes,assignments,solved_questions,mcqs,resources',
    'MTH117 Unit 6 resources render in notes → primary questions → additional questions → written MCQs → formula sheet order'
  );
  const mth117Unit6Primary = mth117Unit6.find((resource) => resource.resourceType === 'assignments');
  const mth117Unit6Additional = mth117Unit6.find((resource) => resource.resourceType === 'solved_questions');
  const mth117Unit6Mcqs = mth117Unit6.find((resource) => resource.resourceType === 'mcqs');
  const mth117Unit6Formula = mth117Unit6.find((resource) => resource.resourceType === 'resources');
  assert(mth117Unit6Primary?.questions?.length === 11, 'MTH117 Unit 6 contains all 11 user-supplied primary questions');
  assert(mth117Unit6Primary?.title === 'Unit 6 — Primary Questions & Solutions', 'MTH117 Unit 6 primary resource has the correct student-facing title');
  assert(
    (mth117Unit6Primary?.questions ?? []).every((question) =>
      typeof question.answer === 'string' &&
      !/\*\*Step\s+\d+:/i.test(question.answer)
    ),
    'MTH117 Unit 6 primary solutions also omit numbered Step headings'
  );
  assert(
    mth117Unit6Additional?.questions?.length === 29 &&
      mth117Unit6Additional.title === 'Unit 6 — Additional Questions & Complete Solutions',
    'MTH117 Unit 6 preserves all 26 additional questions and moves the 3 previously published primary questions into the 29-question Additional collection'
  );
  assert(
    (mth117Unit6Additional?.questions ?? []).every((question) =>
      typeof question.answer === 'string' &&
      question.answer.trim().length > 0 &&
      !/\*\*Step\s+\d+:/i.test(question.answer)
    ),
    'MTH117 Unit 6 additional questions all have solutions without numbered Step headings'
  );
  assert(mth117Unit6Mcqs?.questions?.length === 12, 'MTH117 Unit 6 preserves all 12 written MCQs');
  assert(
    mth117Unit6Formula?.title === 'Unit 6 — Formula Sheet' &&
      mth117Unit6Formula.resourceType === 'resources' &&
      (mth117Unit6[mth117Unit6.length - 1]?.id === mth117Unit6Formula.id),
    'MTH117 Unit 6 keeps the formula sheet as the final resource and outside the Past Questions category'
  );
  assert(
    Boolean(mth117Unit6[0]?.content.includes('An **antiderivative** of a function')),
    'MTH117 Unit 6 notes include the antiderivative definition'
  );  assert(
    !mth117Unit6.some((resource) =>
      /Assignment 5|James Stewart|Thomas’ Calculus|Common Mistakes to Avoid|## References/.test(
        resource.title + '\\n' + resource.summary + '\\n' + resource.content
      )
    ),
    'MTH117 Unit 6 removes the Assignment 5 label, textbook references, and Common Mistakes section'
  );
  const mth117CourseDetail = fs.readFileSync(
    path.join(__dirname, '../web/components/bachelors/CsitCourseDetailView.tsx'),
    'utf8'
  );
  assert(
    mth117CourseDetail.includes("!(course.courseCode === 'MTH117' && focusedUnit.unitNumber === 6)") &&
      mth117CourseDetail.includes("resources.some((r) =>"),
    'MTH117 Unit 6 hides the separate published-MCQ panel and does not render an empty Past Questions card'
  );


  // 11B. MTH117 Unit 7 ODE resources: order, supplied questions, MCQs, and solutions
  const mth117Unit7 = SERVER_PROTECTED_BACHELOR_RESOURCES.filter(
    (resource) => resource.courseId === 'csit-2079-mth117' && resource.unitNumber === 7
  );
  assert(
    mth117Unit7.map((resource) => resource.resourceType).join(',') ===
      'notes,assignments,solved_questions,mcqs',
    'MTH117 Unit 7 resources render in notes → primary questions → additional questions → MCQs order'
  );
  const mth117Unit7Primary = mth117Unit7.find((resource) => resource.resourceType === 'assignments');
  const mth117Unit7Additional = mth117Unit7.find((resource) => resource.resourceType === 'solved_questions');
  const mth117Unit7Mcqs = mth117Unit7.find((resource) => resource.resourceType === 'mcqs');
  assert(mth117Unit7Primary?.questions?.length === 11, 'MTH117 Unit 7 contains 11 primary questions');
  assert(mth117Unit7Additional?.questions?.length === 2, 'MTH117 Unit 7 contains 2 additional questions');
  assert(mth117Unit7Mcqs?.questions?.length === 12, 'MTH117 Unit 7 contains 12 MCQs at the end');
  assert(
    Boolean(mth117Unit7[0]?.content.includes('Second-order linear homogeneous ODEs')) &&
      Boolean(mth117Unit7[0]?.content.includes('First-order linear differential equations')),
    'MTH117 Unit 7 notes include the supplied ODE topics'
  );
  for (const resource of [mth117Unit7Primary, mth117Unit7Additional, mth117Unit7Mcqs]) {
    assert(
      (resource?.questions ?? []).every((question) => typeof question.answer === 'string' && question.answer.trim().length > 0),
      `MTH117 Unit 7 ${resource?.resourceType ?? 'question'} entries all have answers`
    );
  }
  assert(
    (mth117Unit7Mcqs?.questions ?? []).every((question) =>
      Boolean(question.options && question.options.length === 4 &&
        question.correctIndex !== undefined &&
        question.correctIndex >= 0 &&
        question.correctIndex < question.options.length)
    ),
    'MTH117 Unit 7 MCQ choices and correct-answer indices are valid'
  );
  assert(
    !mth117Unit7.some((resource) => /My Supplied Questions|Assignment-7|Assignment 7/.test(resource.title + '\\n' + resource.content)),
    'MTH117 Unit 7 omits unnecessary source/assignment headings'
  );

  // 12. Security & Admin permission checks
  const rules = fs.readFileSync(path.join(__dirname, '../firestore.rules'), 'utf8');
  assert(rules.includes('bachelor_state') && rules.includes('isAdmin()'), 'Firestore rules protect Bachelor\'s user state and admin content');
  const adminPage = fs.readFileSync(path.join(__dirname, '../web/app/admin/page.tsx'), 'utf8');
  assert(
    adminPage.includes('requireAdminPortalPage') &&
      adminPage.includes('AdminSessionRefresher'),
    'Admin page enforces server-verified administrator role access control'
  );

  console.log('====================================================');
  console.log(`TOTAL CHECKS: ${passed + failed} (${passed} PASSED, ${failed} FAILED)`);
  console.log('====================================================');
  if (failed > 0) process.exit(1);
}

runVerification();
