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
            <p className={styles.quote}>“Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero sed cursus ante dapibus diam.”</p>
            <cite className={styles.cite}>Lorem ipsum · Dolor sit amet</cite>
          </blockquote>
          <blockquote className={styles.card}>
            <p className={styles.quote}>“Sed nisi nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum. Praesent mauris fusce nec tellus sed augue.”</p>
            <cite className={styles.cite}>Lorem ipsum · Consectetur adipiscing</cite>
          </blockquote>
          <blockquote className={styles.card}>
            <p className={styles.quote}>“Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed dignissim lacinia nunc curabitur tortor pellentesque nibh.”</p>
            <cite className={styles.cite}>Lorem ipsum · Amet consectetur</cite>
          </blockquote>
          <p className={styles.placeholder}>Lorem ipsum — placeholder testimonials to be replaced with permissioned quotes.</p>
        </div>
      </div>
    </section>
  );
}
