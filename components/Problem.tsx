import styles from "./Problem.module.css";

export default function Problem() {
  return (
    <section className={`container ${styles.problem}`}>
      <span className="kicker">Where are you starting from?</span>
      <h2 className={styles.heading}>Every practice is in one of two places.</h2>
      <div className={styles.cols}>
        <div className={styles.col}>
          <h3>No website yet</h3>
          <p>Clients search for you and find nothing — or find someone else instead.</p>
        </div>
        <div className={styles.col}>
          <h3>Website already live</h3>
          <p>
            It&rsquo;s outdated, hard to use on a phone, or doesn&rsquo;t look like the practice
            you&rsquo;ve built.
          </p>
        </div>
      </div>
      <p className={styles.note}>Either way, there&rsquo;s a clear next step below.</p>
    </section>
  );
}
