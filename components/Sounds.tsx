import React from "react";
import styles from "./Sounds.module.css";

const PLAYLISTS = [
  { id: "2S1jm1Py2aDhpsfenNx43q", title: "Between Earth and Voice — Adi Shakti" },
  { id: "5Is5D9PnwyptbWiCM8OKgJ", title: "Autumn Ardas" },
  { id: "2nV6gXjbNGjoeHPqXqWJa1", title: "Aquarian Sadhana 2026" },
  { id: "0wpapwtWgXXwVBZzgymR11", title: "Momentum of Fire — Sum Sol ’26" },
];

const USER_URL = "https://open.spotify.com/user/revolutionnumb09";

export default function Sounds() {
  return (
    <section className={`section ${styles.soundsSection}`} id="sounds" aria-labelledby="sounds-heading">
      <div className="container">
        <div className={styles.header}>
          <p className="eyebrow">Sound & Practice</p>
          <h2 id="sounds-heading">Practice with Elizabeth’s Playlists</h2>
          <p className={styles.lead}>
            Curated sound for Kundalini Yoga, breathwork, and meditation — gentle, grounded, and chosen for private practice in Palm Beach County, at Atha Yoga Shala, and online. Open any playlist to play directly or follow on Spotify.
          </p>
        </div>

        <div className={styles.grid}>
          {PLAYLISTS.map((pl) => (
            <article key={pl.id} className={styles.card}>
              <div className={styles.embedWrap}>
                <iframe
                  title={`Spotify playlist ${pl.id}`}
                  src={`https://open.spotify.com/embed/playlist/${pl.id}?utm_source=generator&theme=0`}
                  width="100%"
                  height="352"
                  frameBorder="0"
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                />
              </div>
              <div className={styles.cardFooter}>
                <span>Spotify · Playlist</span>
                <a
                  className="button button-secondary"
                  href={`https://open.spotify.com/playlist/${pl.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ minHeight: 44, padding: "12px 16px", fontSize: 12, display: "inline-flex", alignItems: "center", justifyContent: "center" }}
                >
                  Open in Spotify
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.followRow}>
          <a
            className="button button-secondary"
            href={USER_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow Elizabeth on Spotify"
          >
            Follow on Spotify
          </a>
        </div>
      </div>
    </section>
  );
}
