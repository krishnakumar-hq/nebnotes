import { dataStore } from '../web/lib/dataStore';
import * as fs from 'fs';
import * as path from 'path';

function sourceHasUrlPath(source: string, expectedUrl: string): boolean {
  const expected = new URL(expectedUrl);
  const candidates = source.match(/https?:\/\/[^\s"'\x60<>]+/g) ?? [];
  return candidates.some((candidate) => {
    try {
      const actual = new URL(candidate);
      return actual.protocol === expected.protocol &&
        actual.hostname.toLowerCase() === expected.hostname.toLowerCase() &&
        actual.pathname === expected.pathname;
    } catch {
      return false;
    }
  });
}

function runVerification() {
  console.log('====================================================');
  console.log('🧭 NEB NOTES NEPAL - NAVIGATION FLOW VERIFICATION');
  console.log('====================================================');

  let passed = 0;
  let failed = 0;

  function assert(condition: boolean, msg: string) {
    if (condition) {
      console.log(`✅ PASS: ${msg}`);
      passed++;
    } else {
      console.error(`❌ FAIL: ${msg}`);
      failed++;
    }
  }

  // 1. Check GradeExplorer3D.tsx
  const gradeExplorerPath = path.join(__dirname, '../web/components/3d/GradeExplorer3D.tsx');
  const gradeExplorerCode = fs.readFileSync(gradeExplorerPath, 'utf8');

  assert(!gradeExplorerCode.includes("useState<GradeId>('12')"), 'Homepage GradeExplorer has no hardcoded activeGradeId state');
  assert(!gradeExplorerCode.includes('gradeSubjects = dataStore.getSubjects'), 'Homepage GradeExplorer does not render inline subject accordion');
  assert(gradeExplorerCode.includes('href={`/grades/${grade.id}`}'), 'Homepage Grade cards link directly to /grades/${grade.id}');

  assert(gradeExplorerCode.includes("import { gradeCatalog }") && !gradeExplorerCode.includes("lib/dataStore"), 'Homepage GradeExplorer uses the lightweight grade catalog');
  assert(gradeExplorerCode.includes("gradeCatalog.getGrades()") && gradeExplorerCode.includes("gradeCatalog.getSubjects("), 'Homepage GradeExplorer reads only grade and subject summaries');

  const gradesIndexCode = fs.readFileSync(path.join(__dirname, '../web/app/grades/page.tsx'), 'utf8');
  assert(gradesIndexCode.includes("import { gradeCatalog }") && !gradesIndexCode.includes("lib/dataStore"), 'Grades index avoids importing the full study-content store');
  assert(gradesIndexCode.includes("gradeCatalog.getGrades()") && gradesIndexCode.includes("gradeCatalog.getSubjects("), 'Grades index uses the lightweight grade catalog');

  for (const [label, sourcePath] of [
    ['Navbar', '../web/components/Navbar.tsx'],
    ['Footer', '../web/components/Footer.tsx'],
    ['Homepage', '../web/app/HomeClient.tsx'],
    ['Homepage grade cards', '../web/components/3d/GradeExplorer3D.tsx'],
    ['Grades directory', '../web/app/grades/page.tsx'],
  ] as const) {
    const source = fs.readFileSync(path.join(__dirname, sourcePath), 'utf8');
    const openings = source.match(/<Link\b[^>]*>/gs) || [];
    assert(openings.length > 0 && openings.every((opening) => opening.includes('prefetch={false}')), `${label} links do not trigger automatic route prefetches`);
  }

  // 2. Check GradeDetailPage (web/app/grades/[grade]/page.tsx)
  const gradePagePath = path.join(__dirname, '../web/app/grades/[grade]/GradeDetailClient.tsx');
  const gradePageCode = fs.readFileSync(gradePagePath, 'utf8');

  assert(gradePageCode.includes('{grade.name} Subjects'), 'Grade page heading shows "{grade.name} Subjects" prominently');
  assert(gradePageCode.includes('href="/"') && gradePageCode.includes('Back to Home'), 'Grade page has prominent Back to Home button');
  assert(gradePageCode.includes('{ label: `${grade.name} Subjects` }'), 'Grade page breadcrumb includes "${grade.name} Subjects"');
  assert(gradePageCode.includes('gradeCatalog.getSubjects('), 'Grade page filters subjects through the lightweight curriculum catalog');

  // Verify Grade 11 and Grade 12 subjects in dataStore
  const g11Subjects = dataStore.getSubjects('11');
  const g12Subjects = dataStore.getSubjects('12');
  assert(g11Subjects.every(s => String(s.grade) === '11'), 'All Grade 11 subjects belong strictly to Grade 11');
  assert(g12Subjects.every(s => String(s.grade) === '12'), 'All Grade 12 subjects belong strictly to Grade 12');
  assert(!g11Subjects.some(s => s.id === 'g12-mat'), 'Grade 12 Math is not in Grade 11 subjects');
  assert(!g12Subjects.some(s => s.id === 'g11-eng'), 'Grade 11 English is not in Grade 12 subjects');

  // 3. Check SubjectDetailPage (web/app/subjects/[subjectId]/page.tsx)
  const subjectPagePath = path.join(__dirname, '../web/app/subjects/[subjectId]/page.tsx');
  const subjectPageCode = fs.readFileSync(subjectPagePath, 'utf8');

  assert(subjectPageCode.includes('href={`/grades/${subject.grade}`}'), 'Subject page links back to /grades/${subject.grade}');
  assert(subjectPageCode.includes('Back to Grade {subject.grade} Subjects'), 'Subject page has "Back to Grade {subject.grade} Subjects" button');
  assert(!subjectPageCode.includes("{ label: 'Subjects', href: '/subjects' }"), 'Subject page removed confusing unfiltered /subjects breadcrumb');
  assert(subjectPageCode.includes('{ label: `Grade ${subject.grade} Subjects`, href: `/grades/${subject.grade}` }'), 'Subject page breadcrumb points directly to Grade Subjects');

  // 4. Check ChapterDetailPage (web/app/subjects/[subjectId]/chapters/[chapterId]/page.tsx)
  const chapterPagePath = path.join(__dirname, '../web/app/subjects/[subjectId]/chapters/[chapterId]/ChapterNotesReaderClient.tsx');
  const chapterPageCode = fs.readFileSync(chapterPagePath, 'utf8');

  assert(chapterPageCode.includes('{ label: `Grade ${subject.grade} Subjects`, href: `/grades/${subject.grade}` }'), 'Chapter page breadcrumb points to Grade Subjects');
  assert(chapterPageCode.includes('{ label: subject.name, href: `/subjects/${subject.id}` }'), 'Chapter page breadcrumb points to parent subject');
  assert(chapterPageCode.includes('Back to {subject.name}'), 'Chapter page has in-site Back to {subject.name} button');

  // 5. Check Exercises (1.1, 1.2, 1.3, 2.1)
  const ex11Path = path.join(__dirname, '../web/app/subjects/[subjectId]/chapters/[chapterId]/exercises/1-1/page.tsx');
  const ex11Code = fs.readFileSync(ex11Path, 'utf8');
  assert(ex11Code.includes("{ label: 'Grade 11 Subjects', href: '/grades/11' }"), 'Exercise 1.1 breadcrumb points to Grade 11 Subjects');

  const ex12Path = path.join(__dirname, '../web/app/subjects/[subjectId]/chapters/[chapterId]/exercises/1-2/page.tsx');
  const ex12Code = fs.readFileSync(ex12Path, 'utf8');
  assert(ex12Code.includes("{ label: 'Grade 11 Subjects', href: '/grades/11' }"), 'Exercise 1.2 breadcrumb points to Grade 11 Subjects');

  const ex13Path = path.join(__dirname, '../web/app/subjects/[subjectId]/chapters/[chapterId]/exercises/1-3/page.tsx');
  const ex13Code = fs.readFileSync(ex13Path, 'utf8');
  assert(ex13Code.includes("{ label: 'Grade 11 Subjects', href: '/grades/11' }"), 'Exercise 1.3 breadcrumb points to Grade 11 Subjects');

  const ex21Path = path.join(__dirname, '../web/app/subjects/[subjectId]/chapters/[chapterId]/exercises/2-1/page.tsx');
  const ex21Code = fs.readFileSync(ex21Path, 'utf8');
  assert(ex21Code.includes('exerciseId="2-1"'), 'Exercise 2.1 route selects its own verified exercise records');
  const functionsExercisePagePath = path.join(__dirname, '../web/components/Grade11MathTextbookExercisePage.tsx');
  const functionsExercisePageCode = fs.readFileSync(functionsExercisePagePath, 'utf8');
  assert(functionsExercisePageCode.includes("'2-1': { number: '2.1', title: 'Exercise 2.1' }"), 'Exercise 2.1 heading matches its canonical exercise ID');
  assert(functionsExercisePageCode.includes("'2-2': { number: '2.2', title: 'Exercise 2.2' }"), 'Exercise 2.2 heading matches its canonical exercise ID');
  assert(functionsExercisePageCode.includes('question.exerciseNumber === exercise.number'), 'Functions exercise pages filter records to the selected exercise only');
  assert(functionsExercisePageCode.includes('<MathRenderer content={question.questionText} />'), 'Functions exercise pages show each source-mapped question');
  assert(functionsExercisePageCode.includes('<MathRenderer content={question.finalAnswer} />'), 'Functions exercise pages show the solution attached to that exact record');

  // 6. Check Single Question page (web/app/questions/[questionId]/page.tsx)
  const questionPagePath = path.join(__dirname, '../web/app/questions/[questionId]/page.tsx');
  const questionPageCode = fs.readFileSync(questionPagePath, 'utf8');
  assert(questionPageCode.includes('{ label: `Grade ${subject.grade} Subjects`, href: `/grades/${subject.grade}` }'), 'Question page breadcrumb points to Grade Subjects');

  // 7. Verify Content Integrity
  const nepaliSubject = dataStore.getSubjectById('g11-nep');
  assert(Boolean(nepaliSubject), 'Grade 11 Nepali subject exists');
  const nepaliChapters = dataStore.getChaptersBySubject('g11-nep');
  assert(nepaliChapters.length === 12, `Grade 11 Nepali has 12 chapters (found: ${nepaliChapters.length})`);

  for (let i = 1; i <= 7; i++) {
    const pad = String(i).padStart(2, '0');
    const chId = `g11-nep-p${pad}`;
    const ch = dataStore.getChapterById(chId, 'g11-nep');
    const note = dataStore.getChapterNote(chId, 'g11-nep');
    const qs = dataStore.getQuestions({ chapterId: chId, subjectId: 'g11-nep' });
    assert(Boolean(ch && note && qs.length > 0), `Nepali Lesson ${i} intact (Chapter: ${Boolean(ch)}, Note: ${Boolean(note)}, Qs: ${qs.length})`);
  }

  const engSubject = dataStore.getSubjectById('g11-eng');
  assert(Boolean(engSubject), 'Grade 11 English subject exists');
  const engChapters = dataStore.getChaptersBySubject('g11-eng');
  assert(engChapters.length === 40, `Grade 11 English has 40 chapters (found: ${engChapters.length})`);

  // 8. Footer keeps the full resource directory, contact route, and official social channels visible.
  const footerCode = fs.readFileSync(path.join(__dirname, '../web/components/Footer.tsx'), 'utf8');
  const socialLinksCode = fs.readFileSync(path.join(__dirname, '../web/components/SocialLinks.tsx'), 'utf8');
  assert(footerCode.includes('Curriculum Levels'), 'Footer includes curriculum level links');
  assert(footerCode.includes('Streams & Subject Groups'), 'Footer includes Grade 11–12 stream links');
  assert(footerCode.includes('Study & Exam Resources'), 'Footer includes study and exam resource links');
  assert(footerCode.includes('href="/contact#contact-neb-notes"'), 'Footer Contact links target the Contact page');
  assert(footerCode.includes('href="/contribute-notes"'), 'Footer contribution link opens its own page');
  assert(footerCode.includes('<SocialLinks variant="footer" showLabels />'), 'Footer visibly renders labelled social links');
  const contactPageCode = fs.readFileSync(path.join(__dirname, '../web/app/contact/ContactPageFallback.tsx'), 'utf8');
  const contactRouteCode = fs.readFileSync(path.join(__dirname, '../web/app/contact/page.tsx'), 'utf8');
  const contributePageCode = fs.readFileSync(path.join(__dirname, '../web/app/contribute-notes/ContributeNotesPageFallback.tsx'), 'utf8');
  const contributeRouteCode = fs.readFileSync(path.join(__dirname, '../web/app/contribute-notes/page.tsx'), 'utf8');
  const homeClientCode = fs.readFileSync(path.join(__dirname, '../web/app/HomeClient.tsx'), 'utf8');
  const navbarCode = fs.readFileSync(path.join(__dirname, '../web/components/Navbar.tsx'), 'utf8');
  assert(contactRouteCode.includes('ContactPageFallback'), 'Contact route retains its verified fallback');
  assert(contributeRouteCode.includes('FallbackPage'), 'Contribute route retains its verified fallback');
  assert(contactPageCode.includes('Contact NEB Notes Nepal'), 'Contact page retains its own heading');
  assert(contactPageCode.includes('Student Feedback & Suggestions') && contactPageCode.includes('id="contact-form"'), 'Contact page retains the feedback form');
  assert(contactPageCode.includes('<SocialLinks variant="contact" />'), 'Contact page retains official social accounts');
  assert(!/contribut/i.test(contactPageCode), 'Contact page contains no contribution wording or action');
  assert(contributePageCode.includes('Contribute Notes') && contributePageCode.includes('Email Your Contribution'), 'Contribution page contains its own submission actions');
  assert(!/Contact NEB Notes Nepal|Student Feedback & Suggestions|SocialLinks|contact-form|Contact Us/i.test(contributePageCode), 'Contribution page contains no Contact section or feedback form');
  assert(homeClientCode.includes('href="/contact#contact-neb-notes"'), 'Homepage Contact Us opens only the Contact page');
  assert(navbarCode.includes('href="/contact#contact-neb-notes"'), 'Navigation Contact opens only the Contact page');
  assert(footerCode.includes('worked examples') && footerCode.includes('solved numericals'), 'Footer explains the available study content');
  assert(footerCode.includes('/grades/12?stream=science') && footerCode.includes('/grades/12?stream=management'), 'Footer links to the verified school streams');
  assert(footerCode.includes('/important-questions') && footerCode.includes('/guides'), 'Footer links to important questions and student guides');
  assert(sourceHasUrlPath(socialLinksCode, 'https://www.facebook.com/share/14oKZmyumpr/'), 'Official Facebook page is linked');
  assert(sourceHasUrlPath(socialLinksCode, 'https://www.instagram.com/nebnotesnepal/'), 'Official Instagram account is linked');
  assert(sourceHasUrlPath(socialLinksCode, 'https://www.tiktok.com/@nebnotesnepal'), 'Official TikTok account is linked');
  assert(socialLinksCode.includes('nebnotes1@gmail.com'), 'Official contact email is linked');

  console.log('====================================================');
  console.log(`TOTAL SCENARIOS CHECKED: ${passed + failed} (${passed} PASSED, ${failed} FAILED)`);
  console.log('====================================================');

  if (failed > 0) process.exit(1);
}

runVerification();
