"use client";

import React from "react";
import { useRouter } from "next/navigation";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import AuraApplicationForm from "../../components/AuraApplicationForm";

export default function ApplyAuraResetClient() {
  const router = useRouter();
  return (
    <>
      <Header />
      <main style={{ paddingBlock: "var(--ea-section-y-desktop)", minHeight: "60vh", background: "var(--ea-bg)" }}>
        <div className="container-narrow">
          <div style={{ display: "grid", gap: 16, marginBottom: 32, textAlign: "center" }}>
            <p className="eyebrow">Private guidance</p>
            <h1 style={{ fontFamily: "var(--ea-font-serif)", fontSize: "var(--ea-h2-size)", maxWidth: "24ch", marginInline: "auto" }}>Apply for Aura Reset</h1>
            <p className="body-copy" style={{ marginInline: "auto", textAlign: "center" }}>A warm, clear application — reviewed with care before payment. You’ll be invited to a conversation if the timing and format feel aligned.</p>
          </div>
          <div className="panel" style={{ padding: "clamp(20px, 3vw, 32px)" }}>
            <AuraApplicationForm onCancel={() => router.push("/")} onSuccess={() => router.push("/thank-you-application")} />
          </div>
          <p className="small" style={{ marginTop: 16, textAlign: "center" }}>The Aura Reset is a Kundalini Yoga and meditation practice container. It is not therapy, medical care, diagnosis, treatment, or crisis support.</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
