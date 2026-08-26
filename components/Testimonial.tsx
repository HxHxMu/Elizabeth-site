import React from "react";
import styles from "./Testimonial.module.css";

export default function Testimonial() {
  return (
    <section className={`section ${styles.testimonialsSection}`} aria-labelledby="testimonials-heading">
      <div className="container">
        <p className="eyebrow">Listening</p>
        <h2 id="testimonials-heading" className={styles.heading}>In their own words</h2>
        <div className={styles.grid}>
          <blockquote className={styles.card}>
            <p className={styles.quote}>“The 40-day container gave me a daily rhythm I could actually keep. Elizabeth’s guidance felt personal, steady, and deeply respectful.”</p>
            <cite className={styles.cite}>Private concierge client · Palm Beach County</cite>
          </blockquote>
          <blockquote className={styles.card}>
            <p className={styles.quote}>“At Atha Yoga Shala, the breathwork and sound helped me move through a difficult season. I left each class more grounded than I arrived.”</p>
            <cite className={styles.cite}>Weekly student · Atha Yoga Shala, Delray Beach</cite>
          </blockquote>
          <blockquote className={styles.card}>
            <p className={styles.quote}>“Elizabeth hosted a concierge session at our home — calm, clear, and attuned to everyone in the room. We still use the kriya she recorded for us.”</p>
            <cite className={styles.cite}>Group host · Boca Raton · shared with permission</cite>
          </blockquote>
          <p className={styles.placeholder}>Anonymized descriptors used to protect privacy. Replace with permissioned quotes and full attribution when available.</p>
        </div>
      </div>
    </section>
  );
}
