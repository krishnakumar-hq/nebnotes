import { ContentCoverageSummary, GradeId } from '../types';
import { SUBJECTS, CHAPTERS } from './curriculum';
import { CHAPTER_NOTES } from './notes';
import { SOLVED_QUESTIONS } from './questions';
import { ASSIGNMENTS } from './assignments';
import { IMPORTANT_QUESTIONS } from './importantQuestions';

export function getContentCoverageSummary(): ContentCoverageSummary[] {
  return SUBJECTS.map((sub) => {
    const subChapters = CHAPTERS.filter((c) => c.subjectId === sub.id);
    const subNotes = CHAPTER_NOTES.filter((n) => n.subjectId === sub.id);
    const subQuestions = SOLVED_QUESTIONS.filter((q) => q.subjectId === sub.id);
    const subAssignments = ASSIGNMENTS.filter((a) => a.subjectId === sub.id);
    const subImportant = IMPORTANT_QUESTIONS.filter((iq) => iq.subjectId === sub.id);

    const chaptersWithNotes = new Set(subNotes.map((n) => n.chapterId)).size;
    const chaptersWithQuestions = new Set(subQuestions.map((q) => q.chapterId)).size;
    const chaptersWithAssignments = new Set(subAssignments.map((a) => a.chapterId)).size;
    const chaptersWithImportant = new Set(subImportant.map((iq) => iq.chapterId)).size;

    const totalChapters = sub.totalChapters || Math.max(subChapters.length, 1);
    const verifiedSourceCount = subNotes.reduce((acc, curr) => acc + curr.sourceReferences.length, 0);
    const pendingReviewCount = subNotes.filter((n) => n.status === 'needs_review' || n.status === 'draft').length;

    // Identify which chapters from verified list are missing published notes
    const publishedChapterIds = new Set(subNotes.filter((n) => n.status === 'verified').map((n) => n.chapterId));
    const missingChapters = subChapters
      .filter((c) => !publishedChapterIds.has(c.id))
      .map((c) => `Ch ${c.number}: ${c.title}`);

    // If total curriculum chapters exceeds current detailed chapters, indicate remaining
    if (sub.totalChapters > subChapters.length) {
      missingChapters.push(`+ ${sub.totalChapters - subChapters.length} remaining syllabus chapters queued in pipeline`);
    }

    // Honest mathematical completion calculation (never fake 100%)
    const rawRatio = (chaptersWithNotes * 0.4 + chaptersWithQuestions * 0.3 + chaptersWithAssignments * 0.2 + chaptersWithImportant * 0.1) / totalChapters;
    const completionPercent = Math.min(Math.round(rawRatio * 100), 100);

    return {
      grade: sub.grade,
      subjectId: sub.id,
      subjectName: sub.name,
      stream: sub.stream,
      totalChapters,
      chaptersWithNotes,
      chaptersWithSolutions: chaptersWithQuestions,
      chaptersWithAssignments,
      chaptersWithImportantQ: chaptersWithImportant,
      totalQuestions: subQuestions.length,
      verifiedSourceCount,
      pendingReviewCount,
      missingChapters,
      // The content is bundled into the build; no live synchronization timestamp exists.
      lastUpdated: null,
      completionPercent,
    };
  });
}

export function getCoverageByGrade(grade: GradeId) {
  return getContentCoverageSummary().filter((item) => item.grade === grade);
}
