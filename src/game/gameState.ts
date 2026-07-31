import type { AnswerRecord, Question } from "../types/question";

export const POINTS_PER_CORRECT_ANSWER = 10;

export type QuestionStatus =
  | {
      status: "awaiting-answer";
    }
  | {
      status: "answered";
      selectedAnswer: string;
      isCorrect: boolean;
    };

export type GameState =
  | {
      screen: "start";
    }
  | {
      screen: "playing";
      questions: readonly Question[];
      currentIndex: number;
      questionStatus: QuestionStatus;
      answers: readonly AnswerRecord[];
    }
  | {
      screen: "finished";
      answers: readonly AnswerRecord[];
    };

export type PlayingGameState = Extract<GameState, { screen: "playing" }>;

export type GameAction =
  | {
      type: "START_GAME";
      questions: readonly Question[];
    }
  | {
      type: "SELECT_ANSWER";
      answer: string;
    }
  | {
      type: "NEXT_QUESTION";
    };

export function getCorrectAnswerCount(
  answers: readonly AnswerRecord[],
): number {
  return answers.filter((answer) => answer.isCorrect).length;
}

export function calculateScore(answers: readonly AnswerRecord[]): number {
  return getCorrectAnswerCount(answers) * POINTS_PER_CORRECT_ANSWER;
}

