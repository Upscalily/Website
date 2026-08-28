import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Start a Project",
  description:
    "Tell Upscalily about your practice — whether you need a new website or a redesign of the one you have.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <section className={`container ${styles.hero}`}>
        <h1 className={styles.heading}>Start a project</h1>
        <p className={styles.sub}>
          Tell us about your practice and what you need. We&rsquo;ll reply directly — no forms
          that disappear into a queue.
        </p>
      </section>

      <section className={`container ${styles.formSection}`}>
        <ContactForm />
      </section>
    </>
  );
}
