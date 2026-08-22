"use client";

import React, { useState } from "react";
import styles from "./FreeMeditation.module.css";
import { isValidEmail } from "../lib/utils";

type FormState = "idle" | "loading" | "success" | "error";

interface FreeMeditationProps {
  onSuccess?: () => void;
}

export default function FreeMeditation({ onSuccess }: FreeMeditationProps) {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [formState, setFormState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAttemptedSubmit(true);

    const isNameValid = firstName.trim().length > 0;
    const isEmailValid = isValidEmail(email.trim());
    const isConsentValid = consent;

    if (!isNameValid || !isEmailValid || !isConsentValid) {
      if (!isNameValid) {
        setErrorMessage("Please enter your first name.");
      } else if (!isEmailValid) {
        setErrorMessage("Please enter a valid email address.");
      } else {
        setErrorMessage("You must agree to the email subscription terms to start.");
      }
      setFormState("error");
      return;
    }

    setFormState("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/meditation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firstName: firstName.trim(), email: email.trim() }),
      });

      if (!response.ok) {
        throw new Error("Failed to submit");
      }

      if (onSuccess) {
        onSuccess();
        return;
      }

      setFormState("success");
      setSuccessMessage("You are in. Your first meditation email is on its way.");
      // Reset form
      setFirstName("");
      setEmail("");
      setConsent(false);
      setAttemptedSubmit(false);
    } catch (err) {
      setFormState("error");
      setErrorMessage("Something went wrong. Please try again.");
    }
  };

  const isNameInvalid = attemptedSubmit && firstName.trim().length === 0;
  const isEmailInvalid = attemptedSubmit && !isValidEmail(email.trim());
  const isConsentInvalid = attemptedSubmit && !consent;

  return (
    <section className={`section ${styles.freeSection}`} id="free-meditation">
      <div className={`container ${styles.freeGrid} panel`}>
        <div className={styles.copyStack}>
          <p className="eyebrow hero-eyebrow">A gentle place to begin</p>
          <h2>A Gentle Place to Begin</h2>
          <p className="body-copy">
            If you’re new to meditation, or simply ready to return to a consistent practice, this free 11-day journey is a beautiful place to start.
          </p>
          <p className="body-copy">Each morning you’ll receive:</p>
          <ul className={styles.microList}>
            <li>A guided meditation, approximately 10 minutes</li>
            <li>A simple breath, mantra, or reflection</li>
            <li>A personal note from Elizabeth to help you stay connected to your practice</li>
          </ul>
          <p className="body-copy">
            No pressure.<br />
            No perfection.<br />
            Just one breath, one day at a time.
          </p>
        </div>
        
        <form 
          className={styles.formCard} 
          onSubmit={handleSubmit}
          noValidate
          data-state={formState}
        >
          <h3>Receive the 11-day meditation</h3>
          
          <div className={styles.field}>
            <label htmlFor="first-name">First name</label>
            <input 
              id="first-name" 
              name="first-name" 
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className={isNameInvalid ? styles.isInvalid : ""}
              autoComplete="given-name" 
              required 
              aria-invalid={isNameInvalid}
              disabled={formState === "loading"}
            />
          </div>
          
          <div className={styles.field}>
            <label htmlFor="email">Email</label>
            <input 
              id="email" 
              name="email" 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={isEmailInvalid ? styles.isInvalid : ""}
              autoComplete="email" 
              required 
              aria-invalid={isEmailInvalid}
              disabled={formState === "loading"}
            />
          </div>
          
          <div className={styles.checkboxRow}>
            <input 
              type="checkbox" 
              id="freeConsentCheckbox" 
              name="freeConsentCheckbox" 
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className={isConsentInvalid ? styles.isInvalid : ""}
              required 
              disabled={formState === "loading"}
            />
            <label htmlFor="freeConsentCheckbox">
              I agree to receive the free 11-day meditation sequence and occasional emails from Elizabeth Andrews / Gian Nihal. I understand I can unsubscribe at any time.
            </label>
          </div>
          
          <p className={`${styles.formMessage} ${
            formState === "loading" ? styles.isLoading :
            formState === "success" ? styles.isSuccess :
            formState === "error" ? styles.isError : ""
          }`} role="status" aria-live="polite">
            {formState === "loading" && "Preparing your first meditation email…"}
            {formState === "success" && successMessage}
            {formState === "error" && errorMessage}
          </p>
          
          <button 
            className="button button-primary" 
            type="submit" 
            disabled={formState === "loading"}
          >
            {formState === "loading" ? "Sending…" : "Begin Your Free 11-Day Meditation"}
          </button>
          
          <p className="small">You&apos;ll receive the 11-day sequence by email. Unsubscribe anytime.</p>
        </form>
      </div>
    </section>
  );
}
