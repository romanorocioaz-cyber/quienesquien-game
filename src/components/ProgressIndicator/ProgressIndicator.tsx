import styles from "./ProgressIndicator.module.css";

interface ProgressIndicatorProps {
  current: number;
  total: number;
  score: number;
}

export function ProgressIndicator({
  current,
  total,
  score,
}: ProgressIndicatorProps) {
  const progressPercentage = (current / total) * 100;

  return (
    <section className={styles.progress} aria-label="Progreso de la partida">
      <div className={styles.labels}>
        <p>
          Pregunta <strong>{current}</strong> de {total}
        </p>
        <p>
          <strong>{score}</strong> puntos
        </p>
      </div>

      <div
        className={styles.track}
        role="progressbar"
        aria-label={`Pregunta ${current} de ${total}`}
        aria-valuemin={1}
        aria-valuemax={total}
        aria-valuenow={current}
      >
        <span style={{ width: `${progressPercentage}%` }} />
      </div>
    </section>
  );
}

