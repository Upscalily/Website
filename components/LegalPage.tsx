import type { ReactNode } from "react";
import styles from "./LegalPage.module.css";

export default function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <section className={`container ${styles.page}`}>
      <h1 className={styles.heading}>{title}</h1>
      <p className={styles.updated}>Last updated {updated}</p>
      <div className={styles.body}>{children}</div>
    </section>
  );
}
