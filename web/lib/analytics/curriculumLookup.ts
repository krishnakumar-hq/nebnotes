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
      const mod = await import(`../../../shared/data/chemistryUnit${unitNum}Learning`);
      const mcqs = mod[`CHEMISTRY_UNIT${unitNum}_MCQS`] as Array<{
        number?: number;
        question: string;
        options: string[];
        correctIndex: number;
        explanation?: string;
      }>;
      const item = mcqs?.find((m) => m.number === qNum);
      if (item) {
        const options = item.options.map((t, i) => ({
          key: String(i),
          text: `${String.fromCharCode(65 + i)}. ${t}`,
        }));
        return {
          questionText: item.question,
          options,
          selectedOptionText: options[selIdx]?.text || selectedOption,
          correctOptionText: options[Number.isNaN(corIdx) ? item.correctIndex : corIdx]?.text || correctOption,
          explanation: item.explanation || null,
        };
      }
    }

    const phyMatch = questionId.match(/^phy-c(\d+)-(.+)$/);
    if (phyMatch) {
      const chNum = Number(phyMatch[1]);
      const idPart = phyMatch[2];
      const mod = await import(`../../../shared/data/physicsChapter${chNum}Learning`);
      const mcqs = mod[`PHYSICS_CHAPTER${chNum}_MCQS`] as Array<{
        id?: string;
        questionNumber?: number;
        question: string;
        choices: string[];
        correctIndex: number;
        explanation?: string;
      }>;
      const item = mcqs?.find((m) => m.id === idPart || `mcq-${m.questionNumber}` === idPart);
      if (item) {
        const options = item.choices.map((t, i) => ({
          key: String(i),
          text: `${String.fromCharCode(65 + i)}. ${t}`,
        }));
        return {
          questionText: item.question,
          options,
          selectedOptionText: options[selIdx]?.text || selectedOption,
          correctOptionText: options[Number.isNaN(corIdx) ? item.correctIndex : corIdx]?.text || correctOption,
          explanation: item.explanation || null,
        };
      }
    }

    const mathMatch = questionId.match(/^math-c(\d+)-(.+)$/);
    if (mathMatch) {
      const chNum = Number(mathMatch[1]);
      const idPart = mathMatch[2];
      const mod = await import(`../../../shared/data/grade11MathChapter${chNum}Learning`);
      const mcqs = mod[`MATH_CHAPTER${chNum}_MCQS`] as Array<{
        id: string;
        questionText: string;
        options: Array<{ key: string; text: string }>;
        correctOptionKey: string;
        explanation?: string;
      }>;
      const item = mcqs?.find((m) => m.id === idPart);
      if (item) {
        const selOpt = item.options.find((o) => o.key.toLowerCase() === selectedOption.toLowerCase());
        const corOpt = item.options.find(
          (o) => o.key.toLowerCase() === (correctOption || item.correctOptionKey).toLowerCase()
        );
        return {
          questionText: item.questionText,
          options: item.options,
          selectedOptionText: selOpt ? `${selOpt.key}. ${selOpt.text}` : selectedOption,
          correctOptionText: corOpt ? `${corOpt.key}. ${corOpt.text}` : correctOption,
          explanation: item.explanation || null,
        };
      }
    }

    const compMatch = questionId.match(/^comp-u(\d+)-(.+)$/);
    if (compMatch) {
      const unitNum = Number(compMatch[1]);
      const idPart = compMatch[2];
      const mod = await import(`../../../shared/data/computerUnit${unitNum}Learning`);
      const mcqs = mod[`COMPUTER_UNIT${unitNum}_MCQS`] as Array<{
        id?: string;
        questionNumber?: number;
        question: string;
        choices: string[];
        correctIndex: number;
        explanation?: string;
      }>;
      const item = mcqs?.find((m) => m.id === idPart || `mcq-${m.questionNumber}` === idPart);
      if (item) {
        const options = item.choices.map((t, i) => ({
          key: String(i),
          text: `${String.fromCharCode(65 + i)}. ${t}`,
        }));
        return {
          questionText: item.question,
          options,
          selectedOptionText: options[selIdx]?.text || selectedOption,
          correctOptionText: options[Number.isNaN(corIdx) ? item.correctIndex : corIdx]?.text || correctOption,
          explanation: item.explanation || null,
        };
      }
    }
  } catch {
    // Unavailable or protected resource; caller renders explicit unavailable-content notice
  }

  return null;
}
