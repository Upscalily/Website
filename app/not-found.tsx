import type { Metadata } from "next";
import Button from "@/components/Button";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className={`container ${styles.page}`}>
      <span className={`kicker ${styles.kicker}`}>404</span>
      <h1 className={styles.heading}>This page didn&rsquo;t make it to launch.</h1>
      <p className={styles.sub}>
        The page you&rsquo;re looking for doesn&rsquo;t exist, or has moved. Let&rsquo;s get you
        back on track.
      </p>
      <div className={styles.actions}>
        <Button href="/" variant="primary">
          Back to home
        </Button>
        <Button href="/contact" variant="secondary">
          Contact us
        </Button>
      </div>
    </section>
  );
}
