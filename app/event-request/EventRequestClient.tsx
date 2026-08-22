"use client";

import React from "react";
import { useRouter } from "next/navigation";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import EventRequestForm from "../../components/EventRequestForm";

export default function EventRequestClient() {
  const router = useRouter();
  return (
    <>
      <Header />
      <main style={{ paddingBlock: "var(--ea-section-y-desktop)", minHeight: "60vh", background: "var(--ea-bg)" }}>
        <div className="container-narrow">
          <div style={{ display: "grid", gap: 16, marginBottom: 32, textAlign: "center" }}>
            <p className="eyebrow">Gatherings</p>
            <h1 style={{ fontFamily: "var(--ea-font-serif)", fontSize: "var(--ea-h2-size)", maxWidth: "24ch", marginInline: "auto" }}>Invite Elizabeth to Guide a Group or Event</h1>
            <p className="body-copy" style={{ marginInline: "auto", textAlign: "center" }}>These gatherings are reviewed with care to make sure the setting, intention, and format are aligned. Please include your budget so the request can be considered with discernment.</p>
          </div>
          <div className="panel" style={{ padding: "clamp(20px, 3vw, 32px)" }}>
            <EventRequestForm onCancel={() => router.push("/")} onSuccess={() => router.push("/thank-you-application")} />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
