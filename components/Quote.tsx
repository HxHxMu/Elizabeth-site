import React from "react";
import styles from "./Quote.module.css";

export default function Quote() {
  return (
    <section className={styles.quoteSection} aria-label="Opening philosophy">
      <div className="container">
        <div className={styles.quoteCard}>
          <span className={styles.quoteMark} aria-hidden="true">“</span>
          <blockquote className={styles.quoteText}>Breath is the first rhythm we ever knew and the last companion we’ll ever have.</blockquote>
          <cite className={styles.quoteCite}>Elizabeth Andrews</cite>
        </div>
      </div>
    </section>
  );
}
