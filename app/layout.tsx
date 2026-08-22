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
  title: "Elizabeth Andrews / Gian Nihal — Come Home to Your Breath",
  description: "Kundalini Yoga, meditation, breathwork and sound with Elizabeth Andrews. A gentle 11-day meditation and private practice containers — come as you are.",
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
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
  return (
    <html lang="en">
      <body className={`${inter.variable} ${cormorant.variable}`} style={{
        fontFamily: "var(--ea-font)",
      }}>
        {/* Style bridge for next/font variables */}
        <style dangerouslySetInnerHTML={{__html: `
          :root {
            --ea-font: var(--font-sans), sans-serif;
            --ea-font-serif: var(--font-serif), serif;
          }
        `}} />
        {children}
      </body>
    </html>
  );
}
