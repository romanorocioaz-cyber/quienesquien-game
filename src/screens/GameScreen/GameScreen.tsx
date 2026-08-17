import { useEffect, useRef } from "react";
import { FeedbackPanel } from "../../components/FeedbackPanel/FeedbackPanel";
import { Header } from "../../components/Header/Header";
import { PrimaryButton } from "../../components/PrimaryButton/PrimaryButton";
import { ProgressIndicator } from "../../components/ProgressIndicator/ProgressIndicator";
import { QuestionCard } from "../../components/QuestionCard/QuestionCard";
import {
  calculateScore,
  type PlayingGameState,
} from "../../game/gameState";
import styles from "./GameScreen.module.css";

interface GameScreenProps {
  gameState: PlayingGameState;
  onAnswer: (answer: string) => void;
  onNext: () => void;
}

export function GameScreen({
  gameState,
  onAnswer,
  onNext,
}: GameScreenProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const feedbackRef = useRef<HTMLElement>(null);
  const currentQuestion = gameState.questions[gameState.currentIndex];
  const hasAnswered = gameState.questionStatus.status === "answered";
  const isLastQuestion =
    gameState.currentIndex === gameState.questions.length - 1;

  useEffect(() => {
    headingRef.current?.focus();
  }, [gameState.currentIndex]);

  useEffect(() => {
    if (gameState.questionStatus.status === "answered") {
      feedbackRef.current?.focus();
    }
  }, [gameState.questionStatus.status]);

  return (
    <div className={styles.page}>
      <Header />

      <main className={styles.main}>
        <ProgressIndicator
          current={gameState.currentIndex + 1}
          total={gameState.questions.length}
          score={calculateScore(gameState.answers)}
        />

        <QuestionCard
          question={currentQuestion}
          questionStatus={gameState.questionStatus}
          headingRef={headingRef}
          onAnswer={onAnswer}
          feedback={
            gameState.questionStatus.status === "answered" ? (
              <FeedbackPanel
                question={currentQuestion}
                isCorrect={gameState.questionStatus.isCorrect}
                panelRef={feedbackRef}
              />
            ) : undefined
          }
        />

        <div className={styles.nextAction}>
          <PrimaryButton disabled={!hasAnswered} onClick={onNext}>
            {isLastQuestion ? "Finalizar partida" : "Siguiente pregunta"}
            <span aria-hidden="true">→</span>
          </PrimaryButton>
        </div>
      </main>
    </div>
  );
}
