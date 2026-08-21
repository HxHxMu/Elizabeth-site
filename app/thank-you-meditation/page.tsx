import React from "react";
import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function ThankYouMeditationPage() {
  return (
    <>
      <Header />
      <main style={{ paddingBlock: "var(--ea-section-y-desktop)", minHeight: "60vh", background: "var(--ea-surface)", display: "grid", placeItems: "center" }}>
        <div className="container" style={{ maxWidth: "640px", marginInline: "auto", textAlign: "center", display: "grid", gap: "16px" }}>
          <div style={{ fontSize: "32px" }}>✓</div>
          <h1 style={{ fontFamily: "var(--ea-font-serif)", fontWeight: 400, fontSize: "var(--ea-h2-size)" }}>Your first meditation email is on its way.</h1>
          <p style={{ color: "var(--ea-muted)", lineHeight: 1.6 }}>
            Check your inbox for the confirmation and Day 01. If you don&apos;t see it, check spam/promotions and add Elizabeth to your contacts.
          </p>
          <Link href="/" className="button button-primary" style={{ justifySelf: "center", marginTop: "8px" }}>
            Return to the homepage
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
