"use client";

import React, { useState } from "react";
import styles from "./Modal.module.css";
import { isValidEmail } from "../lib/utils";

interface AuraApplicationFormProps {
  onCancel: () => void;
  onSuccess?: () => void;
}

type FormState = "idle" | "loading" | "success" | "error";

export default function AuraApplicationForm({ onCancel, onSuccess }: AuraApplicationFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [bringing, setBringing] = useState("");
  const [seeking, setSeeking] = useState("");
  const [experience, setExperience] = useState("");
  const [commitDaily, setCommitDaily] = useState(false);
  const [commitWindow, setCommitWindow] = useState(false);
  const [anythingElse, setAnythingElse] = useState("");
  const [notTherapy, setNotTherapy] = useState(false);
  const [reviewBeforePayment, setReviewBeforePayment] = useState(false);
  const [boundaries, setBoundaries] = useState(false);

  const [formState, setFormState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAttemptedSubmit(true);

    const isNameValid = name.trim().length > 0;
    const isEmailValid = isValidEmail(email.trim());
    const isPhoneValid = phone.trim().length > 0;
    const isLocationValid = location.trim().length > 0;
    const isBringingValid = bringing.trim().length > 0;
    const isSeekingValid = seeking.trim().length > 0;
    const isExperienceValid = experience.trim().length > 0;

    if (!isNameValid || !isEmailValid || !isPhoneValid || !isLocationValid || !isBringingValid || !isSeekingValid || !isExperienceValid || !commitDaily || !commitWindow || !notTherapy || !reviewBeforePayment || !boundaries) {
      if (!isNameValid) setErrorMessage("Please enter your name.");
      else if (!isEmailValid) setErrorMessage("Please enter a valid email address.");
      else if (!isPhoneValid) setErrorMessage("Please enter your phone number.");
      else if (!isLocationValid) setErrorMessage("Please share your location.");
      else if (!isBringingValid) setErrorMessage("Please share what is bringing you to Aura Reset now.");
      else if (!isSeekingValid) setErrorMessage("Please share what kind of support you are seeking.");
      else if (!isExperienceValid) setErrorMessage("Please share your prior experience with practice.");
      else if (!commitDaily) setErrorMessage("Please confirm your daily practice commitment.");
      else if (!commitWindow) setErrorMessage("Please confirm you can complete four sessions within the window.");
      else if (!notTherapy) setErrorMessage("Please acknowledge the practice vs therapy distinction.");
      else if (!reviewBeforePayment) setErrorMessage("Please acknowledge the review-before-payment process.");
      else if (!boundaries) setErrorMessage("Please acknowledge the container boundaries.");
      setFormState("error");
      return;
    }

    setFormState("loading");
    setErrorMessage("");
    try {
      const response = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          location: location.trim(),
          pattern: bringing.trim(),
          experience: experience.trim(),
          whyNow: seeking.trim(),
          anythingElse: anythingElse.trim(),
          agreements: { commitDaily, commitWindow, notTherapy, reviewBeforePayment, boundaries },
        }),
      });
      if (!response.ok) throw new Error("Failed");
      if (onSuccess) { onSuccess(); return; }
      setFormState("success");
    } catch {
      setFormState("error");
      setErrorMessage("The application did not submit. Please try again.");
    }
  };

  const isInvalid = (cond: boolean) => attemptedSubmit && cond;

  if (formState === "success") {
    return (
      <div className={styles.modalSuccessState}>
        <div className={styles.successIcon}>✓</div>
        <h3>Thank you for sharing</h3>
        <p>Elizabeth reads each application with care. If the timing and format feel aligned, you’ll be invited to a conversation. No further action is needed right now.</p>
        <button className="button button-aura" onClick={onCancel}>Return to site</button>
      </div>
    );
  }

  return (
    <div>
      <h2 id="auraModalTitle">Apply for Aura Reset</h2>
      <p className={styles.modalIntro} id="auraModalIntro">Aura Reset is a private 40-day container ($1,500 USD) with a clear beginning and ending. Before payment, you’ll have a conversation with Elizabeth to sense whether the timing and format feel aligned.</p>
      <form className={styles.modalForm} onSubmit={handleSubmit} noValidate data-state={formState}>
        <div className={styles.field}><label htmlFor="appName">Name</label><input id="appName" name="appName" type="text" value={name} onChange={(e) => setName(e.target.value)} className={isInvalid(name.trim().length === 0) ? styles.isInvalid : ""} autoComplete="name" required aria-invalid={isInvalid(name.trim().length === 0)} disabled={formState === "loading"} /></div>
        <div className={styles.field}><label htmlFor="appEmail">Email</label><input id="appEmail" name="appEmail" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={isInvalid(!isValidEmail(email.trim())) ? styles.isInvalid : ""} autoComplete="email" required aria-invalid={isInvalid(!isValidEmail(email.trim()))} disabled={formState === "loading"} /></div>
        <div className={styles.field}><label htmlFor="appPhone">Phone</label><input id="appPhone" name="appPhone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className={isInvalid(phone.trim().length === 0) ? styles.isInvalid : ""} autoComplete="tel" required aria-invalid={isInvalid(phone.trim().length === 0)} disabled={formState === "loading"} /></div>
        <div className={styles.field}><label htmlFor="appLocation">Location (City, Country)</label><input id="appLocation" name="appLocation" type="text" value={location} onChange={(e) => setLocation(e.target.value)} className={isInvalid(location.trim().length === 0) ? styles.isInvalid : ""} required aria-invalid={isInvalid(location.trim().length === 0)} disabled={formState === "loading"} /></div>
        <div className={styles.field}><label htmlFor="appBringing">What is bringing you to Aura Reset now?</label><textarea id="appBringing" name="appBringing" rows={3} value={bringing} onChange={(e) => setBringing(e.target.value)} className={isInvalid(bringing.trim().length === 0) ? styles.isInvalid : ""} required aria-invalid={isInvalid(bringing.trim().length === 0)} disabled={formState === "loading"} /></div>
        <div className={styles.field}><label htmlFor="appSeeking">What kind of support or practice are you seeking?</label><textarea id="appSeeking" name="appSeeking" rows={3} value={seeking} onChange={(e) => setSeeking(e.target.value)} className={isInvalid(seeking.trim().length === 0) ? styles.isInvalid : ""} required aria-invalid={isInvalid(seeking.trim().length === 0)} disabled={formState === "loading"} /></div>
        <div className={styles.field}><label htmlFor="appExperience">Prior experience with yoga, meditation, therapy, breathwork, or inner work</label><textarea id="appExperience" name="appExperience" rows={3} value={experience} onChange={(e) => setExperience(e.target.value)} className={isInvalid(experience.trim().length === 0) ? styles.isInvalid : ""} required aria-invalid={isInvalid(experience.trim().length === 0)} disabled={formState === "loading"} /></div>
        <div className={styles.field}>
          <label>During the container</label>
          <div className={styles.checkboxRow}><input type="checkbox" id="commitDailyCheckbox" checked={commitDaily} onChange={(e) => setCommitDaily(e.target.checked)} required disabled={formState === "loading"} /><label htmlFor="commitDailyCheckbox">I can commit to a consistent daily practice during the container.</label></div>
          <div className={styles.checkboxRow}><input type="checkbox" id="commitWindowCheckbox" checked={commitWindow} onChange={(e) => setCommitWindow(e.target.checked)} required disabled={formState === "loading"} /><label htmlFor="commitWindowCheckbox">I can complete four private sessions within the agreed window.</label></div>
        </div>
        <div className={styles.field}><label htmlFor="appAnythingElse">Anything Elizabeth should know before reviewing your application?</label><textarea id="appAnythingElse" name="appAnythingElse" rows={3} value={anythingElse} onChange={(e) => setAnythingElse(e.target.value)} disabled={formState === "loading"} placeholder="Optional" /></div>
        <fieldset className={styles.boundaryFieldset}>
          <legend>Before you submit</legend>
          <div className={styles.checkboxRow}><input type="checkbox" id="notTherapyCheckbox" checked={notTherapy} onChange={(e) => setNotTherapy(e.target.checked)} required disabled={formState === "loading"} /><label htmlFor="notTherapyCheckbox">I understand Aura Reset is a Kundalini Yoga and meditation practice container, not therapy, medical care, diagnosis, treatment, or crisis support.</label></div>
          <div className={styles.checkboxRow}><input type="checkbox" id="reviewBeforePaymentCheckbox" checked={reviewBeforePayment} onChange={(e) => setReviewBeforePayment(e.target.checked)} required disabled={formState === "loading"} /><label htmlFor="reviewBeforePaymentCheckbox">I understand Aura Reset is reviewed before payment and may not be the right fit for every applicant.</label></div>
          <div className={styles.checkboxRow}><input type="checkbox" id="boundariesCheckbox" checked={boundaries} onChange={(e) => setBoundaries(e.target.checked)} required disabled={formState === "loading"} /><label htmlFor="boundariesCheckbox">I understand the container has clear boundaries, scheduling expectations, and completion terms.</label></div>
        </fieldset>
        <p className={`${styles.formMessage} ${formState === "error" ? styles.isError : ""}`} role="status" aria-live="polite">{formState === "error" && errorMessage}{formState === "loading" && "Submitting your application…"}</p>
        <div className={styles.modalActions}><button className="button button-aura" type="submit" disabled={formState === "loading"}>{formState === "loading" ? "Submitting…" : "Submit Application"}</button><button className="button button-secondary modal-cancel" type="button" onClick={onCancel} disabled={formState === "loading"}>Cancel</button></div>
      </form>
    </div>
  );
}
