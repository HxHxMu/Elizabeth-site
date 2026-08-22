import React from "react";
import styles from "./Testimonial.module.css";

export default function Testimonial() {
  return (
    <section className={`section ${styles.testimonialsSection}`}>
      <div className="container">
        <p className="eyebrow">Listening</p>
        <h2 className={styles.heading}>In their own words</h2>
        <div className={styles.grid}>
          <blockquote className={styles.card}>
            <p className={styles.quote}>“Elizabeth’s practice helped me slow down and listen to myself again.”</p>
            <cite className={styles.cite}>Student testimonial placeholder</cite>
          </blockquote>
          <blockquote className={styles.card}>
            <p className={styles.quote}>“I came for the breathwork and stayed for the rhythm it gave my days.”</p>
            <cite className={styles.cite}>Student testimonial placeholder</cite>
          </blockquote>
          <p className={styles.placeholder}>Placeholder style — replace with authentic testimonials when available. No invented names or claims.</p>
        </div>
      </div>
    </section>
  );
}
