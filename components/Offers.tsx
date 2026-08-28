import { Check } from "lucide-react";
import Link from "next/link";
import { offers } from "@/lib/site";
import styles from "./Offers.module.css";

export default function Offers() {
  return (
    <section id="offers" className={`container ${styles.offers}`}>
      <span className="kicker">Two ways to start</span>
      <h2 className={styles.heading}>Pick the one that matches where you are.</h2>

      <div className={styles.grid}>
        {offers.map((offer) => (
          <article key={offer.id} className={`card ${styles.card}`}>
            <div className={styles.cardHead}>
              <span className={styles.eyebrow}>{offer.eyebrow}</span>
              <div className={styles.priceRow}>
                <span className={styles.price}>{offer.price}</span>
                <h3 className={styles.name}>{offer.name}</h3>
              </div>
              <p className={styles.forWhom}>{offer.forWhom}</p>
            </div>

            <p className={styles.description}>{offer.description}</p>

            <div className="hr" />

            <ul className={styles.features}>
              {offer.features.map((feature) => (
                <li key={feature}>
                  <Check size={16} aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <Link
              href={{ pathname: "/contact", query: { service: offer.id } }}
              className="btn btn-primary btn-block"
            >
              {offer.cta}
            </Link>
          </article>
        ))}
      </div>

      <p className={styles.note}>
        Not sure which one fits? <Link href="/contact">Tell us about your site</Link> and
        we&rsquo;ll point you to the right one.
      </p>
    </section>
  );
}
