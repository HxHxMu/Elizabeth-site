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
          <h1 style={{ fontFamily: "var(--ea-font-serif)", fontWeight: 400, fontSize: "var(--ea-h2-size)" }}>Your application has been received.</h1>
          <p style={{ color: "var(--ea-muted)", lineHeight: 1.6 }}>
            If it looks aligned, Elizabeth will reply with next steps to schedule an approval call. Applications are reviewed before payment — no further action is needed right now.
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
