export interface KeyTerm {
  term: string;
  definition: string;
}

export interface Theorem {
  name: string;
  statement: string;
}

export interface WorkedExample {
  problem: string;
  steps: string[];
  solution: string;
}

export interface Question {
  id: string;
  type: 'multiple-choice' | 'short-answer';
  question: string;
  options?: string[];
  correctAnswer: string;
  keywords?: string[];
  explanation: string;
}

export interface Lesson {
  objectives: string[];
  keyTerms: KeyTerm[];
  theorems: Theorem[];
  workedExamples: WorkedExample[];
}

export interface Section {
  id: string;
  sectionNumber: string;
  sectionTitle: string;
  lesson: Lesson;
  quiz: Question[];
}

export interface Chapter {
  id: string;
  number: number;
  title: string;
  sections: Section[];
  unitTest: Question[];
}

export interface SectionProgress {
  score: number;
  total: number;
  percent: number;
  completedAt: string;
}

export type ProgressMap = Record<string, SectionProgress>;
