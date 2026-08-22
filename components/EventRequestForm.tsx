"use client";

import React, { useState } from "react";
import styles from "./Modal.module.css";
import { isValidEmail } from "../lib/utils";

interface EventRequestFormProps { onCancel: () => void; onSuccess?: () => void; }
type FormState = "idle" | "loading" | "success" | "error";

export default function EventRequestForm({ onCancel, onSuccess }: EventRequestFormProps) {
  const [name, setName] = useState(""); const [email, setEmail] = useState(""); const [phone, setPhone] = useState("");
  const [eventType, setEventType] = useState(""); const [date, setDate] = useState(""); const [location, setLocation] = useState("");
  const [attendees, setAttendees] = useState(""); const [budget, setBudget] = useState(""); const [length, setLength] = useState("");
  const [description, setDescription] = useState(""); const [travelRequired, setTravelRequired] = useState(false);
  const [anythingElse, setAnythingElse] = useState(""); const [consent, setConsent] = useState(false);
  const [formState, setFormState] = useState<FormState>("idle"); const [errorMessage, setErrorMessage] = useState(""); const [attemptedSubmit, setAttemptedSubmit] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); setAttemptedSubmit(true);
    const v = {
      name: name.trim().length > 0,
      email: isValidEmail(email.trim()),
      phone: phone.trim().length > 0,
      eventType: eventType.length > 0,
      date: date.length > 0,
      location: location.trim().length > 0,
      attendees: attendees.trim().length > 0 && Number(attendees) > 0,
      budget: budget.trim().length > 0,
      length: length.length > 0,
      description: description.trim().length > 0,
      consent,
    };
    if (!v.name || !v.email || !v.phone || !v.eventType || !v.date || !v.location || !v.attendees || !v.budget || !v.length || !v.description || !v.consent) {
      if (!v.name) setErrorMessage("Please enter your name.");
      else if (!v.email) setErrorMessage("Please enter a valid email address.");
      else if (!v.phone) setErrorMessage("Please enter your phone number.");
      else if (!v.eventType) setErrorMessage("Please select an event type.");
      else if (!v.date) setErrorMessage("Please select an event date.");
      else if (!v.location) setErrorMessage("Please share the event location.");
      else if (!v.attendees) setErrorMessage("Please share the number of attendees.");
      else if (!v.budget) setErrorMessage("Please include your budget — it’s required to review the request.");
      else if (!v.length) setErrorMessage("Please select a session length.");
      else if (!v.description) setErrorMessage("Please share what you’d like Elizabeth to guide.");
      else setErrorMessage("Please acknowledge the booking terms.");
      setFormState("error"); return;
    }
    setFormState("loading"); setErrorMessage("");
    try {
      const res = await fetch("/api/event", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: name.trim(), email: email.trim(), phone: phone.trim(), eventType, date, location: location.trim(), attendees: Number(attendees), budget: budget.trim(), length, description: description.trim(), travelRequired, anythingElse: anythingElse.trim(), consent }) });
      if (!res.ok) throw new Error("Failed");
      if (onSuccess) { onSuccess(); return; }
      setFormState("success");
    } catch { setFormState("error"); setErrorMessage("The request did not submit. Please try again."); }
  };

  const inv = (c: boolean) => attemptedSubmit && c;
  if (formState === "success") {
    return (
      <div className={styles.modalSuccessState}><div className={styles.successIcon}>✓</div><h3>Request received</h3><p>Thank you — Elizabeth reviews group and event requests with care and will be in touch if the setting and format feel aligned.</p><button className="button button-aura" onClick={onCancel}>Return to site</button></div>
    );
  }
  return (
    <div>
      <h2 id="eventModalTitle">Invite Elizabeth to Guide a Group or Event</h2>
      <p className={styles.modalIntro} id="eventModalIntro">These gatherings are reviewed with care to make sure the setting, intention, and format are aligned. Please include your budget so the request can be considered with discernment.</p>
      <form className={styles.modalForm} onSubmit={handleSubmit} noValidate data-state={formState}>
        <div className={styles.field}><label htmlFor="eventName">Name</label><input id="eventName" name="eventName" type="text" value={name} onChange={(e) => setName(e.target.value)} className={inv(name.trim().length === 0) ? styles.isInvalid : ""} autoComplete="name" required aria-invalid={inv(name.trim().length === 0)} disabled={formState === "loading"} /></div>
        <div className={styles.field}><label htmlFor="eventEmail">Email</label><input id="eventEmail" name="eventEmail" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inv(!isValidEmail(email.trim())) ? styles.isInvalid : ""} autoComplete="email" required aria-invalid={inv(!isValidEmail(email.trim()))} disabled={formState === "loading"} /></div>
        <div className={styles.field}><label htmlFor="eventPhone">Phone</label><input id="eventPhone" name="eventPhone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className={inv(phone.trim().length === 0) ? styles.isInvalid : ""} autoComplete="tel" required aria-invalid={inv(phone.trim().length === 0)} disabled={formState === "loading"} /></div>
        <div className={styles.field}><label htmlFor="eventType">Event type</label><select id="eventType" name="eventType" value={eventType} onChange={(e) => setEventType(e.target.value)} className={inv(eventType.length === 0) ? styles.isInvalid : ""} required aria-invalid={inv(eventType.length === 0)} disabled={formState === "loading"}><option value="" disabled>Select event type…</option><option>Retreat</option><option>Group Session</option><option>Ceremony / Practice Space</option><option>Private Gathering</option><option>Other</option></select></div>
        <div className={styles.field}><label htmlFor="eventDate">Event date</label><input id="eventDate" name="eventDate" type="date" value={date} onChange={(e) => setDate(e.target.value)} className={inv(date.length === 0) ? styles.isInvalid : ""} required aria-invalid={inv(date.length === 0)} disabled={formState === "loading"} /></div>
        <div className={styles.field}><label htmlFor="eventLocation">Location</label><input id="eventLocation" name="eventLocation" type="text" placeholder="City, Country or Venue" value={location} onChange={(e) => setLocation(e.target.value)} className={inv(location.trim().length === 0) ? styles.isInvalid : ""} required aria-invalid={inv(location.trim().length === 0)} disabled={formState === "loading"} /></div>
        <div className={styles.field}><label htmlFor="eventAttendees">Number of attendees</label><input id="eventAttendees" name="eventAttendees" type="number" min="1" value={attendees} onChange={(e) => setAttendees(e.target.value)} className={inv(attendees.trim().length === 0 || Number(attendees) <= 0) ? styles.isInvalid : ""} required aria-invalid={inv(attendees.trim().length === 0 || Number(attendees) <= 0)} disabled={formState === "loading"} /></div>
        <div className={styles.field}><label htmlFor="eventBudget">Budget (USD) — required</label><input id="eventBudget" name="eventBudget" type="text" placeholder="e.g. $2,500" value={budget} onChange={(e) => setBudget(e.target.value)} className={inv(budget.trim().length === 0) ? styles.isInvalid : ""} required aria-invalid={inv(budget.trim().length === 0)} disabled={formState === "loading"} /><span className={styles.fieldHint}>Budget helps discern fit for the setting and format.</span></div>
        <div className={styles.field}><label htmlFor="eventLength">Desired session length</label><select id="eventLength" name="eventLength" value={length} onChange={(e) => setLength(e.target.value)} className={inv(length.length === 0) ? styles.isInvalid : ""} required aria-invalid={inv(length.length === 0)} disabled={formState === "loading"}><option value="" disabled>Select…</option><option>60 minutes</option><option>90 minutes</option><option>Half Day (3 hours)</option><option>Full Day</option><option>Multi-day Retreat</option></select></div>
        <div className={styles.field}><label htmlFor="eventLead">What would you like Elizabeth to guide?</label><textarea id="eventLead" name="eventLead" rows={3} placeholder="Breathwork, Kundalini kriya, sound, meditation..." value={description} onChange={(e) => setDescription(e.target.value)} className={inv(description.trim().length === 0) ? styles.isInvalid : ""} required aria-invalid={inv(description.trim().length === 0)} disabled={formState === "loading"} /></div>
        <div className={styles.checkboxRow}><input type="checkbox" id="eventTravelRequired" checked={travelRequired} onChange={(e) => setTravelRequired(e.target.checked)} disabled={formState === "loading"} /><label htmlFor="eventTravelRequired">Travel is required outside the local area.</label></div>
        <div className={styles.field}><label htmlFor="eventAnythingElse">Anything else Elizabeth should know?</label><textarea id="eventAnythingElse" name="eventAnythingElse" rows={3} value={anythingElse} onChange={(e) => setAnythingElse(e.target.value)} disabled={formState === "loading"} placeholder="Optional" /></div>
        <div className={styles.checkboxRow}><input type="checkbox" id="eventConsentCheckbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className={inv(!consent) ? styles.isInvalid : ""} required disabled={formState === "loading"} /><label htmlFor="eventConsentCheckbox">I understand submitting this form does not confirm a booking. Event requests are reviewed separately and require aligned terms before confirmation.</label></div>
        <p className={`${styles.formMessage} ${formState === "error" ? styles.isError : ""}`} role="status" aria-live="polite">{formState === "error" && errorMessage}{formState === "loading" && "Submitting your request…"}</p>
        <div className={styles.modalActions}><button className="button button-aura" type="submit" disabled={formState === "loading"}>{formState === "loading" ? "Submitting…" : "Submit Event Request"}</button><button className="button button-secondary modal-cancel" type="button" onClick={onCancel} disabled={formState === "loading"}>Cancel</button></div>
      </form>
    </div>
  );
}
