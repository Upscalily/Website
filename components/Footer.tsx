import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.top}`}>
        <div className={styles.brandCol}>
          <Link href="/" aria-label="Upscalily — home">
            <span className={styles.mark}>
              <Image
                src="/images/logo-wordmark.png"
                alt="Upscalily"
                width={248}
                height={88}
              />
            </span>
          </Link>
          <p className={styles.tagline}>{site.tagline}</p>
        </div>

        <nav aria-label="Site">
          <h2 className={styles.heading}>Site</h2>
          <ul className={styles.list}>
            <li>
              <Link href="/#offers">Offers</Link>
            </li>
            <li>
              <Link href="/#process">Process</Link>
            </li>
            <li>
              <Link href="/#work">Work</Link>
            </li>
            <li>
              <Link href="/#faq">FAQ</Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className={styles.heading}>Get in touch</h2>
          <ul className={styles.list}>
            <li>
              <Link href="/contact">Start a project</Link>
            </li>
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li className={`text-muted ${styles.location}`}>
              United States — expanding to the UK &amp; Australia
            </li>
          </ul>
        </div>
      </div>

      <div className="hr" />

      <div className={`container ${styles.bottom}`}>
        <span>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </span>
        <div className={styles.bottomLinks}>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </div>
      </div>
    </footer>
  );
}
