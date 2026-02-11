
export interface NervousPart {
  id: string;
  name: string;
  description: string;
  notes: string;
  curiosity: string;
  color: string;
}

export interface NervousDisease {
  id: string;
  name: string;
  type: 'fisica' | 'mentale';
  shortDescription: string;
  neurologicalDamage: string;
  icon: string;
}

export interface Flashcard {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export enum AppSection {
  EXPLORE = 'explore',
  FLASHCARDS = 'flashcards',
  QUIZ = 'quiz'
}
