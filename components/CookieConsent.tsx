"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import Link from "next/link";
import styles from "./CookieConsent.module.css";

const GA_MEASUREMENT_ID = "G-YGTPZWD4FB";
const CONSENT_KEY = "upscalily-cookie-consent";

type Consent = "accepted" | "declined";

function readStoredConsent(): Consent | null {
  const value = window.localStorage.getItem(CONSENT_KEY);
  return value === "accepted" || value === "declined" ? value : null;
}

type ConsentState = { consent: Consent | null; ready: boolean };

export default function CookieConsent() {
  const [{ consent, ready }, setState] = useState<ConsentState>({
    consent: null,
    ready: false,
  });

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from localStorage, unavailable during SSR/static prerendering
    setState({ consent: readStoredConsent(), ready: true });
  }, []);

  function choose(value: Consent) {
    window.localStorage.setItem(CONSENT_KEY, value);
    setState({ consent: value, ready: true });
  }

  return (
    <>
      {consent === "accepted" && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_MEASUREMENT_ID}');
            `}
          </Script>
        </>
      )}

      {ready && consent === null && (
        <div className={styles.banner} role="dialog" aria-live="polite" aria-label="Cookie consent">
          <div className={styles.text}>
            <p>
              We use Google Analytics to see how visitors use this site. It only runs if you
              accept. See our{" "}
              <Link href="/privacy">privacy policy</Link> for details.
            </p>
          </div>
          <div className={styles.actions}>
            <button type="button" className="btn btn-ghost" onClick={() => choose("declined")}>
              Decline
            </button>
            <button type="button" className="btn btn-primary" onClick={() => choose("accepted")}>
              Accept
            </button>
          </div>
        </div>
      )}
    </>
  );
}
