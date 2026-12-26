import { SUBJECTS, CHAPTERS } from '../../../shared/data/curriculum';
import { ALL_BACHELOR_COURSES } from '../../../shared/data/bachelors';
import { SOLVED_QUESTIONS } from '../../../shared/data/questions';

export interface ResolvedQuestionDetail {
  questionText: string;
  options: Array<{ key: string; text: string }>;
  selectedOptionText: string | null;
  correctOptionText: string | null;
  explanation: string | null;
}

const solvedById = new Map(SOLVED_QUESTIONS.map((q) => [q.id, q]));

export function getSubjectDisplayName(subjectId: string): string {
  const school = SUBJECTS.find((s) => s.id === subjectId);
  if (school) return `${school.name} (Class ${school.grade})`;

  const lower = subjectId.toLowerCase();
  const bachelor = ALL_BACHELOR_COURSES.find(
    (c) => c.id.toLowerCase() === lower || c.courseCode.toLowerCase() === lower
  );
  if (bachelor) return `${bachelor.courseCode}: ${bachelor.title}`;

  return subjectId;
}

export function getUnitDisplayName(subjectId: string, unitId?: string | null): string {
  if (!unitId) return 'General';
  const chap = CHAPTERS.find((c) => c.id === unitId || c.id === `${subjectId}-${unitId}`);
  if (chap) return `Ch. ${chap.number}: ${chap.title}`;

  const lower = subjectId.toLowerCase();
  const bachelor = ALL_BACHELOR_COURSES.find(
    (c) => c.id.toLowerCase() === lower || c.courseCode.toLowerCase() === lower
  );
  if (bachelor) {
    const unitMatch = unitId.match(/unit-(\d+)|-u(\d+)$/i);
    const unitNum = unitMatch ? Number(unitMatch[1] || unitMatch[2]) : null;
    const u = bachelor.units.find((item) => item.id === unitId || (unitNum && item.unitNumber === unitNum));
    if (u) return `Unit ${u.unitNumber}: ${u.title}`;
  }
  return unitId;
}

export function resolveLessonHref(params: {
  educationLevel?: string;
  subjectId: string;
  unitId?: string | null;
  lessonId?: string | null;
  semester?: number | null;
}): string {
  const { subjectId, unitId, lessonId } = params;
  const lower = subjectId.toLowerCase();
  const bachelor = ALL_BACHELOR_COURSES.find(
    (c) => c.id.toLowerCase() === lower || c.courseCode.toLowerCase() === lower
  );
  if (bachelor) {
    const targetUnit = unitId || lessonId || '';
    const unitMatch = targetUnit.match(/unit-(\d+)|-u(\d+)$/i);
    const unitNum = unitMatch ? Number(unitMatch[1] || unitMatch[2]) : null;
    const unitObj = bachelor.units.find(
      (u) => u.id === targetUnit || (unitNum && u.unitNumber === unitNum)
    );
    if (unitObj) {
      return `/bachelors/csit/semester-${bachelor.semesterNumber}/${bachelor.slug}/${unitObj.slug}`;
    }
    return `/bachelors/csit/semester-${bachelor.semesterNumber}/${bachelor.slug}`;
  }

  const chapId = lessonId || unitId;
  if (chapId && CHAPTERS.some((c) => c.id === chapId)) {
    return `/subjects/${subjectId}/chapters/${chapId}`;
  }
  if (SUBJECTS.some((s) => s.id === subjectId)) {
    return `/subjects/${subjectId}`;
  }
  return '/subjects';
}

export function resolveQuestionDetailSync(
  questionId: string,
  selectedOption: string,
  correctOption: string | null
): ResolvedQuestionDetail | null {
  const solved = solvedById.get(questionId);
  if (solved) {
    const options = (solved.options || []).map((o) => ({ key: o.key, text: o.text }));
    const selNorm = selectedOption.trim().toLowerCase();
    const corNorm = (correctOption || solved.correctOptionKey || '').trim().toLowerCase();
    const selOpt = options.find((o) => o.key.trim().toLowerCase() === selNorm);
    const corOpt = options.find((o) => o.key.trim().toLowerCase() === corNorm);
    return {
      questionText: solved.questionText,
      options,
      selectedOptionText: selOpt ? `${selOpt.key}. ${selOpt.text}` : selectedOption,
      correctOptionText: corOpt ? `${corOpt.key}. ${corOpt.text}` : correctOption,
      explanation: solved.mcqExplanation || solved.intermediateSteps?.join(' ') || solved.finalAnswer || null,
    };
  }


  return null;
}

