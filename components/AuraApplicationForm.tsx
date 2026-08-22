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
  const [pattern, setPattern] = useState("");
  const [experience, setExperience] = useState("");
  const [whyNow, setWhyNow] = useState("");
  
  // Checkboxes
  const [commitDaily, setCommitDaily] = useState(false);
  const [notTherapy, setNotTherapy] = useState(false);
  const [paymentUpfront, setPaymentUpfront] = useState(false);
  const [completeWithin60Days, setCompleteWithin60Days] = useState(false);

  const [formState, setFormState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAttemptedSubmit(true);

    // Validation
    const isNameValid = name.trim().length > 0;
    const isEmailValid = isValidEmail(email.trim());
    const isPhoneValid = phone.trim().length > 0;
    const isLocationValid = location.trim().length > 0;
    const isPatternValid = pattern.trim().length > 0;
    const isExperienceValid = experience.trim().length > 0;
    const isWhyNowValid = whyNow.trim().length > 0;
    
    const isCheckboxesValid = commitDaily && notTherapy && paymentUpfront && completeWithin60Days;

    if (
      !isNameValid || 
      !isEmailValid || 
      !isPhoneValid || 
      !isLocationValid || 
      !isPatternValid || 
      !isExperienceValid || 
      !isWhyNowValid || 
      !isCheckboxesValid
    ) {
      if (!isNameValid) setErrorMessage("Name is required.");
      else if (!isEmailValid) setErrorMessage("Please enter a valid email address.");
      else if (!isPhoneValid) setErrorMessage("Phone is required.");
      else if (!isLocationValid) setErrorMessage("Location is required.");
      else if (!isPatternValid) setErrorMessage("Please detail the pattern you wish to work with.");
      else if (!isExperienceValid) setErrorMessage("Please describe your prior inner work experience.");
      else if (!isWhyNowValid) setErrorMessage("Please answer why you want to enter the container now.");
      else if (!commitDaily) setErrorMessage("Daily practice commitment is required.");
      else if (!notTherapy) setErrorMessage("Aura Reset rules acknowledgement is required.");
      else if (!paymentUpfront) setErrorMessage("Upfront payment acknowledgement is required.");
      else if (!completeWithin60Days) setErrorMessage("Refund and extension policy agreement is required.");
      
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
          pattern: pattern.trim(),
          experience: experience.trim(),
          whyNow: whyNow.trim(),
          agreements: {
            commitDaily,
            notTherapy,
            paymentUpfront,
            completeWithin60Days,
          }
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to submit");
      }

      if (onSuccess) {
        onSuccess();
        return;
      }
      setFormState("success");
    } catch (err) {
      setFormState("error");
      setErrorMessage("The application did not submit. Please try again.");
    }
  };

  const isNameInvalid = attemptedSubmit && name.trim().length === 0;
  const isEmailInvalid = attemptedSubmit && !isValidEmail(email.trim());
  const isPhoneInvalid = attemptedSubmit && phone.trim().length === 0;
  const isLocationInvalid = attemptedSubmit && location.trim().length === 0;
  const isPatternInvalid = attemptedSubmit && pattern.trim().length === 0;
  const isExperienceInvalid = attemptedSubmit && experience.trim().length === 0;
  const isWhyNowInvalid = attemptedSubmit && whyNow.trim().length === 0;

  const isCommitDailyInvalid = attemptedSubmit && !commitDaily;
  const isNotTherapyInvalid = attemptedSubmit && !notTherapy;
  const isPaymentUpfrontInvalid = attemptedSubmit && !paymentUpfront;
  const isCompleteWithin60DaysInvalid = attemptedSubmit && !completeWithin60Days;

  if (formState === "success") {
    return (
      <div className={styles.modalSuccessState}>
        <div className={styles.successIcon}>✓</div>
        <h3>Application Submitted</h3>
        <p>
          Thank you. Elizabeth reviews each application personally to ensure the container is aligned. If it is a good fit, you will receive next steps to schedule an approval call.
        </p>
        <button className="button button-aura" onClick={onCancel}>
          Back to Site
        </button>
      </div>
    );
  }

  return (
    <div>
      <h2 id="auraModalTitle">Apply for Aura Reset</h2>
      <p className={styles.modalIntro} id="auraModalIntro">
        Aura Reset is a private 40-day container ($1,500 USD) with a clear beginning and ending. Before payment, you’ll have a conversation with Elizabeth to sense whether the timing and format feel aligned. Please share a little about yourself below.
      </p>
      
      <form 
        className={styles.modalForm} 
        onSubmit={handleSubmit}
        noValidate
        data-state={formState}
      >
        <div className={styles.field}>
          <label htmlFor="appName">Name</label>
          <input 
            id="appName" 
            name="appName" 
            type="text" 
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={isNameInvalid ? styles.isInvalid : ""}
            autoComplete="name" 
            required 
            aria-invalid={isNameInvalid}
            disabled={formState === "loading"}
          />
        </div>
        
        <div className={styles.field}>
          <label htmlFor="appEmail">Email</label>
          <input 
            id="appEmail" 
            name="appEmail" 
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
        
        <div className={styles.field}>
          <label htmlFor="appPhone">Phone</label>
          <input 
            id="appPhone" 
            name="appPhone" 
            type="tel" 
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={isPhoneInvalid ? styles.isInvalid : ""}
            autoComplete="tel" 
            required 
            aria-invalid={isPhoneInvalid}
            disabled={formState === "loading"}
          />
        </div>
        
        <div className={styles.field}>
          <label htmlFor="appLocation">Location (City, Country)</label>
          <input 
            id="appLocation" 
            name="appLocation" 
            type="text" 
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className={isLocationInvalid ? styles.isInvalid : ""}
            required 
            aria-invalid={isLocationInvalid}
            disabled={formState === "loading"}
          />
        </div>
        
        <div className={styles.field}>
          <label htmlFor="appPattern">What is the main pattern or block you want to work with?</label>
          <textarea 
            id="appPattern" 
            name="appPattern" 
            rows={3} 
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
            className={isPatternInvalid ? styles.isInvalid : ""}
            required 
            aria-invalid={isPatternInvalid}
            disabled={formState === "loading"}
          />
        </div>
        
        <div className={styles.field}>
          <label htmlFor="appExperience">Prior experience with yoga, meditation, therapy, or inner work</label>
          <textarea 
            id="appExperience" 
            name="appExperience" 
            rows={3} 
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
            className={isExperienceInvalid ? styles.isInvalid : ""}
            required 
            aria-invalid={isExperienceInvalid}
            disabled={formState === "loading"}
          />
        </div>
        
        <div className={styles.field}>
          <label htmlFor="appWhyNow">Why are you ready for this container now?</label>
          <textarea 
            id="appWhyNow" 
            name="appWhyNow" 
            rows={3} 
            value={whyNow}
            onChange={(e) => setWhyNow(e.target.value)}
            className={isWhyNowInvalid ? styles.isInvalid : ""}
            required 
            aria-invalid={isWhyNowInvalid}
            disabled={formState === "loading"}
          />
        </div>
        
        <fieldset className={styles.boundaryFieldset}>
          <legend>Container Agreements</legend>
          <p className={styles.fieldsetIntro}>Please confirm your commitment to the structural rules of the container:</p>
          
          <div className={styles.checkboxRow}>
            <input 
              type="checkbox" 
              id="commitDailyCheckbox" 
              name="commitDailyCheckbox" 
              checked={commitDaily}
              onChange={(e) => setCommitDaily(e.target.checked)}
              className={isCommitDailyInvalid ? styles.isInvalid : ""}
              required 
              disabled={formState === "loading"}
            />
            <label htmlFor="commitDailyCheckbox">I can commit to 20 minutes of daily practice.</label>
          </div>
          
          <div className={styles.checkboxRow}>
            <input 
              type="checkbox" 
              id="notTherapyCheckbox" 
              name="notTherapyCheckbox" 
              checked={notTherapy}
              onChange={(e) => setNotTherapy(e.target.checked)}
              className={isNotTherapyInvalid ? styles.isInvalid : ""}
              required 
              disabled={formState === "loading"}
            />
            <label htmlFor="notTherapyCheckbox">
              I understand that Aura Reset is a Kundalini Yoga and meditation practice container, not therapy, medical care, diagnosis, treatment, or crisis support.
            </label>
          </div>
          
          <div className={styles.checkboxRow}>
            <input 
              type="checkbox" 
              id="paymentUpfrontCheckbox" 
              name="paymentUpfrontCheckbox" 
              checked={paymentUpfront}
              onChange={(e) => setPaymentUpfront(e.target.checked)}
              className={isPaymentUpfrontInvalid ? styles.isInvalid : ""}
              required 
              disabled={formState === "loading"}
            />
            <label htmlFor="paymentUpfrontCheckbox">
              I understand that Aura Reset is $1,500 USD, paid in full, with no payment plans, no refunds, and no extensions.
            </label>
          </div>
          
          <div className={styles.checkboxRow}>
            <input 
              type="checkbox" 
              id="completeWithin60DaysCheckbox" 
              name="completeWithin60DaysCheckbox" 
              checked={completeWithin60Days}
              onChange={(e) => setCompleteWithin60Days(e.target.checked)}
              className={isCompleteWithin60DaysInvalid ? styles.isInvalid : ""}
              required 
              disabled={formState === "loading"}
            />
            <label htmlFor="completeWithin60DaysCheckbox">
              I understand that all four private sessions must be completed within 60 calendar days from payment, and unused sessions expire after that period.
            </label>
          </div>
        </fieldset>

        <p className={`${styles.formMessage} ${
          formState === "loading" ? styles.isLoading :
          formState === "error" ? styles.isError : ""
        }`} role="status" aria-live="polite">
          {formState === "loading" && "Submitting your private client application…"}
          {formState === "error" && errorMessage}
        </p>
        
        <div className={styles.modalActions}>
          <button 
            className="button button-aura" 
            type="submit" 
            disabled={formState === "loading"}
          >
            {formState === "loading" ? "Submitting…" : "Submit Application"}
          </button>
          <button 
            className="button button-secondary modal-cancel" 
            type="button" 
            onClick={onCancel}
            disabled={formState === "loading"}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
