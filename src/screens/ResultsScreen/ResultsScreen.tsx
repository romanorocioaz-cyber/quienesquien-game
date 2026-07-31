import { useEffect, useRef, type CSSProperties } from "react";
import { Header } from "../../components/Header/Header";
import { PrimaryButton } from "../../components/PrimaryButton/PrimaryButton";
import {
  calculateScore,
  getCorrectAnswerCount,
} from "../../game/gameState";
import type { AnswerRecord } from "../../types/question";
import styles from "./ResultsScreen.module.css";

interface ResultsScreenProps {
  answers: readonly AnswerRecord[];
  onRestart: () => void;
}

function getFinalMessage(correctAnswers: number, totalQuestions: number) {
  const successRate = correctAnswers / totalQuestions;

  if (successRate === 1) {
    return {
      title: "¡Dominaste este desafío!",
      description:
        "Reconociste todos los componentes. Tu mirada para las interfaces está cada vez más entrenada.",
    };
  }

  if (successRate >= 0.8) {
    return {
      title: "¡Excelente trabajo!",
      description:
        "Ya reconocés la mayoría de los componentes. Un nuevo intento puede llevarte al puntaje perfecto.",
    };
  }

  if (successRate >= 0.5) {
    return {
      title: "¡Vas por muy buen camino!",
      description:
        "Cada respuesta sumó una nueva pista para comprender mejor cómo se construyen las interfaces.",
    };
  }

  return {
    title: "Cada intento te hace avanzar",
    description:
      "Ahora conocés más componentes que al comenzar. Volvé a jugar para reforzar lo aprendido.",
  };
}

export function ResultsScreen({
  answers,
  onRestart,
}: ResultsScreenProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const totalQuestions = answers.length;
  const correctAnswers = getCorrectAnswerCount(answers);
  const incorrectAnswers = totalQuestions - correctAnswers;
  const score = calculateScore(answers);
  const finalMessage = getFinalMessage(correctAnswers, totalQuestions);
  const scoreStyle = {
    "--score-progress": `${score * 3.6}deg`,
  } as CSSProperties;

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <div className={styles.page}>
      <Header />

      <main className={styles.main} aria-labelledby="results-title">
        <section className={styles.card}>
          <div className={styles.celebration} aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>

          <p className={styles.eyebrow}>Partida completada</p>
          <h1 id="results-title" ref={headingRef} tabIndex={-1}>
            ¡Desafío completado!
          </h1>

          <div
            className={styles.score}
            style={scoreStyle}
            aria-label={`${score} de 100 puntos`}
          >
            <div>
              <span>Tu puntaje</span>
              <strong>{score}</strong>
              <small>de 100</small>
            </div>
          </div>

          <dl className={styles.summary}>
            <div className={styles.correct}>
              <dt>
                <span aria-hidden="true">✓</span>
                Correctas
              </dt>
              <dd>{correctAnswers}</dd>
            </div>
            <div className={styles.incorrect}>
              <dt>
                <span aria-hidden="true">×</span>
                Incorrectas
              </dt>
              <dd>{incorrectAnswers}</dd>
            </div>
          </dl>

          <div className={styles.message}>
            <h2>{finalMessage.title}</h2>
            <p>{finalMessage.description}</p>
          </div>

          <PrimaryButton onClick={onRestart}>
            Volver a jugar
            <span aria-hidden="true">↻</span>
          </PrimaryButton>
        </section>
      </main>
    </div>
  );
}

