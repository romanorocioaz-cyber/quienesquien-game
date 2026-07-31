import type { Question, QuestionOptions } from "../types/question";
import { shuffle, type RandomSource } from "../utils/shuffle";

function shuffleOptions(
  options: QuestionOptions,
  random: RandomSource,
): QuestionOptions {
  const shuffledOptions = shuffle(options, random);

  return [shuffledOptions[0], shuffledOptions[1], shuffledOptions[2]];
}

export function prepareGame(
  sourceQuestions: readonly Question[],
  random: RandomSource = Math.random,
): Question[] {
  return shuffle(sourceQuestions, random).map((question) => ({
    ...question,
    options: shuffleOptions(question.options, random),
  }));
}

