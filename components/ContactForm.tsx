"use client";

import { useEffect, useState, type FormEvent } from "react";
import { site, web3FormsAccessKey } from "@/lib/site";
import styles from "./ContactForm.module.css";

const SERVICE_OPTIONS = [
  { id: "new-website", label: "New website — $500" },
  { id: "redesign", label: "Redesign — $350" },
  { id: "not-sure", label: "Not sure" },
] as const;

type ServiceId = (typeof SERVICE_OPTIONS)[number]["id"];

type FormState = {
  name: string;
  email: string;
  practice: string;
  website: string;
  service: ServiceId;
  message: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidService(value: string | null): value is ServiceId {
  return SERVICE_OPTIONS.some((option) => option.id === value);
}

export default function ContactForm() {
  const [values, setValues] = useState<FormState>({
    name: "",
    email: "",
    practice: "",
    website: "",
    service: "not-sure",
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    const requestedService = new URLSearchParams(window.location.search).get("service");
    if (isValidService(requestedService)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from the URL query string, unavailable during SSR/static prerendering
      setValues((prev) => ({ ...prev, service: requestedService }));
    }
  }, []);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  function validate(current: FormState): Errors {
    const next: Errors = {};
    if (current.name.trim().length < 2) {
      next.name = "Enter your name.";
    }
    if (!EMAIL_RE.test(current.email.trim())) {
      next.email = "Enter a valid email address.";
    }
    if (current.message.trim().length < 10) {
      next.message = "Tell us a little more about your practice and what you need.";
    }
    return next;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const serviceLabel =
      SERVICE_OPTIONS.find((option) => option.id === values.service)?.label ?? "Not sure";

    setSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3FormsAccessKey,
          subject: `New project inquiry — ${serviceLabel}`,
          from_name: site.name,
          name: values.name,
          email: values.email,
          practice: values.practice || undefined,
          current_website: values.website || undefined,
          interested_in: serviceLabel,
          message: values.message,
        }),
      });

      const result = await response.json();

      if (!result.success) {
        throw new Error(result.message || "Something went wrong. Please try again.");
      }

      setSubmitted(true);
    } catch {
      setSubmitError(
        "We couldn't send that. Please try again, or email us directly."
      );
    } finally {
      setSubmitting(false);
    }
  }

  function handleReset() {
    setValues({
      name: "",
      email: "",
      practice: "",
      website: "",
      service: "not-sure",
      message: "",
    });
    setErrors({});
    setSubmitted(false);
    setSubmitError(null);
  }

  if (submitted) {
    return (
      <div className={styles.success} role="status">
        <h2>Message sent</h2>
        <p>
          Thanks for reaching out — we&rsquo;ll reply directly to {values.email || "your email"}{" "}
          shortly.
        </p>
        <p>
          Prefer to write directly?{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
        <button type="button" className={`btn btn-secondary ${styles.resetBtn}`} onClick={handleReset}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.row}>
        <div className="field">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            className="input"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name && (
            <p id="name-error" className="field-error">
              {errors.name}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            className="input"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && (
            <p id="email-error" className="field-error">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className={styles.row}>
        <div className="field">
          <label htmlFor="practice">Practice name (optional)</label>
          <input
            id="practice"
            className="input"
            type="text"
            value={values.practice}
            onChange={(e) => update("practice", e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="website">Current website (if you have one)</label>
          <input
            id="website"
            className="input"
            type="text"
            placeholder="yourpractice.com"
            value={values.website}
            onChange={(e) => update("website", e.target.value)}
          />
        </div>
      </div>

      <div className="field">
        <label id="service-label">What are you looking for?</label>
        <div className="seg" role="radiogroup" aria-labelledby="service-label">
          {SERVICE_OPTIONS.map((option) => (
            <label className="seg-opt" key={option.id}>
              <input
                type="radio"
                name="service"
                checked={values.service === option.id}
                onChange={() => update("service", option.id)}
              />
              {option.label}
            </label>
          ))}
        </div>
      </div>

      <div className="field">
        <label htmlFor="message">What&rsquo;s going on?</label>
        <textarea
          id="message"
          className="input"
          rows={5}
          placeholder="A bit about your practice, and what's not working with your website today."
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message && (
          <p id="message-error" className="field-error">
            {errors.message}
          </p>
        )}
      </div>

      {submitError && (
        <p className="field-error" role="alert">
          {submitError}
        </p>
      )}

      <div className={styles.submitRow}>
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? "Sending…" : "Send message"}
        </button>
        <p className={styles.fallback}>
          Prefer to write directly?{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </div>
    </form>
  );
}
