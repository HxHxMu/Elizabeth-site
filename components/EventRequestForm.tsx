"use client";

import React, { useState } from "react";
import styles from "./Modal.module.css";
import { isValidEmail } from "../lib/utils";

interface EventRequestFormProps {
  onCancel: () => void;
  onSuccess?: () => void;
}

type FormState = "idle" | "loading" | "success" | "error";

export default function EventRequestForm({ onCancel, onSuccess }: EventRequestFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [eventType, setEventType] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [attendees, setAttendees] = useState("");
  const [budget, setBudget] = useState("");
  const [length, setLength] = useState("");
  const [description, setDescription] = useState("");
  
  // Checkboxes
  const [travelRequired, setTravelRequired] = useState(false);
  const [consent, setConsent] = useState(false);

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
    const isEventTypeValid = eventType.length > 0;
    const isDateValid = date.length > 0;
    const isLocationValid = location.trim().length > 0;
    const isAttendeesValid = attendees.trim().length > 0 && Number(attendees) > 0;
    const isBudgetValid = budget.trim().length > 0;
    const isLengthValid = length.length > 0;
    const isDescriptionValid = description.trim().length > 0;
    
    const isConsentValid = consent;

    if (
      !isNameValid || 
      !isEmailValid || 
      !isPhoneValid || 
      !isEventTypeValid || 
      !isDateValid || 
      !isLocationValid || 
      !isAttendeesValid || 
      !isBudgetValid || 
      !isLengthValid || 
      !isDescriptionValid || 
      !isConsentValid
    ) {
      if (!isNameValid) setErrorMessage("Name is required.");
      else if (!isEmailValid) setErrorMessage("Please enter a valid email address.");
      else if (!isPhoneValid) setErrorMessage("Phone is required.");
      else if (!isEventTypeValid) setErrorMessage("Please select an event type.");
      else if (!isDateValid) setErrorMessage("Date is required.");
      else if (!isLocationValid) setErrorMessage("Location is required.");
      else if (!isAttendeesValid) setErrorMessage("Expected attendance count is required.");
      else if (!isBudgetValid) setErrorMessage("Proposed budget is required to evaluate event requests.");
      else if (!isLengthValid) setErrorMessage("Please choose session duration.");
      else if (!isDescriptionValid) setErrorMessage("Please outline what you want Elizabeth to lead.");
      else if (!isConsentValid) setErrorMessage("You must agree to the booking review policy to submit.");
      
      setFormState("error");
      return;
    }

    setFormState("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/event", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          eventType,
          date,
          location: location.trim(),
          attendees: Number(attendees),
          budget: budget.trim(),
          length,
          description: description.trim(),
          travelRequired,
          consent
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
      setErrorMessage("The request did not submit. Please try again.");
    }
  };

  const isNameInvalid = attemptedSubmit && name.trim().length === 0;
  const isEmailInvalid = attemptedSubmit && !isValidEmail(email.trim());
  const isPhoneInvalid = attemptedSubmit && phone.trim().length === 0;
  const isEventTypeInvalid = attemptedSubmit && eventType.length === 0;
  const isDateInvalid = attemptedSubmit && date.length === 0;
  const isLocationInvalid = attemptedSubmit && location.trim().length === 0;
  const isAttendeesInvalid = attemptedSubmit && (attendees.trim().length === 0 || Number(attendees) <= 0);
  const isBudgetInvalid = attemptedSubmit && budget.trim().length === 0;
  const isLengthInvalid = attemptedSubmit && length.length === 0;
  const isDescriptionInvalid = attemptedSubmit && description.trim().length === 0;
  
  const isConsentInvalid = attemptedSubmit && !consent;

  if (formState === "success") {
    return (
      <div className={styles.modalSuccessState}>
        <div className={styles.successIcon}>✓</div>
        <h3>Request Received</h3>
        <p>
          Thank you for your event request. Elizabeth reviews group and ceremony requests separately from private client applications and will get back to you with rates and availability.
        </p>
        <button className="button button-aura" onClick={onCancel}>
          Back to Site
        </button>
      </div>
    );
  }

  return (
    <div>
      <h2 id="eventModalTitle">Submit an Event Request</h2>
      <p className={styles.modalIntro} id="eventModalIntro">
        Invite Elizabeth to guide a group, retreat, private gathering, or ceremonial practice space. These requests are reviewed with care — please include your budget so the intention and format can be considered with discernment.
      </p>
      
      <form 
        className={styles.modalForm} 
        onSubmit={handleSubmit}
        noValidate
        data-state={formState}
      >
        <div className={styles.field}>
          <label htmlFor="eventName">Name</label>
          <input 
            id="eventName" 
            name="eventName" 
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
          <label htmlFor="eventEmail">Email</label>
          <input 
            id="eventEmail" 
            name="eventEmail" 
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
          <label htmlFor="eventPhone">Phone</label>
          <input 
            id="eventPhone" 
            name="eventPhone" 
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
          <label htmlFor="eventType">Event Type</label>
          <select 
            id="eventType" 
            name="eventType" 
            value={eventType}
            onChange={(e) => setEventType(e.target.value)}
            className={isEventTypeInvalid ? styles.isInvalid : ""}
            required 
            aria-invalid={isEventTypeInvalid}
            disabled={formState === "loading"}
          >
            <option value="" disabled>Select event type…</option>
            <option value="Retreat">Retreat</option>
            <option value="Group Session">Group Session</option>
            <option value="Ceremony / Practice Space">Ceremony / Practice Space</option>
            <option value="Private Gathering">Private Gathering</option>
            <option value="Other">Other (describe below)</option>
          </select>
        </div>
        
        <div className={styles.field}>
          <label htmlFor="eventDate">Proposed Date</label>
          <input 
            id="eventDate" 
            name="eventDate" 
            type="date" 
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={isDateInvalid ? styles.isInvalid : ""}
            required 
            aria-invalid={isDateInvalid}
            disabled={formState === "loading"}
          />
        </div>
        
        <div className={styles.field}>
          <label htmlFor="eventLocation">Location (City, Country or Venue)</label>
          <input 
            id="eventLocation" 
            name="eventLocation" 
            type="text" 
            placeholder="e.g. Austin, TX or Sanctuary Spa" 
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className={isLocationInvalid ? styles.isInvalid : ""}
            required 
            aria-invalid={isLocationInvalid}
            disabled={formState === "loading"}
          />
        </div>
        
        <div className={styles.field}>
          <label htmlFor="eventAttendees">Expected Number of Attendees</label>
          <input 
            id="eventAttendees" 
            name="eventAttendees" 
            type="number" 
            min="1" 
            value={attendees}
            onChange={(e) => setAttendees(e.target.value)}
            className={isAttendeesInvalid ? styles.isInvalid : ""}
            required 
            aria-invalid={isAttendeesInvalid}
            disabled={formState === "loading"}
          />
        </div>
        
        <div className={styles.field}>
          <label htmlFor="eventBudget">Proposed Budget (USD)</label>
          <input 
            id="eventBudget" 
            name="eventBudget" 
            type="text" 
            placeholder="e.g. $1,500 (Required)" 
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className={isBudgetInvalid ? styles.isInvalid : ""}
            required 
            aria-invalid={isBudgetInvalid}
            disabled={formState === "loading"}
          />
          <span className={styles.fieldHint}>Budget is required for review.</span>
        </div>
        
        <div className={styles.field}>
          <label htmlFor="eventLength">Desired Session Length</label>
          <select 
            id="eventLength" 
            name="eventLength" 
            value={length}
            onChange={(e) => setLength(e.target.value)}
            className={isLengthInvalid ? styles.isInvalid : ""}
            required 
            aria-invalid={isLengthInvalid}
            disabled={formState === "loading"}
          >
            <option value="" disabled>Select session length…</option>
            <option value="60 minutes">60 minutes</option>
            <option value="90 minutes">90 minutes</option>
            <option value="Half Day (3 hours)">Half Day (3 hours)</option>
            <option value="Full Day">Full Day</option>
            <option value="Multi-day Retreat">Multi-day Retreat</option>
          </select>
        </div>
        
        <div className={styles.field}>
          <label htmlFor="eventLead">What would you like Elizabeth to lead?</label>
          <textarea 
            id="eventLead" 
            name="eventLead" 
            rows={3} 
            placeholder="Describe the desired practice, such as Kundalini Yoga kriya, breathwork session, or sound meditation." 
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className={isDescriptionInvalid ? styles.isInvalid : ""}
            required 
            aria-invalid={isDescriptionInvalid}
            disabled={formState === "loading"}
          />
        </div>
        
        <div className={styles.checkboxRow}>
          <input 
            type="checkbox" 
            id="eventTravelRequired" 
            name="eventTravelRequired" 
            checked={travelRequired}
            onChange={(e) => setTravelRequired(e.target.checked)}
            disabled={formState === "loading"}
          />
          <label htmlFor="eventTravelRequired">Travel is required outside local area.</label>
        </div>
        
        <div className={styles.checkboxRow}>
          <input 
            type="checkbox" 
            id="eventConsentCheckbox" 
            name="eventConsentCheckbox" 
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className={isConsentInvalid ? styles.isInvalid : ""}
            required 
            disabled={formState === "loading"}
          />
          <label htmlFor="eventConsentCheckbox">
            I understand that submitting this form does not confirm an event booking. Event requests are reviewed separately and require agreed payment terms before confirmation.
          </label>
        </div>

        <p className={`${styles.formMessage} ${
          formState === "loading" ? styles.isLoading :
          formState === "error" ? styles.isError : ""
        }`} role="status" aria-live="polite">
          {formState === "loading" && "Submitting event details for review…"}
          {formState === "error" && errorMessage}
        </p>
        
        <div className={styles.modalActions}>
          <button 
            className="button button-aura" 
            type="submit" 
            disabled={formState === "loading"}
          >
            {formState === "loading" ? "Submitting…" : "Submit Event Request"}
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
