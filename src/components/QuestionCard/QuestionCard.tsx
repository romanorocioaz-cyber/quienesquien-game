import type { ReactNode, RefObject } from "react";
import type { QuestionStatus } from "../../game/gameState";
import type { Question } from "../../types/question";
import {
  AnswerOption,
  type AnswerOptionState,
} from "../AnswerOption/AnswerOption";
import styles from "./QuestionCard.module.css";

interface QuestionCardProps {
  question: Question;
  questionStatus: QuestionStatus;
  headingRef: RefObject<HTMLHeadingElement | null>;
  onAnswer: (answer: string) => void;
  feedback?: ReactNode;
}

export function QuestionCard({
  question,
  questionStatus,
  headingRef,
  onAnswer,
  feedback,
}: QuestionCardProps) {
  const hasAnswered = questionStatus.status === "answered";
  const selectedAnswer = hasAnswered
    ? questionStatus.selectedAnswer
    : undefined;

  const getAnswerState = (option: string): AnswerOptionState => {
    if (!hasAnswered) {
      return "default";
    }

    if (option === question.correctAnswer) {
      return "correct";
    }

    return option === selectedAnswer ? "incorrect" : "default";
  };

  return (
    <article className={styles.card} aria-labelledby="question-title">
      <div
        className={styles.imageFrame}
        data-content={feedback ? "feedback" : "image"}
      >
        {feedback ?? <img src={question.image} alt={question.imageAlt} />}
      </div>

      <div className={styles.content}>
        <p className={styles.prompt}>
          {hasAnswered ? "Revisá tu respuesta" : "Observá la imagen"}
        </p>
        <h1 id="question-title" ref={headingRef} tabIndex={-1}>
          ¿Qué componente es este?
        </h1>

        <fieldset className={styles.options} aria-describedby="answer-status">
          <legend>Seleccioná una respuesta</legend>
          {question.options.map((option, optionIndex) => (
            <AnswerOption
              key={option}
              label={option}
              optionIndex={optionIndex}
              isSelected={selectedAnswer === option}
              answerState={getAnswerState(option)}
              disabled={hasAnswered}
              onSelect={onAnswer}
            />
          ))}
        </fieldset>

        <p
          className={styles.answerStatus}
          id="answer-status"
          role="status"
          aria-live="polite"
        >
          {!hasAnswered
            ? "Elegí una de las tres opciones para continuar."
            : questionStatus.isCorrect
              ? `Respuesta correcta. ${question.correctAnswer} es la opción correcta.`
              : `Respuesta incorrecta. La opción correcta es ${question.correctAnswer}.`}
        </p>
      </div>
    </article>
  );
}