export async function loadQuestionDetailAsync(
  questionId: string,
  selectedOption: string,
  correctOption: string | null
): Promise<ResolvedQuestionDetail | null> {
  const sync = resolveQuestionDetailSync(questionId, selectedOption, correctOption);
  if (sync) return sync;

  const selIdx = Number(selectedOption);
  const corIdx = correctOption !== null ? Number(correctOption) : NaN;

  try {
    // Public CSIT resource bodies are delivered through the visibility-aware API.
    const csitMatch = questionId.match(/^(.+)-u1-(.+)-(\d+)$/);
    if (csitMatch) {
      const course = ALL_BACHELOR_COURSES.find((item) => item.courseCode.toLowerCase() === csitMatch[1]);
      if (course) {
        const response = await fetch('/api/bachelors/resources?' + new URLSearchParams({
          courseId: course.id, profileId: course.curriculumProfileId,
        }), { cache: 'no-store' });
        if (response.ok) {
          const data = await response.json() as { resources?: Array<{
            id: string; questions?: Array<{ question: string; options?: string[]; correctIndex?: number; answer?: string }>;
          }> };
          const question = data.resources?.find((item) => item.id === csitMatch[2])?.questions?.[Number(csitMatch[3])];
          if (question) {
            const options = (question.options || []).map((text, index) => ({ key: String(index), text: `${String.fromCharCode(65 + index)}. ${text}` }));
            return {
              questionText: question.question, options,
              selectedOptionText: options[selIdx]?.text || selectedOption,
              correctOptionText: options[Number.isNaN(corIdx) ? (question.correctIndex ?? -1) : corIdx]?.text || correctOption,
              explanation: question.answer || null,
            };
          }
        }
      }
    }
    const chemMatch = questionId.match(/^chem-u(\d+)-mcq-(\d+)$/);
    if (chemMatch) {
      const unitNum = Number(chemMatch[1]);
      const qNum = Number(chemMatch[2]);
      const chapters = ['g11-chem-c01', 'g11-chem-stoich-practice', 'g11-chem-c02', 'g11-chem-c03',
        'g11-chem-c04', 'g11-chem-c05', 'g11-chem-unit-7-gaseous-state',
        ...Array.from({ length: 10 }, (_, index) => 'g11-chem-c' + String(index + 6).padStart(2, '0'))];
      const chapterId = chapters[unitNum - 1];
      if (!chapterId) return null;
      const response = await fetch('/api/school-lesson-mcqs?chapterId=' + encodeURIComponent(chapterId), { cache: 'no-store' });
      if (!response.ok) return null;
      const data = await response.json() as { items?: Array<{ id: string; questionText: string;
        chemistryPresentation?: { position?: number }; options: Array<{ key: string; text: string }> }> };
      const item = data.items?.find((entry) => entry.chemistryPresentation?.position === qNum);
      if (!item) return null;
      const option = item.options[selIdx]?.key;
      if (!option) return null;
      const checked = await fetch('/api/school-lesson-mcqs', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chapterId, id: item.id, option }) });
      if (!checked.ok) return null;
      const result = await checked.json() as { correctOption?: string; explanation?: string };
      const options = item.options.map((entry, index) => ({ key: String(index), text: entry.key + '. ' + entry.text }));
      const correctIndex = item.options.findIndex((entry) => entry.key === result.correctOption);
      return { questionText: item.questionText, options, selectedOptionText: options[selIdx]?.text || selectedOption,
        correctOptionText: options[correctIndex]?.text || correctOption, explanation: result.explanation || null };
    }

    const phyMatch = questionId.match(/^phy-c(\d+)-(.+)$/);
    if (phyMatch) {
      const chapterNumber = Number(phyMatch[1]);
      if (chapterNumber < 1 || chapterNumber > 26) return null;
      const chapterId = 'g11-phy-c' + String(chapterNumber).padStart(2, '0');
      const idPart = phyMatch[2];
      const numbered = /^mcq-(\d+)$/.exec(idPart);
      const sourceId = 'physics:' + chapterId + ':' + (numbered ? 'mcq-' + chapterNumber + '-' + numbered[1] : idPart);
      const response = await fetch('/api/school-lesson-mcqs?chapterId=' + encodeURIComponent(chapterId), { cache: 'no-store' });
      if (!response.ok) return null;
      const data = await response.json() as { items?: Array<{ id: string; questionText: string; options: Array<{ key: string; text: string }> }> };
      const item = data.items?.find((entry) => entry.id === sourceId);
      if (!item) return null;
      const option = item.options[selIdx]?.key || selectedOption;
      if (!['A', 'B', 'C', 'D', 'E'].includes(option)) return null;
      const checked = await fetch('/api/school-lesson-mcqs', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chapterId, id: item.id, option }) });
      if (!checked.ok) return null;
      const result = await checked.json() as { correctOption: string; explanation: string };
      const options = item.options.map((entry, index) => ({ key: String(index), text: entry.key + '. ' + entry.text }));
      const correct = item.options.find((entry) => entry.key === result.correctOption);
      return { questionText: item.questionText, options, selectedOptionText: options[selIdx]?.text || selectedOption,
        correctOptionText: correct ? correct.key + '. ' + correct.text : correctOption, explanation: result.explanation || null };
    }

    const schoolMatch = questionId.match(/^(math-c|comp-u)(\d+)-(.+)$/);
    if (schoolMatch) {
      const number = Number(schoolMatch[2]);
      const kind = schoolMatch[1] === 'math-c' ? 'math' : 'computer';
      const chapterId = kind === 'math' ? 'g11-mat-text-c' + String(number).padStart(2, '0') : 'g11-cs-c0' + number;
      const id = kind + ':' + chapterId + ':' + schoolMatch[3];
      const response = await fetch('/api/school-lesson-mcqs?chapterId=' + encodeURIComponent(chapterId), { cache: 'no-store' });
      if (!response.ok) return null;
      const data = await response.json() as { items?: Array<{ id: string; questionText: string; options: Array<{ key: string; text: string }> }> };
      const item = data.items?.find((entry) => entry.id === id);
      if (!item) return null;
      const option = item.options.find((entry) => entry.key.toLowerCase() === selectedOption.toLowerCase())?.key || item.options[selIdx]?.key;
      if (!option) return null;
      const checked = await fetch('/api/school-lesson-mcqs', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chapterId, id, option }) });
      if (!checked.ok) return null;
      const result = await checked.json() as { correctOption: string; explanation: string };
      const options = item.options.map((entry) => ({ key: entry.key, text: entry.key + '. ' + entry.text }));
      return { questionText: item.questionText, options,
        selectedOptionText: options.find((entry) => entry.key === option)?.text || selectedOption,
        correctOptionText: options.find((entry) => entry.key === result.correctOption)?.text || correctOption,
        explanation: result.explanation || null };
    }
  } catch {
    // Unavailable or protected resource; caller renders explicit unavailable-content notice
  }

  return null;
}
