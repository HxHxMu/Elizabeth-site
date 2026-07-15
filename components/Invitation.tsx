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
          <p className="eyebrow">Personal invitation</p>
          <h2>A short hello before you begin.</h2>
          <p className="lead">
            Elizabeth&apos;s invitation is simple: begin with daily practice before deciding whether a private container is right.
          </p>
          <p className="body-copy">
            Watch her welcome, then start with the free 11-day meditation. If the rhythm feels aligned, the Aura Reset application is the next step.
          </p>
          <div className={styles.actionRow}>
            <a 
              className="button button-primary" 
              href="#free-meditation"
              onClick={handleStartMeditation}
            >
              Start the Free 11-Day Meditation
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
