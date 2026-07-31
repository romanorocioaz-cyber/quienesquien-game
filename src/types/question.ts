export type Difficulty = "beginner" | "intermediate" | "advanced";

export type QuestionOptions = readonly [string, string, string];

export interface Question {
  id: string;
  componentName: string;
  image: string;
  imageAlt: string;
  options: QuestionOptions;
  correctAnswer: string;
  explanation: string;
  functionality: string;
  usageExample: string;
  category: string;
  difficulty: Difficulty;
}

export interface AnswerRecord {
  questionId: string;
  selectedAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
}
