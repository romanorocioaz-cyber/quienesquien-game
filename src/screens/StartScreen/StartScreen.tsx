import { Header } from "../../components/Header/Header";
import { PrimaryButton } from "../../components/PrimaryButton/PrimaryButton";
import styles from "./StartScreen.module.css";

interface StartScreenProps {
  onStart: () => void;
}

const gameFacts = [
  { value: "10", label: "desafíos" },
  { value: "3", label: "opciones" },
  { value: "100", label: "puntos" },
] as const;

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className={styles.page}>
      <Header />

      <main className={styles.main} id="main-content">
        <section className={styles.hero} aria-labelledby="start-title">
          <div className={styles.content}>
            <p className={styles.eyebrow}>
              <span aria-hidden="true">✦</span>
            </p>

            <h1 className={styles.title} id="start-title">
              ¿QUIén es <span>QUIén?</span>
            </h1>

            <p className={styles.description}>
              Si alguna vez señalaste un componente diciendo "esa ventanita",
              este juego es para vos.
            </p>

            <ul className={styles.facts} aria-label="Características de la partida">
              {gameFacts.map((fact) => (
                <li key={fact.label}>
                  <strong>{fact.value}</strong>
                  <span>{fact.label}</span>
                </li>
              ))}
            </ul>

            <div className={styles.action}>
              <PrimaryButton onClick={onStart}>
                Comenzar
                <span className={styles.arrow} aria-hidden="true">
                  →
                </span>
              </PrimaryButton>
              <p />
            </div>

          </div>

          <div className={styles.visual} aria-hidden="true">
            <span className={styles.sparkle}>✦</span>
            <div className={styles.previewCard}>
              <div className={styles.previewTop}>
                <div>
                  <span>Desafío</span>
                  <strong>01 / 10</strong>
                </div>
                <span className={styles.previewBadge}>Principiante</span>
              </div>

              <div className={styles.componentPreview}>
                <div className={styles.interfaceBar}>
                  <i />
                  <i />
                  <i />
                </div>
                <div className={styles.interfaceBody}>
                  <div className={styles.interfaceLines}>
                    <i />
                    <i />
                  </div>
                  <div className={styles.mystery}>?</div>
                </div>
              </div>

              <p className={styles.previewQuestion}>
                ¿Qué componente es este?
              </p>

              <div className={styles.previewOptions}>
                <i />
                <i />
                <i />
              </div>
            </div>
            <span className={styles.scoreBubble}>
              <strong>+10</strong>
              <small>puntos</small>
            </span>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <p>Aprendé UI sin sufrir un PDF de 200 páginas</p>
      </footer>
    </div>
  );
}
