import styles from "./Header.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.brand} aria-label="¿QUIén es QUIén?">
        <span className={styles.mark} aria-hidden="true">
          UI
        </span>
        <span className={styles.name}>¿QUIén es QUIén?</span>
      </div>

      <p className={styles.tagline}>Aprendé diseño jugando</p>
    </header>
  );
}
