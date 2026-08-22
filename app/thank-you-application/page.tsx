import React from "react";
import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function ThankYouApplicationPage() {
  return (
    <>
      <Header />
      <main style={{ paddingBlock: "var(--ea-section-y-desktop)", minHeight: "60vh", background: "var(--ea-surface)", display: "grid", placeItems: "center" }}>
        <div className="container" style={{ maxWidth: "640px", marginInline: "auto", textAlign: "center", display: "grid", gap: "16px" }}>
          <div style={{ fontSize: "32px" }}>✓</div>
          <h1 style={{ fontFamily: "var(--ea-font-serif)", fontWeight: 400, fontSize: "var(--ea-h2-size)" }}>Thank you for sharing a little about yourself.</h1>
          <p style={{ color: "var(--ea-muted)", lineHeight: 1.6 }}>
            Your application has been received with care. If the timing and format feel aligned, Elizabeth will be in touch to invite you to a conversation. No further action is needed right now.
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
