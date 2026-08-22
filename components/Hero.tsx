"use client";

import React from "react";
import Link from "next/link";
import styles from "./Hero.module.css";
import { jumpToHash } from "../lib/utils";

interface HeroProps {
  onApplyClick?: () => void;
}

export default function Hero({ onApplyClick }: HeroProps) {
  const handleStartMeditation = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    jumpToHash("#free-meditation");
    window.location.hash = "#free-meditation";
  };

  return (
    <section className={`section ${styles.heroSection}`}>
      <div className={`container ${styles.heroGrid}`}>
        <div className={styles.copyStack}>
          <p className={`eyebrow ${styles.eyebrow}`}>
            Kundalini Yoga, Meditation, Breathwork & Sound
          </p>
          <h1 className={styles.headline}>
            Come Home to Your Breath.
          </h1>
          <p className={`lead ${styles.leadText}`}>
            There is a rhythm beneath the noise.
          </p>
          <p className={`body-copy ${styles.subcopy}`}>
            Beneath the schedules, the striving, the endless information, and the expectations of daily life, there is a quieter rhythm that has been with you from the very beginning.
          </p>
          <p className={`body-copy ${styles.subcopy}`}>
            Through breath, meditation, movement, and sound, this free 11-day journey offers a simple invitation: to pause, listen, and reconnect with yourself, one day at a time.
          </p>
          <p className={`body-copy ${styles.subcopy}`}>
            No experience is necessary. Just come as you are.
          </p>
          <div className={styles.actionRow}>
            <a 
              className="button button-primary" 
              href="#free-meditation"
              onClick={handleStartMeditation}
            >
              Begin Your Free 11-Day Meditation
            </a>
            <Link 
              className="button button-secondary" 
              href="/apply-aura-reset"
              id="secondaryCTA"
            >
              Learn About Aura Reset
            </Link>
          </div>
        </div>
        
        <div className={styles.portraitWrap}>
          <img 
            className={styles.portraitCard} 
            src="/assets/elizabeth-white.jpeg" 
            alt="Elizabeth Andrews smiling, direct gaze" 
            fetchPriority="high"
          />
        </div>
        
        <div className={styles.authorityRow} aria-label="Elizabeth authority proof">
          <div className={styles.authorityPill}>
            <span>Method</span>
            <strong>Kundalini Yoga + meditation</strong>
          </div>
          <div className={styles.authorityPill}>
            <span>Lineage</span>
            <strong>KRI Level 2 Teacher</strong>
          </div>
          <div className={styles.authorityPill}>
            <span>Container</span>
            <strong>Private 40-day practice</strong>
          </div>
          <div className={styles.authorityPill}>
            <span>Formats</span>
            <strong>Private · group · retreat</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
