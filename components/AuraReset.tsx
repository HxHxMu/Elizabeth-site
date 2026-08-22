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
          <p className="eyebrow">Private guidance</p>
          <h2>The 40-Day Aura Reset</h2>
          <p className="lead">
            Aura Reset is a private 40-day practice container for people who want more personal guidance, consistency, and support.
          </p>
          <p className="body-copy">
            It has a clear beginning and ending because healthy boundaries create space for meaningful work.
          </p>
          <p className="body-copy">
            Before anything begins, you’ll have a conversation with Elizabeth to make sure it feels like the right fit for both of you.
          </p>
          
          <div className={`panel ${styles.howPanel}`}>
            <h3>How it works</h3>
            <ol className={styles.howSteps}>
              <li>Begin with the free 11-day meditation</li>
              <li>Apply for Aura Reset</li>
              <li>If it’s aligned, you’ll be invited to a conversation</li>
              <li>Then begin your 40-day practice</li>
            </ol>
          </div>
          
          <div className={styles.auraFacts}>
            <div className={`${styles.fact} ${styles.factPrice}`}>
              <span>Investment</span>
              <strong>$1,500 USD</strong>
              <em>Paid in full</em>
            </div>
            <div className={styles.fact}>
              <span>Sessions</span>
              <strong>Four private 60-minute sessions</strong>
            </div>
            <div className={styles.fact}>
              <span>Format</span>
              <strong>Zoom + custom practice recording + gentle voice-note support</strong>
            </div>
          </div>
          
          <p className={styles.applicationNote}>
            Applications are reviewed with care before payment. If it feels aligned, you’ll receive next steps for a conversation.
          </p>
          
          <Link 
            className="button button-aura" 
            href="/apply-aura-reset"
            id="auraApplicationButton"
          >
            Learn About Aura Reset
          </Link>
        </div>
        
        <div className="panel">
          <h3>What is included</h3>
          <ul className={styles.cleanList}>
            <li>30-minute intake and personal practice prescription</li>
            <li>Four private 60-minute Zoom sessions to be completed within 60 days</li>
            <li>Custom 10-15 minute kriya recording</li>
            <li>40-day Telegram or Voxer container with up to 8 voice notes</li>
            <li>15-minute graduation call</li>
          </ul>
          <h3 className={styles.rulesHeading}>A note on boundaries</h3>
          <ul className={styles.cleanList}>
            <li>Application before payment</li>
            <li>Paid in full — no payment plans</li>
            <li>No refunds or extensions to honor the container</li>
            <li>Sessions are held within 60 calendar days</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
