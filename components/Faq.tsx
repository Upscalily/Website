import { ChevronDown } from "lucide-react";
import { faqs } from "@/lib/site";
import styles from "./Faq.module.css";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function Faq() {
  return (
    <section id="faq" className={`container ${styles.faq}`}>
      <span className="kicker">Questions</span>
      <h2 className={styles.heading}>Before you get in touch.</h2>

      <div className={styles.list}>
        {faqs.map((faq) => (
          <details key={faq.question} className={styles.item}>
            <summary className={styles.summary}>
              {faq.question}
              <ChevronDown size={18} aria-hidden="true" />
            </summary>
            <p className={styles.answer}>{faq.answer}</p>
          </details>
        ))}
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </section>
  );
}
