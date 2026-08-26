import React from "react";
import Link from "next/link";
import styles from "./Events.module.css";

export default function Events() {
  return (
    <section className={`section ${styles.eventsSection}`} id="event-inquiry">
      <div className={`container ${styles.eventsGrid}`}>
        <div className={styles.copyStack}>
          <p className="eyebrow">PRIVATE SESSIONS & EVENTS</p>
          <h2>Invite Elizabeth to Guide a Group or In-Home Session</h2>
          <p className="body-copy">Available for in-home private sessions, studio gatherings at Atha Yoga Shala, corporate retreats, and sound baths throughout Delray Beach, West Palm Beach, and Boca Raton.</p>
          <p className="body-copy">Please share your date, location (city or venue in Palm Beach County), group size, session length, and budget so the request can be reviewed with discernment.</p>
          <Link className="button button-secondary" href="/event-request" id="eventCTA">SUBMIT AN EVENT OR CONCIERGE REQUEST</Link>
        </div>
        <div className={styles.eventMini} aria-label="Event details">
          <div className={styles.eventRow}><strong>Best for</strong><span>Retreats, groups, ceremonies</span></div>
          <div className={styles.eventRow}><strong>Required</strong><span>Budget + event context</span></div>
          <div className={styles.eventRow}><strong>Reviewed</strong><span>Separately from Aura Reset</span></div>
        </div>
      </div>
    </section>
  );
}
