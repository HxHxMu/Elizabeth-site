import React from "react";
import styles from "./Testimonial.module.css";

export default function Testimonial() {
  return (
    <section className={`section section-tight ${styles.testimonial}`}>
      <div className="container">
        <blockquote className={styles.testimonialCard}>
          <p>Elizabeth’s practice gave me structure when I could not find it on my own.</p>
          <cite>Private client</cite>
        </blockquote>
      </div>
    </section>
  );
}
