import React from "react";
import Link from "next/link";
import styles from "./AuraReset.module.css";

export default function AuraReset() {
  return (
    <>
      <section className={`section ${styles.compareSection}`} id="offerings" aria-labelledby="compare-heading">
        <div className="container">
          <p className="eyebrow">PRIVATE & GROUP GUIDANCE</p>
          <h2 id="compare-heading">Compare Guidance Options & Offerings</h2>
          <p className="small" style={{ color: "var(--ea-muted-soft)", marginTop: 8, maxWidth: "60ch" }}>
            Explore tailored Kundalini Yoga, sound healing, and mentorship formats across Palm Beach County and virtual spaces.
          </p>
        </div>
        <div className={`container ${styles.pricingTableWrap}`} style={{ marginTop: 24 }}>
          <div className={styles.pricingTableHeader}>
            <span></span>
            <span>40-Day Aura Reset</span>
            <span>Private Concierge</span>
            <span>Group / Retreat</span>
          </div>
          <div className={styles.pricingRow}>
            <div><strong>Investment</strong></div>
            <div className={styles.price}>$1,500 USD<span style={{ display: "block", fontWeight: 400, fontSize: 12, color: "var(--ea-muted-soft)" }}>Paid in full</span></div>
            <div>
              <Link className="button button-secondary" href="#event-inquiry" style={{ minHeight: 44, padding: "12px 16px", fontSize: 12, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                Inquire for Concierge
              </Link>
            </div>
            <div>
              <Link className="button button-secondary" href="#event-inquiry" style={{ minHeight: 44, padding: "12px 16px", fontSize: 12, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                Inquire for Group
              </Link>
            </div>
          </div>
          <div className={styles.pricingRow}>
            <div><strong>Format</strong></div>
            <div>4 private 60-min + intake</div>
            <div>60–90 min private</div>
            <div>1–3 hrs group</div>
          </div>
          <div className={styles.pricingRow}>
            <div><strong>Where</strong></div>
            <div>Private (Zoom + recording)</div>
            <div>In-home Palm Beach County / Atha Yoga Shala / Virtual</div>
            <div>Studio • Retreat • Corporate • Ceremonial</div>
          </div>
          <div className={styles.pricingRow}>
            <div><strong>Timeline</strong></div>
            <div>40 days, 60-day window</div>
            <div>Flexible</div>
            <div>Select dates</div>
          </div>
          <div className={styles.pricingRow}>
            <div><strong>Direct Action</strong></div>
            <div><Link className="button button-secondary" href="#aura-reset" style={{ minHeight: 44, padding: "12px 16px", fontSize: 12, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>Apply for Aura Reset</Link></div>
            <div><Link className="button button-secondary" href="#event-inquiry" style={{ minHeight: 44, padding: "12px 16px", fontSize: 12, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>Inquire for Concierge</Link></div>
            <div><Link className="button button-secondary" href="#event-inquiry" style={{ minHeight: 44, padding: "12px 16px", fontSize: 12, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>Inquire for Group</Link></div>
          </div>
        </div>
        <div className={`container ${styles.pricingCards}`} aria-hidden={false}>
          <article className={styles.pricingCard}>
            <h3>40-Day Aura Reset</h3>
            <dl className={styles.cardList}>
              <div className={styles.cardField}><dt>Investment</dt><dd className={styles.price}>$1,500 USD<span>Paid in full</span></dd></div>
              <div className={styles.cardField}><dt>Format</dt><dd>4 private 60-min + intake</dd></div>
              <div className={styles.cardField}><dt>Where</dt><dd>Private (Zoom + recording)</dd></div>
              <div className={styles.cardField}><dt>Timeline</dt><dd>40 days, 60-day window</dd></div>
            </dl>
            <Link className="button button-secondary" href="#aura-reset">Apply for Aura Reset</Link>
          </article>
          <article className={styles.pricingCard}>
            <h3>Private Concierge</h3>
            <dl className={styles.cardList}>
              <div className={styles.cardField}><dt>Investment</dt><dd>Custom — inquire</dd></div>
              <div className={styles.cardField}><dt>Format</dt><dd>60–90 min private</dd></div>
              <div className={styles.cardField}><dt>Where</dt><dd>In-home Palm Beach County / Atha Yoga Shala / Virtual</dd></div>
              <div className={styles.cardField}><dt>Timeline</dt><dd>Flexible</dd></div>
            </dl>
            <Link className="button button-secondary" href="#event-inquiry">Inquire for Concierge</Link>
          </article>
          <article className={styles.pricingCard}>
            <h3>Group / Retreat</h3>
            <dl className={styles.cardList}>
              <div className={styles.cardField}><dt>Investment</dt><dd>Custom — inquire</dd></div>
              <div className={styles.cardField}><dt>Format</dt><dd>1–3 hrs group</dd></div>
              <div className={styles.cardField}><dt>Where</dt><dd>Studio • Retreat • Corporate • Ceremonial</dd></div>
              <div className={styles.cardField}><dt>Timeline</dt><dd>Select dates</dd></div>
            </dl>
            <Link className="button button-secondary" href="#event-inquiry">Inquire for Group</Link>
          </article>
        </div>
      </section>

      <section className={`section ${styles.auraSection}`} id="aura-reset" aria-labelledby="aura-reset-heading">
        <div className="container">
          <p className="eyebrow">PRIVATE GUIDANCE CONTAINER</p>
          <h2 id="aura-reset-heading">The 40-Day Aura Reset</h2>
          <p className="body-copy" style={{ marginTop: 12 }}>
            A high-touch private practice container designed for individuals ready for sustained personal alignment and direct guidance.
          </p>

          <div className={styles.resetGrid}>
            <div className={styles.resetCard}>
              <h3>What is Included</h3>
              <ul className={styles.cleanList}>
                <li>30-minute personal practice intake call</li>
                <li>Four private 60-minute sessions (completed within 60 days)</li>
                <li>Custom 10–15 minute daily kriya audio recording</li>
                <li>40-day Telegram / Voxer support channel (up to 8 voice notes)</li>
                <li>15-minute graduation integration call</li>
              </ul>
            </div>
            <div className={styles.resetCard}>
              <h3>Container Boundaries</h3>
              <ul className={styles.cleanList}>
                <li>Application required before payment ($1,500 USD paid in full)</li>
                <li>Sessions held within 60 calendar days (no extensions or refunds)</li>
                <li>Private client capacity limited to two women per month</li>
              </ul>
            </div>
          </div>

          <div style={{ marginTop: 28 }}>
            <Link className="button button-primary" href="/apply-aura-reset" id="auraApplicationButton">
              APPLY DIRECTLY FOR AURA RESET
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
