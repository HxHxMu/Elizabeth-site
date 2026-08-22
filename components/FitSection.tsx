import React from "react";
import styles from "./FitSection.module.css";

export default function FitSection() {
  return (
    <section className="section fit">
      <div className="container">
        <div className={styles.fitGrid}>
          <article className={styles.fitCard}>
            <h2>This may be for you if</h2>
            <ul className={styles.cleanList}>
              <li>You’re curious about a gentle, consistent daily rhythm.</li>
              <li>You enjoy having a clear practice to return to.</li>
              <li>You’re open to being guided and to honoring a defined container.</li>
              <li>You can set aside about 20 minutes a day and complete four sessions within 60 days.</li>
              <li>You understand this is spiritual practice and private guidance, not therapy, medical care, or crisis support.</li>
            </ul>
          </article>
          
          <article className={`${styles.fitCard} ${styles.fitCardNo}`}>
            <h2>It may not be the right fit if</h2>
            <ul className={styles.cleanList}>
              <li>You’re looking for drop-in support without a commitment to practice.</li>
              <li>You’re seeking medical, therapeutic, or crisis support.</li>
              <li>You need payment plans, refunds, or open-ended extensions.</li>
              <li>You’re looking for ongoing, open-ended support rather than a defined 40-day container.</li>
              <li>Practicing between sessions doesn’t feel possible right now.</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
