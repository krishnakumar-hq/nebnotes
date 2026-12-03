import { MCQ_ANSWER_KEY_MAP } from '../../../shared/data/mcqAnswerKeyMap';

export interface McqValidationResult {
  isCorrect: boolean;
  correctOption: string | null;
  verificationSource: 'server_registry' | 'unverified_client';
}

/**
 * Validates an MCQ submission against the server-side answer key registry.
 * Never trusts a client-supplied `isCorrect` value.
 */
export function validateMcqAttemptServer(
  questionId: string,
  selectedOption: string
): McqValidationResult {
  const normalizedQid = questionId.trim();
  const normalizedSelected = selectedOption.trim().toLowerCase();
  const accepted = MCQ_ANSWER_KEY_MAP[normalizedQid];

  if (!accepted || accepted.length === 0) {
    return {
      isCorrect: false,
      correctOption: null,
      verificationSource: 'unverified_client',
    };
  }

  const normalizedAccepted = accepted.map((a) => String(a).trim().toLowerCase());
  const isCorrect = normalizedAccepted.includes(normalizedSelected);
  return {
    isCorrect,
    correctOption: normalizedAccepted[0] ?? null,
    verificationSource: 'server_registry',
  };
}
