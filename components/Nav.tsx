"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/lib/site";
import styles from "./Nav.module.css";

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.nav}>
      <div className={`container ${styles.bar}`}>
        <Link href="/" className={styles.brand} aria-label="Upscalily — home">
          <span className={styles.mark}>
            <Image
              src="/images/logo-wordmark.png"
              alt="Upscalily"
              width={248}
              height={88}
            />
          </span>
        </Link>

        <nav aria-label="Primary">
          <ul className={styles.links}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link href="/contact" className={`btn btn-primary ${styles.cta}`}>
          Start a project
        </Link>

        <button
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="mobile-nav-panel"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      <div
        id="mobile-nav-panel"
        className={`${styles.panel} ${open ? styles.panelOpen : ""}`}
      >
        <div className={`container ${styles.panelInner}`}>
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className={`btn btn-primary btn-block ${styles.panelCta}`}
            onClick={() => setOpen(false)}
          >
            Start a project
          </Link>
        </div>
      </div>
    </header>
  );
}
