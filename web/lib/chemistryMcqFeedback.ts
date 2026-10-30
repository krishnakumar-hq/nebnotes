export type ChemistryMcqOutcome = 'unanswered' | 'correct' | 'incorrect' | 'ambiguous';
export type ChemistryMcqOptionTone = 'neutral' | 'selected' | 'correct' | 'incorrect';

export function getChemistryMcqOutcome(
  checked: boolean,
  selected: number | undefined,
  correctAnswers: readonly number[] | null,
): ChemistryMcqOutcome {
  if (!checked || selected === undefined) return 'unanswered';
  if (correctAnswers === null || correctAnswers.length === 0) return 'ambiguous';
  return correctAnswers.includes(selected) ? 'correct' : 'incorrect';
}

export function getChemistryMcqOptionTone(
  checked: boolean,
  selected: boolean,
  isCorrect: boolean,
  hasUniqueAnswer = true,
): ChemistryMcqOptionTone {
  if (!checked) return selected ? 'selected' : 'neutral';
  if (!hasUniqueAnswer) return 'neutral';
  if (isCorrect) return 'correct';
  if (selected) return 'incorrect';
  return 'neutral';
}
