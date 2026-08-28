import Button from "./Button";
import styles from "./FinalCta.module.css";

export default function FinalCta() {
  return (
    <section className={styles.cta}>
      <div className="container">
        <h2 className={styles.heading}>Let&rsquo;s build the website your practice deserves.</h2>
        <p className={styles.sub}>
          Tell us about your practice — you&rsquo;ll hear back directly, no account managers in
          between.
        </p>
        <Button href="/contact" variant="primary">
          Start a project
        </Button>
      </div>
    </section>
  );
}
