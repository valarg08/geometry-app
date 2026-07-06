import { Question } from '../models/curriculum.model';

export function validateAnswer(question: Question, userAnswer: string): boolean {
  const trimmed = userAnswer.trim();
  if (!trimmed) return false;

  if (question.type === 'multiple-choice') {
    return trimmed === question.correctAnswer.trim();
  }

  const lower = trimmed.toLowerCase();
  const exactMatch = lower.includes(question.correctAnswer.toLowerCase());
  if (exactMatch) return true;

  if (question.keywords?.length) {
    const matched = question.keywords.filter(kw =>
      lower.includes(kw.toLowerCase())
    ).length;
    return matched >= Math.ceil(question.keywords.length * 0.6);
  }

  return false;
}
