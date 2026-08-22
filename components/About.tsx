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
          <p className="eyebrow">Philosophy</p>
          <h2>Ancient Practices. Modern Lives.</h2>
          <p className="body-copy">
            Through Kundalini Yoga, meditation, breathwork, mantra, movement, and sound, Elizabeth helps people rediscover the intelligence already living inside their bodies.
          </p>
          <p className="body-copy">
            There is no expectation to become more spiritual.
          </p>
          <p className="body-copy">
            No pressure to perform.<br />
            No perfect posture.<br />
            No dogma.
          </p>
          <p className="body-copy">
            Just a consistent rhythm that gently brings people back to themselves.
          </p>
        </div>
      </div>
    </section>
  );
}
