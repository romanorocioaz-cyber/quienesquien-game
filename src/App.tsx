import { useReducer } from "react";
import { questions } from "./data/questions";
import {
  gameReducer,
  initialGameState,
} from "./game/gameReducer";
import { prepareGame } from "./game/prepareGame";
import { GameScreen } from "./screens/GameScreen/GameScreen";
import { ResultsScreen } from "./screens/ResultsScreen/ResultsScreen";
import { StartScreen } from "./screens/StartScreen/StartScreen";

export function App() {
  const [gameState, dispatch] = useReducer(gameReducer, initialGameState);

  const startNewGame = () => {
    dispatch({
      type: "START_GAME",
      questions: prepareGame(questions),
    });
  };

  if (gameState.screen === "start") {
    return <StartScreen onStart={startNewGame} />;
  }

  if (gameState.screen === "finished") {
    return (
      <ResultsScreen
        answers={gameState.answers}
        onRestart={startNewGame}
      />
    );
  }

  return (
    <GameScreen
      gameState={gameState}
      onAnswer={(answer) =>
        dispatch({
          type: "SELECT_ANSWER",
          answer,
        })
      }
      onNext={() => dispatch({ type: "NEXT_QUESTION" })}
    />
  );
}
