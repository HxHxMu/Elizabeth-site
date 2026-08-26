"use client";

import React, { useState } from "react";
import styles from "./FreeMeditation.module.css";
import { isValidEmail } from "../lib/utils";

type FormState = "idle" | "loading" | "success" | "error";
interface FreeMeditationProps { onSuccess?: () => void; }

export default function FreeMeditation({ onSuccess }: FreeMeditationProps) {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [formState, setFormState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); setAttemptedSubmit(true);
    const isNameValid = firstName.trim().length > 0;
    const isEmailValid = isValidEmail(email.trim());
    const isConsentValid = consent;
    if (!isNameValid || !isEmailValid || !isConsentValid) {
      if (!isNameValid) setErrorMessage("Please enter your name.");
      else if (!isEmailValid) setErrorMessage("Please enter a valid email address.");
      else setErrorMessage("Please agree to receive the meditation emails.");
      setFormState("error"); return;
    }
    setFormState("loading"); setErrorMessage("");
    try {
      const res = await fetch("/api/meditation", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ firstName: firstName.trim(), email: email.trim() }) });
      if (!res.ok) throw new Error("Failed");
      if (onSuccess) { onSuccess(); return; }
      setFormState("success"); setSuccessMessage("You’re in — your first meditation email is on its way.");
      setFirstName(""); setEmail(""); setConsent(false); setAttemptedSubmit(false);
    } catch { setFormState("error"); setErrorMessage("Something went wrong. Please try again."); }
  };

  const isNameInvalid = attemptedSubmit && firstName.trim().length === 0;
  const isEmailInvalid = attemptedSubmit && !isValidEmail(email.trim());
  const isConsentInvalid = attemptedSubmit && !consent;

  return (
    <section className={`section ${styles.freeSection}`} id="free-meditation">
      <div className={`container ${styles.freeGrid}`}>
        <div className={styles.copyStack}>
          <p className="eyebrow">A gentle place to begin</p>
          <h2>A Gentle Place to Begin</h2>
          <p className="body-copy">If you’re new to meditation, or simply ready to return to a consistent practice, this free 11-day journey is a beautiful place to start.</p>
          <p className="body-copy">Each morning you’ll receive:</p>
          <ul className={styles.microList}>
            <li>A guided meditation, approximately 10 minutes</li>
            <li>A simple breath, mantra, or reflection</li>
            <li>A personal note from Elizabeth to help you stay connected to your practice</li>
          </ul>
          <p className="body-copy" style={{ fontStyle: "italic", color: "var(--ea-ink)" }}>No pressure.<br />No perfection.<br />Just one breath, one day at a time.</p>
        </div>
        <form className={styles.formCard} onSubmit={handleSubmit} noValidate data-state={formState} aria-label="Free 11-day meditation signup">
          <h3>Receive the 11-day meditation</h3>
          <div className={styles.field}>
            <label htmlFor="first-name">Name</label>
            <input id="first-name" name="first-name" value={firstName} onChange={(e) => setFirstName(e.target.value)} className={isNameInvalid ? styles.isInvalid : ""} autoComplete="given-name" required aria-invalid={isNameInvalid} disabled={formState === "loading"} placeholder="Your name" />
          </div>
          <div className={styles.field}>
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={isEmailInvalid ? styles.isInvalid : ""} autoComplete="email" required aria-invalid={isEmailInvalid} disabled={formState === "loading"} placeholder="you@email.com" />
          </div>
          <label className={`${styles.checkboxRow} ${isConsentInvalid ? styles.checkboxInvalid : ""}`}>
            <input type="checkbox" id="freeConsentCheckbox" name="freeConsentCheckbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className={isConsentInvalid ? styles.isInvalid : ""} required disabled={formState === "loading"} aria-invalid={isConsentInvalid} />
            <span>I agree to receive the free 11-day meditation sequence and occasional emails from Elizabeth Andrews. I understand I can unsubscribe at any time.</span>
          </label>
          {isConsentInvalid && <p className={styles.checkboxError} role="alert">Please agree to receive the meditation emails to continue.</p>}
          <p className={`${styles.formMessage} ${formState === "error" ? styles.isError : formState === "success" ? styles.isSuccess : formState === "loading" ? styles.isLoading : ""}`} role="status" aria-live="polite">
            {formState === "loading" && "Preparing your first meditation email…"}
            {formState === "success" && successMessage}
            {formState === "error" && errorMessage}
          </p>
          <button className="button button-primary" type="submit" disabled={formState === "loading"}>{formState === "loading" ? "Sending…" : "Begin Your Free 11-Day Meditation"}</button>
          <p className="small">You’ll receive the 11-day sequence by email. Unsubscribe anytime.</p>
        </form>
      </div>
    </section>
  );
}
