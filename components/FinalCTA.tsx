import React from "react";
import Link from "next/link";
import styles from "./FinalCTA.module.css";

export default function FinalCTA() {
  return (
    <section className={styles.finalSection} aria-label="Final invitation">
      <div className={`container ${styles.inner}`}>
        <p className={styles.eyebrow}>Begin with one breath</p>
        <h2 className={styles.headline}>Begin with one breath.</h2>
        <p className={styles.body}>Start with the free 11-day meditation. If Elizabeth’s work feels aligned and you feel called into deeper private practice, Aura Reset is available by application.</p>
        <div className={styles.actions}>
          <a className={`button ${styles.primary}`} href="#free-meditation">Begin Your Free 11-Day Meditation</a>
          <Link className={`button ${styles.secondary}`} href="/apply-aura-reset">Apply for Aura Reset</Link>
        </div>
      </div>
    </section>
  );
}
