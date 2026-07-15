import React from "react";
import styles from "./FitSection.module.css";

export default function FitSection() {
  return (
    <section className="section fit">
      <div className="container">
        <div className={styles.fitGrid}>
          <article className={styles.fitCard}>
            <h2>This is for you when</h2>
            <ul className={styles.cleanList}>
              <li>You can commit to 20 minutes of daily practice.</li>
              <li>You want structure, not endless options.</li>
              <li>You are comfortable being guided and held to a clear container.</li>
              <li>You can complete four private sessions within 60 days.</li>
              <li>You understand this is spiritual practice and private guidance, not therapy, medical care, or crisis support.</li>
            </ul>
          </article>
          
          <article className={`${styles.fitCard} ${styles.fitCardNo}`}>
            <h2>This is not for you when</h2>
            <ul className={styles.cleanList}>
              <li>You want drop-in support without commitment.</li>
              <li>You are looking for medical, therapeutic, or crisis support.</li>
              <li>You need payment plans, refunds, or open-ended extensions.</li>
              <li>You want open-ended support instead of a defined container.</li>
              <li>You are not willing to practice between sessions.</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
