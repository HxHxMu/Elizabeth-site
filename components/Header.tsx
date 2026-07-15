"use client";

import React from "react";
import styles from "./Header.module.css";
import { jumpToHash } from "../lib/utils";

export default function Header() {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    e.preventDefault();
    jumpToHash(hash);
    if (window.history.pushState) {
      window.history.pushState(null, "", hash);
    } else {
      window.location.hash = hash;
    }
  };

  return (
    <header className={styles.siteHeader}>
      <div className={`container ${styles.headerInner}`}>
        <a 
          className={`${styles.logo} ${styles.logoMasthead}`} 
          href="#top"
          onClick={(e) => handleLinkClick(e, "#top")}
        >
          Elizabeth Andrews
        </a>
        <nav className={styles.nav} aria-label="Primary navigation">
          <a 
            className={styles.navLink} 
            href="#free-meditation"
            onClick={(e) => handleLinkClick(e, "#free-meditation")}
          >
            Free Meditation
          </a>
          <a 
            className={styles.navLink} 
            href="#aura-reset"
            onClick={(e) => handleLinkClick(e, "#aura-reset")}
          >
            Aura Reset
          </a>
          <a 
            className={styles.navLink} 
            href="#events"
            onClick={(e) => handleLinkClick(e, "#events")}
          >
            Events
          </a>
          <a 
            className={styles.navLink} 
            href="#faq"
            onClick={(e) => handleLinkClick(e, "#faq")}
          >
            FAQ
          </a>
        </nav>
        <a 
          className={`button button-primary ${styles.headerCta}`} 
          href="#free-meditation"
          id="primaryCTA"
          onClick={(e) => handleLinkClick(e, "#free-meditation")}
        >
          Start Free Meditation
        </a>
      </div>
    </header>
  );
}
