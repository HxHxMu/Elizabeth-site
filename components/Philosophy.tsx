import React from "react";
import styles from "./Philosophy.module.css";

export default function Philosophy() {
  return (
    <section className={`section ${styles.philosophySection}`}>
      <div className={`container ${styles.philosophyGrid}`}>
        <div className={styles.copyStack}>
          <p className="eyebrow">KUNDALINI YOGA PALM BEACH COUNTY</p>
          <h2>Kundalini Yoga & Sound Healing for Modern Lives</h2>
          <p className="body-copy">Through Kundalini Yoga, private meditation coaching, breathwork, mantra, movement, and sound healing sessions in Palm Beach County and virtually, Elizabeth helps people rediscover the intelligence already living inside their bodies.</p>
          <ul className={styles.list}>
            <li>There is no expectation to become more spiritual.</li>
            <li>No pressure to perform.</li>
            <li>No perfect posture.</li>
            <li>No dogma.</li>
          </ul>
          <p className="body-copy" style={{ fontStyle: "italic", color: "var(--ea-ink)" }}>Just a consistent rhythm that gently brings people back to themselves.</p>
        </div>
        <div className={styles.imageCard}>
          <img src="/assets/elizabeth-garden.jpeg" alt="Kundalini Yoga and sound healing session outdoors in Palm Beach County — Elizabeth Andrews" loading="lazy" decoding="async" />
          <p className={styles.caption}>Practices that honor the body, the breath, and the life you’re actually living.</p>
        </div>
      </div>
    </section>
  );
}
