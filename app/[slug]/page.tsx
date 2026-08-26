import React from "react";
import { notFound } from "next/navigation";
import fs from "fs";
import path from "path";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { parseMarkdown } from "../../lib/markdown";

interface LegalPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return [
    { slug: "privacy-policy" },
    { slug: "terms" },
    { slug: "disclaimer" },
    { slug: "refund-cancellation" },
    { slug: "accessibility" },
    { slug: "cookie-notice" },
  ];
}

export default async function LegalPage({ params }: LegalPageProps) {
  const { slug } = params;

  // Validate slug against our legal files
  const allowedSlugs = ["privacy-policy", "terms", "disclaimer", "refund-cancellation", "accessibility", "cookie-notice"];
  if (!allowedSlugs.includes(slug)) {
    notFound();
  }

  // Load the markdown file
  const filePath = path.join(process.cwd(), "legal", `${slug}.md`);
  
  let fileContent = "";
  try {
    fileContent = fs.readFileSync(filePath, "utf-8");
  } catch (error) {
    console.error(`Error reading legal markdown file for slug: ${slug}`, error);
    notFound();
  }

  const parsedContent = parseMarkdown(fileContent);

  return (
    <>
      <Header />
      <main style={{ paddingBlock: "var(--ea-section-y-desktop)", minHeight: "60vh", background: "var(--ea-surface)" }}>
        <article className="container" style={{ maxWidth: "720px", marginInline: "auto" }}>
          {parsedContent}
        </article>
      </main>
      <Footer />
    </>
  );
}
