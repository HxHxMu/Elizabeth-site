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
            Kundalini Yoga + meditation for women ready for daily practice
          </p>
          <h1 className={styles.headline}>
            A structured Kundalini practice for women ready to return to themselves.
          </h1>
          <p className={`lead ${styles.leadText}`}>
            Elizabeth Andrews, also known as Gian Nihal, guides women through breath, mantra, kriya, meditation, and daily energetic discipline.
          </p>
          <p className={`body-copy ${styles.subcopy}`}>
            Begin with the free 11-day meditation. If the work feels aligned, apply for the private 40-Day Aura Reset.
          </p>
          <div className={styles.actionRow}>
            <a 
              className="button button-primary" 
              href="#free-meditation"
              onClick={handleStartMeditation}
            >
              Start the Free 11-Day Meditation
            </a>
            <Link 
              className="button button-secondary" 
              href="/apply-aura-reset"
              id="secondaryCTA"
            >
              Apply for Aura Reset
            </Link>
          </div>
          <p className={styles.capacityNote}>
            Private client capacity is intentionally limited to two women per month.
          </p>
        </div>
        
        <div className={styles.portraitWrap}>
          <img 
            className={styles.portraitCard} 
            src="/assets/elizabeth-portrait.jpeg" 
            alt="Elizabeth Andrews in meditation" 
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
