"use client";

import React from "react";
import { useRouter } from "next/navigation";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import AuraApplicationForm from "../../components/AuraApplicationForm";

export default function ApplyAuraResetPage() {
  const router = useRouter();

  return (
    <>
      <Header />
      <main style={{ paddingBlock: "var(--ea-section-y-desktop)", minHeight: "60vh", background: "var(--ea-surface)" }}>
        <div className="container" style={{ maxWidth: "720px", marginInline: "auto" }}>
          <AuraApplicationForm
            onCancel={() => router.push("/")}
            onSuccess={() => router.push("/thank-you-application")}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
