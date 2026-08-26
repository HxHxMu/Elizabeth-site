import React from "react";
import NextLink from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerInner}`}>
        <div className={styles.footerLeft}>
          <div className={styles.logoImprint} aria-label="Elizabeth Andrews">
            <span className={styles.imprintFirst}>Elizabeth Andrews</span> <span style={{ color: "var(--ea-muted-soft)", fontWeight: 300 }}> / </span> <span className={styles.imprintLast}>Gian Nihal</span>
          </div>
          <p className={styles.footerTagline}>Kundalini Yoga, meditation, breathwork, sound, private practice, and selected group experiences.</p>
          <a className={styles.footerSocial} href="https://www.instagram.com/kundalini_aura" target="_blank" rel="noopener noreferrer" aria-label="Elizabeth Andrews on Instagram">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="5" /><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" /></svg>
          </a>
          <p className={styles.footerDisclaimer}>The Aura Reset is a Kundalini Yoga and meditation practice container. It is not therapy, medical care, diagnosis, treatment, or crisis support.</p>
        </div>
        <div className={styles.footerRight}>
          <div className={styles.footerLinks}>
            <NextLink href="/privacy-policy">Privacy Policy</NextLink>
            <NextLink href="/terms">Terms</NextLink>
            <NextLink href="/disclaimer">Disclaimer</NextLink>
            <NextLink href="/refund-cancellation">Refund & Cancellation</NextLink>
            <NextLink href="/accessibility">Accessibility</NextLink>
            <NextLink href="/cookie-notice">Cookie Notice</NextLink>
          </div>
          <p className={styles.footerCopyright}>© {new Date().getFullYear()} Elizabeth Andrews. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
