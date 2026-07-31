import styles from "./AnswerOption.module.css";

export type AnswerOptionState = "default" | "correct" | "incorrect";

interface AnswerOptionProps {
  label: string;
  optionIndex: number;
  isSelected: boolean;
  answerState: AnswerOptionState;
  disabled: boolean;
  onSelect: (answer: string) => void;
}

const optionLetters = ["A", "B", "C"] as const;

export function AnswerOption({
  label,
  optionIndex,
  isSelected,
  answerState,
  disabled,
  onSelect,
}: AnswerOptionProps) {
  const stateLabel =
    answerState === "correct"
      ? "Respuesta correcta"
      : answerState === "incorrect"
        ? "Tu respuesta es incorrecta"
        : undefined;

  return (
    <button
      className={styles.option}
      type="button"
      data-state={answerState}
      aria-pressed={isSelected}
      disabled={disabled}
      onClick={() => onSelect(label)}
    >
      <span className={styles.letter} aria-hidden="true">
        {optionLetters[optionIndex]}
      </span>
      <span>{label}</span>
      <span className={styles.selection}>
        <span aria-hidden="true">
          {answerState === "correct"
            ? "✓"
            : answerState === "incorrect"
              ? "×"
              : ""}
        </span>
        {stateLabel ? <span className={styles.srOnly}>{stateLabel}</span> : null}
      </span>
    </button>
  );
}
