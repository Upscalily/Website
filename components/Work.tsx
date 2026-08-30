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
  href: string;
};

const workItems: WorkItem[] = [
  {
    title: "Swati Kulkarni",
    description: "HR advisory & career counselling",
    image: "/images/work/swati-kulkarni.jpg",
    href: "https://www.swatikulkarni.pro",
  },
];

export default function Work() {
  const placeholders = Array.from({ length: 3 - workItems.length });

  return (
    <section id="work" className={`container ${styles.work}`}>
      <div className={styles.head}>
        <span className="kicker">Selected work</span>
        <h2 className={styles.heading}>Recent projects.</h2>
        <p className={styles.body}>
          A few sites we&apos;ve shipped so far, with more launching soon. Get in touch and be one
          of the next.
        </p>
      </div>

      <div className={styles.frames}>
        {workItems.map((item) => (
          <Link
            key={item.title}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.piece}
          >
            <figure className="plate">
              <Image src={item.image} alt={item.title} width={640} height={480} />
              <figcaption>
                {item.title}
                <br />
                {item.description}
              </figcaption>
            </figure>
          </Link>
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
