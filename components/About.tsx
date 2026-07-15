import React from "react";
import styles from "./About.module.css";

export default function About() {
  return (
    <section className={`section ${styles.about}`} id="about">
      <div className={`container ${styles.splitGrid}`}>
        <img 
          className={styles.editorialPhoto} 
          src="/assets/elizabeth-teaching.jpeg" 
          alt="Elizabeth leading a group meditation" 
          loading="lazy" 
          decoding="async" 
        />
        <div className="copy-stack">
          <p className="eyebrow">The guide</p>
          <h2>A clear container for serious practice.</h2>
          <p className="body-copy">
            Elizabeth&apos;s work is for women who want structure, consistency, and direct spiritual practice - not another loose collection of techniques.
          </p>
          <p className="body-copy">
            Her sessions combine Kundalini Yoga, breathwork, mantra, kriya, meditation, and grounded accountability so practice can become a lived rhythm.
          </p>
          <p className="body-copy">
            The container is respectful, focused, and bounded. No chasing. No open-ended emotional labor. No casual drop-in dynamic.
          </p>
        </div>
      </div>
    </section>
  );
}
