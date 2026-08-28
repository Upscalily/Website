import { processSteps } from "@/lib/site";
import styles from "./Process.module.css";

export default function Process() {
  return (
    <section id="process" className={styles.process}>
      <div className="container">
        <span className="kicker">How it works</span>
        <h2 className={styles.heading}>Three steps, one to two calls.</h2>

        <div className={styles.cols}>
          {processSteps.map((step) => (
            <div key={step.number} className={styles.step}>
              <span className={styles.number}>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
