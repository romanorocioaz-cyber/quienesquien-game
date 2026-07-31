import type { GameAction, GameState } from "./gameState";

export const initialGameState: GameState = {
  screen: "start",
};

export function gameReducer(
  state: GameState,
  action: GameAction,
): GameState {
  switch (action.type) {
    case "START_GAME":
      if (action.questions.length === 0) {
        return state;
      }

      return {
        screen: "playing",
        questions: action.questions,
        currentIndex: 0,
        questionStatus: {
          status: "awaiting-answer",
        },
        answers: [],
      };

    case "SELECT_ANSWER": {
      if (
        state.screen !== "playing" ||
        state.questionStatus.status === "answered"
      ) {
        return state;
      }

      const currentQuestion = state.questions[state.currentIndex];

      if (!currentQuestion.options.includes(action.answer)) {
        return state;
      }

      const isCorrect = action.answer === currentQuestion.correctAnswer;
      const answerRecord = {
        questionId: currentQuestion.id,
        selectedAnswer: action.answer,
        correctAnswer: currentQuestion.correctAnswer,
        isCorrect,
      };

      return {
        ...state,
        questionStatus: {
          status: "answered",
          selectedAnswer: action.answer,
          isCorrect,
        },
        answers: [...state.answers, answerRecord],
      };
    }

    case "NEXT_QUESTION": {
      if (
        state.screen !== "playing" ||
        state.questionStatus.status !== "answered"
      ) {
        return state;
      }

      const nextIndex = state.currentIndex + 1;

      if (nextIndex >= state.questions.length) {
        return {
          screen: "finished",
          answers: state.answers,
        };
      }

      return {
        ...state,
        currentIndex: nextIndex,
        questionStatus: {
          status: "awaiting-answer",
        },
      };
    }
  }
}

