"use client";

import React, { useEffect, useState } from "react";
import styles from "./StickyMobileCTA.module.css";
import { jumpToHash } from "../lib/utils";

export default function StickyMobileCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScrollOrResize = () => {
      const hero = document.querySelector("section[class*='heroSection']");
      const footer = document.querySelector("footer");
      
      if (!hero || !footer) return;

      const heroBottom = hero.getBoundingClientRect().bottom;
      const footerTop = footer.getBoundingClientRect().top;
      
      // Show CTA if scrolled past hero (heroBottom < 120), but not yet hitting footer (footerTop > screen height + 40), and viewport is mobile (width < 760)
      const shouldShow = 
        heroBottom < 120 && 
        footerTop > window.innerHeight + 40 && 
        window.innerWidth < 760;

      setIsVisible(shouldShow);
      
      if (shouldShow) {
        document.body.classList.add("sticky-lock");
      } else {
        document.body.classList.remove("sticky-lock");
      }
    };

    window.addEventListener("scroll", handleScrollOrResize, { passive: true });
    window.addEventListener("resize", handleScrollOrResize);
    
    // Initial check
    handleScrollOrResize();

    return () => {
      window.removeEventListener("scroll", handleScrollOrResize);
      window.removeEventListener("resize", handleScrollOrResize);
      document.body.classList.remove("sticky-lock");
    };
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    jumpToHash("#free-meditation");
    window.location.hash = "#free-meditation";
  };

  return (
    <div className={`${styles.stickyMobileCta} ${isVisible ? styles.isVisible : ""}`}>
      <div>
        <strong>Free 11-day meditation</strong>
        <span>Start with daily practice</span>
      </div>
      <a 
        className={`button button-primary ${styles.stickyButton}`} 
        href="#free-meditation"
        onClick={handleClick}
      >
        Start
      </a>
    </div>
  );
}
