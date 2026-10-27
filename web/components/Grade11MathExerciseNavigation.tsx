import Link from 'next/link';
import {
  GRADE11_MATH_TEXTBOOK_EXERCISES,
  getGrade11MathExerciseHref,
} from '../../shared/data/grade11MathTextbookStructure';

interface Grade11MathExerciseNavigationProps {
  chapterNumber: number;
  currentExerciseId: string;
}

export function Grade11MathExerciseNavigation({
  chapterNumber,
  currentExerciseId,
}: Grade11MathExerciseNavigationProps) {
  const chapterExercises = GRADE11_MATH_TEXTBOOK_EXERCISES.filter(
    (exercise) => exercise.chapterNumber === chapterNumber && exercise.dedicatedPage,
  );

  return (
    <nav aria-label="Chapter exercises" className="rounded-2xl border border-[#E5E5EA] bg-white p-5">
      <h2 className="font-bold text-[#1D1D1F]">Chapter exercises</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {chapterExercises.map((exercise) => {
          const href = getGrade11MathExerciseHref(exercise.exerciseId);
          const isCurrentExercise = exercise.exerciseId === currentExerciseId;
          if (!href) throw new Error(`Missing canonical URL for ${exercise.title}.`);

          return (
            <Link
              key={exercise.exerciseId}
              href={href}
              aria-current={isCurrentExercise ? 'page' : undefined}
              className={`rounded-full border px-3 py-1.5 text-sm font-medium transition-colors ${
                isCurrentExercise
                  ? 'border-[#0071E3] bg-[#0071E3] text-white'
                  : 'border-[#E5E5EA] text-[#0071E3] hover:bg-[#F5F5F7]'
              }`}
            >
              {exercise.title}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
