"use client";

import React from "react";
import styles from "./Header.module.css";
import { jumpToHash } from "../lib/utils";

export default function Header() {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    e.preventDefault();
    const el = document.querySelector(hash);
    if (el) {
      jumpToHash(hash);
      if (window.history.pushState) window.history.pushState(null, "", hash);
    } else if (hash === "#about") {
      window.location.href = "/#about";
    }
  };

  return (
    <header className={styles.siteHeader}>
      <div className={`container ${styles.headerInner}`}>
        <a className={styles.logoWrap} href="#top" onClick={(e) => handleLinkClick(e, "#top")} aria-label="Elizabeth Andrews home — Gian Nihal">
          <span className={styles.logo}>Elizabeth Andrews</span>
          <span className={styles.logoSub} aria-hidden="true">Gian Nihal</span>
        </a>
        <nav className={styles.nav} aria-label="Primary navigation">
          <a className={styles.navLink} href="#free-meditation" onClick={(e) => handleLinkClick(e, "#free-meditation")}>Free Meditation</a>
          <a className={styles.navLink} href="#about" onClick={(e) => handleLinkClick(e, "#about")}>About</a>
          <a className={styles.navLink} href="#aura-reset" onClick={(e) => handleLinkClick(e, "#aura-reset")}>Aura Reset</a>
          <a className={styles.navLink} href="#events" onClick={(e) => handleLinkClick(e, "#events")}>Events</a>
          <a className={styles.navLink} href="#faq" onClick={(e) => handleLinkClick(e, "#faq")}>FAQ</a>
        </nav>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <a className={`button button-primary ${styles.headerCta}`} href="#free-meditation" id="primaryCTA" onClick={(e) => handleLinkClick(e, "#free-meditation")}>Begin Free Meditation</a>
          <div className={styles.mobileNav}>
            <a className="button button-primary" href="#free-meditation" style={{ minHeight: 44, padding: "10px 16px", fontSize: 13 }} onClick={(e) => handleLinkClick(e, "#free-meditation")}>Begin</a>
          </div>
        </div>
      </div>
    </header>
  );
}
