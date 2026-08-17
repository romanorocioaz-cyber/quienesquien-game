import type { RefObject } from "react";
import type { Question } from "../../types/question";
import styles from "./FeedbackPanel.module.css";

interface FeedbackPanelProps {
  question: Question;
  isCorrect: boolean;
  panelRef: RefObject<HTMLElement | null>;
}

export function FeedbackPanel({
  question,
  isCorrect,
  panelRef,
}: FeedbackPanelProps) {
  return (
    <section
      className={styles.panel}
      data-result={isCorrect ? "correct" : "incorrect"}
      aria-labelledby="feedback-title"
      ref={panelRef}
      tabIndex={-1}
    >
      <div className={styles.heading}>
        <span className={styles.icon} aria-hidden="true">
          {isCorrect ? "✓" : "×"}
        </span>
        <div>
          <p>{isCorrect ? "¡Muy bien!" : "Casi, sigamos aprendiendo"}</p>
          <h2 id="feedback-title">
            La respuesta correcta es{" "}
            <strong>{question.correctAnswer}</strong>
          </h2>
        </div>
      </div>

      <p className={styles.explanation}>{question.explanation}</p>

      <div className={styles.learningDetails}>
        <article>
          <span className={styles.detailIcon} aria-hidden="true">
            ?
          </span>
          <div>
            <h3>¿Para qué sirve y cuándo se usa?</h3>
            <p>{question.functionality}</p>
          </div>
        </article>

        <article>
          <span className={styles.detailIcon} aria-hidden="true">
            ↗
          </span>
          <div>
            <h3>Ejemplo de uso</h3>
            <p>{question.usageExample}</p>
          </div>
        </article>
      </div>

      <div className={styles.mobileLearningDetails}>
        <details>
          <summary>
            <span className={styles.detailIcon} aria-hidden="true">
              ?
            </span>
            <span>¿Para qué sirve y cuándo se usa?</span>
          </summary>
          <p>{question.functionality}</p>
        </details>

        <details>
          <summary>
            <span className={styles.detailIcon} aria-hidden="true">
              ↗
            </span>
            <span>Ejemplo de uso</span>
          </summary>
          <p>{question.usageExample}</p>
        </details>
      </div>
    </section>
  );
}
