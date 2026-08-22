import React from "react";
import styles from "./Testimonial.module.css";

export default function Testimonial() {
  return (
    <section className={`section section-tight ${styles.testimonial}`}>
      <div className="container">
        <blockquote className={styles.testimonialCard}>
          <p>“Breath is the first rhythm we ever knew and the last companion we’ll ever have.”</p>
          <cite>— Elizabeth</cite>
        </blockquote>
      </div>
    </section>
  );
}
