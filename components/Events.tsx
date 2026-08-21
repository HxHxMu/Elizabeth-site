"use client";

import React from "react";
import Link from "next/link";
import styles from "./Events.module.css";

interface EventsProps {
  onEventClick?: () => void;
}

export default function Events({ onEventClick }: EventsProps) {
  const handleEventRequest = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    onEventClick?.();
  };

  return (
    <section className={`section ${styles.events}`} id="events">
      <div className={`container ${styles.eventsGrid}`}>
        <div className={styles.copyStack}>
          <p className="eyebrow">Gatherings</p>
          <h2>Invite Elizabeth to guide a group or event.</h2>
          <p className="lead">
            Elizabeth is available for selected group sessions, retreats, private events, and ceremonial practice spaces. Event inquiries are reviewed separately from private client applications.
          </p>
          <p className="body-copy">
            Event inquiries must include date, location, group size, session length, and budget before review.
          </p>
          <Link 
            className="button button-secondary" 
            href="/event-request"
            id="eventCTA"
          >
            Submit an Event Request
          </Link>
        </div>
        
        <div className={`panel ${styles.eventMini}`}>
          <div className={styles.eventRow}>
            <strong>Best for</strong>
            <span>Retreats, groups, ceremonies</span>
          </div>
          <div className={styles.eventRow}>
            <strong>Required</strong>
            <span>Budget + event context</span>
          </div>
          <div className={styles.eventRow}>
            <strong>Reviewed</strong>
            <span>Separately from Aura Reset</span>
          </div>
        </div>
      </div>
    </section>
  );
}
