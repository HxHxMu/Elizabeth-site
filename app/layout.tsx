import type { Metadata, Viewport } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kundaliniaura.com"),
  title: "Kundalini Yoga Palm Beach County | Private Kundalini & Sound Healing — Elizabeth Andrews (Atha Yoga Shala, Delray Beach)",
  description: "Elizabeth Andrews — Level 2 Kundalini Yoga Instructor in Palm Beach County. Private concierge sessions, sound healing & meditation at Atha Yoga Shala Delray Beach and online. Begin with the free 11-day meditation.",
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  alternates: { canonical: "https://kundaliniaura.com" },
  openGraph: {
    url: "https://kundaliniaura.com",
    siteName: "Kundalini Aura — Elizabeth Andrews",
    locale: "en_US",
    type: "website",
    title: "Kundalini Yoga Palm Beach County | Private Kundalini & Sound Healing — Elizabeth Andrews",
    description: "Private concierge sessions, sound healing & meditation in Palm Beach County and online, and group classes at Atha Yoga Shala, Delray Beach.",
  },
  twitter: { card: "summary_large_image" },
};



export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      { "@type": "Question", name: "Do I need experience with Kundalini Yoga?", acceptedAnswer: { "@type": "Answer", text: "No. You only need willingness, curiosity, and the ability to listen to your body. Elizabeth will guide the practice clearly." } },
      { "@type": "Question", name: "What is the free 11-day meditation?", acceptedAnswer: { "@type": "Answer", text: "It is a gentle email-based journey with a short guided meditation, simple breath or mantra focus, and a note from Elizabeth each day." } },
      { "@type": "Question", name: "Is Aura Reset therapy?", acceptedAnswer: { "@type": "Answer", text: "No. Aura Reset is a Kundalini Yoga and meditation practice container. It is not therapy, medical care, diagnosis, treatment, or crisis support." } },
      { "@type": "Question", name: "How does Aura Reset work?", acceptedAnswer: { "@type": "Answer", text: "Aura Reset is a private 40-day practice container with personal guidance, private sessions, a custom practice recording, and limited support between sessions." } },
      { "@type": "Question", name: "Why is there an application?", acceptedAnswer: { "@type": "Answer", text: "Because the work is personal. The application helps Elizabeth understand what you are seeking and whether the container feels aligned for both of you." } },
      { "@type": "Question", name: "Can I invite Elizabeth to a group or retreat?", acceptedAnswer: { "@type": "Answer", text: "Yes. Event and group requests are reviewed separately. Please include the date, location, group size, session length, and budget." } },
    ],
  };
  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    "@id": "https://kundaliniaura.com/#identity",
    name: "Elizabeth Andrews — Kundalini Yoga",
    description: "Level 2 Kundalini Yoga Instructor offering private concierge sessions, sound healing and meditation in Palm Beach County and online, and group classes at Atha Yoga Shala, Delray Beach.",
    url: "https://kundaliniaura.com",
    areaServed: { "@type": "AdministrativeArea", name: "Palm Beach County, FL" },
    address: { "@type": "PostalAddress", addressLocality: "Delray Beach", addressRegion: "FL", addressCountry: "US", streetAddress: "Atha Yoga Shala, Delray Beach" },
    sameAs: ["https://www.instagram.com/kundalini_aura", "https://open.spotify.com/user/revolutionnumb09"],
  };
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
      <body style={{
        fontFamily: "var(--ea-font)",
      }}>
        <a href="#top" className="skip-link">Skip to main content</a>
        {/* Style bridge for next/font variables */}
        <style dangerouslySetInnerHTML={{__html: `
          :root {
            --ea-font: var(--font-sans), sans-serif;
            --ea-font-sans: var(--font-sans), sans-serif;
            --ea-font-serif: var(--font-serif), serif;
          }
        `}} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }} />
        {children}
      </body>
    </html>
  );
}
