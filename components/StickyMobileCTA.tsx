"use client";

import React, { useEffect, useState } from "react";
import styles from "./StickyMobileCTA.module.css";
import { jumpToHash } from "../lib/utils";

export default function StickyMobileCTA() {
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const hero = document.querySelector("section");
      const footer = document.querySelector("footer");
      if (!hero || !footer) return;
      const heroBottom = hero.getBoundingClientRect().bottom;
      const footerTop = footer.getBoundingClientRect().top;
      const show = heroBottom < 80 && footerTop > window.innerHeight + 24 && window.innerWidth < 760;
      setIsVisible(show);
      document.body.classList.toggle("sticky-lock", show);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.body.classList.remove("sticky-lock");
    };
  }, []);
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault(); jumpToHash("#free-meditation"); window.location.hash = "#free-meditation";
  };
  return (
    <div className={`${styles.stickyMobileCta} ${isVisible ? styles.isVisible : ""}`} role="complementary" aria-label="Free meditation quick access">
      <div className={styles.text}><strong>Free 11-day meditation</strong><span>One breath at a time</span></div>
      <a className="button button-primary" href="#free-meditation" onClick={handleClick} style={{ minHeight: 40, padding: "10px 18px" }}>Begin</a>
    </div>
  );
}
