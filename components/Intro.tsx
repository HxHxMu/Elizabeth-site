"use client";

import React, { useEffect, useRef, useState } from "react";
import styles from "./Intro.module.css";
import { jumpToHash } from "../lib/utils";

export default function Intro() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = (mm: MediaQueryList | MediaQueryListEvent) => {
      if (mm.matches) { video.pause(); setIsPlaying(false); }
      else { video.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false)); }
    };
    apply(m);
    if (m.addEventListener) m.addEventListener("change", apply as any);
    return () => { if (m.removeEventListener) m.removeEventListener("change", apply as any); };
  }, []);

  const toggle = () => {
    const v = videoRef.current; if (!v) return;
    if (isPlaying) { v.pause(); setIsPlaying(false); } else { v.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false)); }
  };
  const handleCTA = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault(); jumpToHash("#free-meditation"); window.location.hash = "#free-meditation";
  };

  return (
    <section className={`section ${styles.introSection}`} id="about">
      <div className={`container ${styles.introGrid}`}>
        <div className={styles.mediaWrap}>
          <div className={styles.videoWrap}>
            <video ref={videoRef} className={styles.video} muted loop playsInline preload="metadata" poster="/assets/elizabeth-wave-poster.jpg" aria-label="Elizabeth smiling and gently waving hello">
              <source src="/assets/elizabeth-wave.mp4" type="video/mp4" />
            </video>
            <button className={styles.videoToggle} type="button" onClick={toggle} aria-label={`${isPlaying ? "Pause" : "Play"} invitation video`}>{isPlaying ? "Pause" : "Play"}</button>
          </div>
          <img className={styles.portrait} src="/assets/elizabeth-teaching.jpeg" alt="Elizabeth teaching Kundalini Yoga at Atha Yoga Shala Delray Beach" loading="lazy" decoding="async" />
        </div>
        <div className={styles.copyStack}>
          <p className="eyebrow">KUNDALINI YOGA & SOUND HEALING IN SOUTH FLORIDA</p>
          <h2>Hi, I’m Elizabeth.</h2>
          <p className="body-copy">For nearly a decade, I’ve had the privilege of guiding people as a Level 2 certified Kundalini Yoga Instructor through private meditation coaching, breathwork, and sound healing sessions across Palm Beach County, as well as teaching group classes at Atha Yoga Shala in Delray Beach and working with clients online.</p>
          <p className="body-copy">My students come from many walks of life. Some are South Florida physicians navigating burnout. Some are yoga teachers searching for authenticity. Some are entrepreneurs carrying too much. Others simply want a grounded space in West Palm Beach, Delray Beach, or Boca Raton where they can slow down and breathe.</p>
          <p className="body-copy">Whether we meet in your home for private concierge guidance, in a studio space, or virtually, you’ll be welcomed just as you are.</p>
          <p className="body-copy">My approach is rooted in a simple belief:</p>
          <div className={styles.belief}>
            <span>Come as you are.</span>
            <span>Honor your body.</span>
          </div>
          <p className="body-copy">Together we’ll explore practices that help you reconnect with your breath, cultivate awareness, and discover a rhythm that supports your everyday life.</p>
          <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
            <a className="button button-primary" href="#free-meditation" onClick={handleCTA}>Begin Your Free 11-Day Meditation</a>
          </div>
          <p className="small">Muted video loop. Motion pauses for reduced-motion settings.</p>
        </div>
      </div>
    </section>
  );
}
