import Button from "./Button";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={`container ${styles.hero}`}>
      <span className="kicker">Websites for therapists, counsellors &amp; private practitioners</span>
      <h1 className={styles.headline}>
        <span className={styles.line}>A website that feels</span>
        <span className={styles.line}>like a good first session.</span>
      </h1>
      <p className={styles.sub}>
        Upscalily designs new websites and redesigns outdated ones for therapists, counsellors,
        psychologists and private practitioners — built around how people actually choose someone
        to see.
      </p>
      <div className={styles.actions}>
        <Button href="/contact" variant="primary">
          Start a project
        </Button>
        <Button href="/#offers" variant="ghost">
          See the two ways to start
        </Button>
      </div>
      <p className={styles.for}>
        <span>Therapists</span>
        <span>Counsellors</span>
        <span>Psychologists</span>
        <span>Psychotherapists</span>
        <span>Private practitioners</span>
      </p>
    </section>
  );
}
