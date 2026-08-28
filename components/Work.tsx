import Link from "next/link";
import Image from "next/image";
import styles from "./Work.module.css";

// Real projects go here as they launch — { title, description, href, image }.
// Until then the section renders as clearly-labelled empty plates rather
// than inventing case studies.
type WorkItem = {
  title: string;
  description: string;
  image: string;
};

const workItems: WorkItem[] = [];

export default function Work() {
  const placeholders = Array.from({ length: 3 - workItems.length });

  return (
    <section id="work" className={`container ${styles.work}`}>
      <div className={styles.head}>
        <span className="kicker">Selected work</span>
        <h2 className={styles.heading}>Recent projects will live here.</h2>
        <p className={styles.body}>
          This section is reserved for practice websites as they launch. Check back soon — or get
          in touch and be one of the first.
        </p>
      </div>

      <div className={styles.frames}>
        {workItems.map((item) => (
          <figure key={item.title} className="plate">
            <Image src={item.image} alt={item.title} width={640} height={480} />
            <figcaption>{item.title}</figcaption>
          </figure>
        ))}
        {placeholders.map((_, i) => (
          <div key={i} className={styles.frame} aria-hidden="true">
            <span className={styles.frameLabel}>Coming soon</span>
          </div>
        ))}
      </div>

      <p className={styles.foot}>
        <Link href="/contact" className="btn btn-ghost">
          Get in touch
        </Link>
      </p>
    </section>
  );
}
