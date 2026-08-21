"use client";

import React from "react";
import Link from "next/link";
import styles from "./AuraReset.module.css";

interface AuraResetProps {
  onApplyClick?: () => void;
}

export default function AuraReset({ onApplyClick }: AuraResetProps) {
  return (
    <section className="section aura" id="aura-reset">
      <div className={`container ${styles.auraGrid}`}>
        <div className={styles.copyStack}>
          <p className="eyebrow">Private container</p>
          <h2>The 40-Day Aura Reset</h2>
          <p className="lead">
            A private, paid-in-full 40-day practice container for women ready to commit to daily practice, complete four private sessions within 60 days, and work inside clear boundaries.
          </p>
          
          <div className={`panel ${styles.howPanel}`}>
            <h3>How it works</h3>
            <ol className={styles.howSteps}>
              <li>Start the free 11-day meditation</li>
              <li>Apply for Aura Reset</li>
              <li>If accepted, book your call</li>
              <li>Pay in full and begin the 40-day container</li>
            </ol>
          </div>
          
          <div className={styles.auraFacts}>
            <div className={`${styles.fact} ${styles.factPrice}`}>
              <span>Investment</span>
              <strong>$1,500 USD</strong>
              <em>Paid in full · No plans · No refunds</em>
            </div>
            <div className={styles.fact}>
              <span>Capacity</span>
              <strong>Two private clients per month</strong>
            </div>
            <div className={styles.fact}>
              <span>Format</span>
              <strong>Zoom + custom practice recording + limited voice-note support</strong>
            </div>
          </div>
          
          <p className={styles.applicationNote}>
            Applications are reviewed before payment. If aligned, you&apos;ll receive the next step to schedule and begin.
          </p>
          
          <Link 
            className="button button-aura" 
            href="/apply-aura-reset"
            id="auraApplicationButton"
          >
            Apply for Aura Reset
          </Link>
        </div>
        
        <div className="panel">
          <h3>What is included</h3>
          <ul className={styles.cleanList}>
            <li>30-minute intake and personal practice prescription</li>
            <li>Four private 60-minute Zoom sessions</li>
            <li>Custom 10-15 minute kriya recording</li>
            <li>40-day Telegram or Voxer container with up to 8 voice notes</li>
            <li>15-minute graduation call</li>
          </ul>
          <h3 className={styles.rulesHeading}>Container rules</h3>
          <ul className={styles.cleanList}>
            <li>Paid in full</li>
            <li>No payment plans</li>
            <li>No refunds</li>
            <li>No extensions</li>
            <li>Unused sessions expire after 60 calendar days</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
