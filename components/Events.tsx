import React from "react";
import Link from "next/link";
import styles from "./Events.module.css";

export default function Events() {
  return (
    <section className={`section ${styles.eventsSection}`} id="events">
      <div className={`container ${styles.eventsGrid}`}>
        <div className={styles.copyStack}>
          <p className="eyebrow">PRIVATE KUNDALINI YOGA & SOUND HEALING SESSIONS</p>
          <h2>Invite Elizabeth to Guide a Group or Event in Palm Beach County</h2>
          <p className="body-copy">Elizabeth is available for private in-home Kundalini Yoga sessions, studio gatherings at Atha Yoga Shala in Delray Beach, corporate retreats, sound baths, and ceremonial practice spaces throughout Palm Beach County, South Florida, and select travel destinations. These gatherings are reviewed with care to make sure the setting, intention, and format are aligned.</p>
          <p className="body-copy">Please share your date, location (city or venue in Palm Beach County), group size, session length, and budget so the request can be reviewed with discernment.</p>
          <Link className="button button-secondary" href="/event-request" id="eventCTA">Submit an Event Request</Link>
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
