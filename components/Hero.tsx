"use client";

import React from "react";
import Link from "next/link";
import styles from "./Hero.module.css";
import { jumpToHash } from "../lib/utils";

export default function Hero() {
  const handleStartMeditation = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    jumpToHash("#free-meditation");
    window.location.hash = "#free-meditation";
  };

  return (
    <section className={styles.heroSection}>
      <div className={`container ${styles.heroGrid}`}>
        <div className={styles.copyStack}>
          <p className={styles.eyebrow}>KUNDALINI YOGA INSTRUCTOR · PRIVATE CONCIERGE SESSIONS · SOUND HEALING IN PALM BEACH COUNTY & ONLINE</p>
          <h1 className={styles.headline}>Come Home to Your Breath.</h1>
          <p className={styles.locationLine}>Private Concierge in Palm Beach County • Studio at Atha Yoga Shala, Delray Beach • Online</p>
          <p className={styles.leadText}>There is a rhythm beneath the noise.</p>
          <p className={styles.subcopy}>
            Beneath the schedules, the striving, and the expectations of daily life, there is a quieter rhythm that has been with you from the beginning. Whether joining private sessions in Palm Beach County, practicing at Atha Yoga Shala in Delray Beach, or connecting virtually from anywhere, this free 11-day journey is a simple invitation to pause, listen, and reconnect — one breath at a time.
          </p>
          <p className={styles.subcopy}>No experience is necessary. Just come as you are.</p>
          <div className={styles.actionRow}>
            <a className="button button-primary" href="#free-meditation" onClick={handleStartMeditation}>
              BEGIN FREE 11-DAY MEDITATION
            </a>
            <a className="button button-secondary" href="#offerings" id="secondaryCTA" onClick={(e) => { e.preventDefault(); jumpToHash("#offerings"); window.location.hash = "#offerings"; }}>
              VIEW PRIVATE OFFERINGS
            </a>
          </div>
          <p className={styles.capacityNote}>Private client capacity is intentionally limited to two women per month.</p>
        </div>
        <div className={styles.portraitWrap}>
          <img className={styles.portraitCard} src="/assets/elizabeth-white.jpeg" alt="Kundalini Yoga Instructor Elizabeth Andrews — private concierge session, Palm Beach County" fetchPriority="high" />
          <span className={styles.emblem}>Grounded · Warm · Human</span>
        </div>
        <div className={styles.authorityRow} aria-label="Elizabeth background">
          <span className={styles.authorityPill}><span>Practice</span> <strong>Kundalini Yoga & meditation</strong></span>
          <span className={styles.authorityPill}><span>Approach</span> <strong>Breath · Rhythm · Presence</strong></span>
          <span className={styles.authorityPill}><span>Students</span> <strong>Beginners & experienced</strong></span>
          <span className={styles.authorityPill}><span>Format</span> <strong>Private · Group · Retreat</strong></span>
        </div>
      </div>
    </section>
  );
}
