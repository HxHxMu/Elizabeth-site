"use client";

import React, { useEffect, useState } from "react";
import styles from "./FeaturedPost.module.css";

const FALLBACK_POST = {
  permalink: "https://www.instagram.com/kundalini_aura/reel/DbJYxdzS3Qg/",
  profileUrl: "https://www.instagram.com/kundalini_aura/",
  handle: "@kundalini_aura",
  caption:
    "A quiet moment of practice from Palm Beach County — breath, sound, and presence. Follow along for daily reflections on Kundalini Yoga and meditation from Elizabeth. Sensorium — Conscious Breath panel: Breathing keeps us alive. Conscious breathing teaches us how to live.",
  dateLabel: "July 23, 2026",
  imageSrc: "/assets/featured-post.jpg" as string | null,
  imageAlt: "Elizabeth Andrews — Sensorium Conscious Breath panel, Kundalini Yoga Palm Beach County — Instagram reel preview",
};

type Post = typeof FALLBACK_POST & { dateLabel: string };

export default function FeaturedPost() {
  const [post, setPost] = useState<Post>({ ...FALLBACK_POST });
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/instagram/latest", { cache: "no-store" });
        if (!res.ok) return;
        const data = await res.json();
        if (cancelled || !data?.caption) return;
        setPost({
          permalink: data.permalink || FALLBACK_POST.permalink,
          profileUrl: data.profileUrl || FALLBACK_POST.profileUrl,
          handle: data.handle ? `@${String(data.handle).replace(/^@/, "")}` : FALLBACK_POST.handle,
          caption: data.caption || FALLBACK_POST.caption,
          imageSrc: data.media_url || FALLBACK_POST.imageSrc,
          imageAlt: FALLBACK_POST.imageAlt,
          dateLabel: data.timestamp ? new Date(data.timestamp).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }) : FALLBACK_POST.dateLabel,
        });
        setIsLive(true);
      } catch {
        // silent fallback to static copy
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className={`section ${styles.featuredSection}`} id="latest-post" aria-labelledby="featured-post-heading">
      <div className="container">
        <div className={styles.grid}>
          <a
            href={post.permalink}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.mediaLink}
            aria-label="Preview Sensorium conscious breath reel — opens on Instagram"
          >
            <div className={styles.media} aria-hidden={post.imageSrc ? undefined : true}>
              {post.imageSrc ? (
                <img src={post.imageSrc} alt={post.imageAlt} loading="lazy" decoding="async" />
              ) : (
                <div className={styles.mediaPlaceholder} aria-hidden="true">
                  <span className={styles.placeholderLabel}>Sensorium — Conscious Breath</span>
                  <span className={styles.placeholderSub}>Tap preview to watch reel</span>
                  <span className={styles.playOverlay} aria-hidden="true">
                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="14" cy="14" r="14" fill="rgba(45,36,31,0.72)" />
                      <path d="M11 9L19 14L11 19V9Z" fill="white" />
                    </svg>
                  </span>
                </div>
              )}
              <span className={styles.previewBadge}>Preview · On-page</span>
            </div>
          </a>

          <div className={styles.copyStack}>
            <p className="eyebrow">From the Feed {isLive ? "· Live" : ""}</p>
            <h2 id="featured-post-heading">Latest from Elizabeth</h2>
            <p className={styles.caption}>{post.caption}</p>

            <div className={styles.meta}>
              <span>{post.dateLabel}</span>
              <span aria-hidden="true">·</span>
              <a href={post.profileUrl} target="_blank" rel="noopener noreferrer">
                {post.handle} on Instagram
              </a>
            </div>

            <div className={styles.actions}>
              <a className="button button-secondary" href={post.permalink} target="_blank" rel="noopener noreferrer">
                View post on Instagram
              </a>
              <a
                className="button button-primary"
                href={post.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Elizabeth on Instagram"
              >
                Follow on Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
