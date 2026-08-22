import type { Metadata } from "next";
import ApplyAuraResetClient from "./ApplyAuraResetClient";

export const metadata: Metadata = {
  title: "Aura Reset | Elizabeth Andrews",
  description: "Apply for Elizabeth Andrews’ private 40-day Kundalini Yoga and meditation practice container.",
};

export default function Page() {
  return <ApplyAuraResetClient />;
}
