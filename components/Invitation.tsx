"use client";

import React, { useEffect, useRef, useState } from "react";
import styles from "./Invitation.module.css";
import { jumpToHash } from "../lib/utils";

export default function Invitation() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Check media query preference for reduced motion
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    
    const handleMotionChange = (e: MediaQueryListEvent | MediaQueryList) => {
      const shouldPlay = !e.matches;
      if (shouldPlay) {
        video.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
      } else {
        video.pause();
        setIsPlaying(false);
      }
    };

    // Initialize state
    handleMotionChange(motionPreference);

    // Add listener for changes
    if (typeof motionPreference.addEventListener === "function") {
      motionPreference.addEventListener("change", handleMotionChange);
    }

    return () => {
      if (typeof motionPreference.removeEventListener === "function") {
        motionPreference.removeEventListener("change", handleMotionChange);
      }
    };
  }, []);

  const handleTogglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.pause();
      setIsPlaying(false);
    } else {
      video.play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const handleStartMeditation = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    jumpToHash("#free-meditation");
    window.location.hash = "#free-meditation";
  };

  return (
    <section className={`section ${styles.invitation}`}>
      <div className={`container ${styles.invitationGrid}`}>
        <div className={styles.invitationMedia}>
          <video 
            ref={videoRef}
            className={styles.invitationVideo}
            muted 
            loop 
            playsInline 
            preload="metadata" 
            poster="/assets/elizabeth-wave-poster.jpg"
            aria-label="Elizabeth smiles and gently waves hello"
          >
            <source src="/assets/elizabeth-wave.mp4" type="video/mp4" />
          </video>
          <button 
            className={styles.videoToggle} 
            type="button" 
            onClick={handleTogglePlay}
            aria-label={`${isPlaying ? "Pause" : "Play"} invitation video`}
          >
            {isPlaying ? "Pause" : "Play"}
          </button>
        </div>
        <div className={`copy-stack ${styles.invitationCopy}`}>
          <p className="eyebrow">Welcome</p>
          <h2>Hi, I’m Elizabeth.</h2>
          <p className="body-copy">
            For nearly a decade, I’ve had the privilege of guiding people through Kundalini Yoga, meditation, breathwork, and sound healing.
          </p>
          <p className="body-copy">
            My students come from many walks of life. Some are physicians navigating burnout. Some are yoga teachers searching for authenticity. Some are entrepreneurs carrying too much. Others simply want a place where they can slow down and breathe.
          </p>
          <p className="body-copy">
            No matter what brings you here, you’ll be welcomed just as you are.
          </p>
          <p className="body-copy">
            My approach is rooted in a simple belief:
          </p>
          <p className="body-copy">
            <em>Come as you are.<br />Honor your body.</em>
          </p>
          <p className="body-copy">
            Together we’ll explore practices that help you reconnect with your breath, cultivate awareness, and discover a rhythm that supports your everyday life.
          </p>
          <div className={styles.actionRow}>
            <a 
              className="button button-primary" 
              href="#free-meditation"
              onClick={handleStartMeditation}
            >
              Begin Your Free 11-Day Meditation
            </a>
          </div>
          <p className="small">
            Muted video loop. Motion pauses automatically for reduced-motion settings.
          </p>
        </div>
      </div>
    </section>
  );
}
