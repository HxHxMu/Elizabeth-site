import React from "react";
import Link from "next/link";

/**
 * A simple, lightweight utility to parse the specific Markdown features
 * used in our legal documents into React elements.
 */
export function parseMarkdown(markdown: string): React.JSX.Element[] {
  // Normalize line endings
  const normalized = markdown.replace(/\r\n/g, "\n");
  
  // Split into blocks by double newlines
  const blocks = normalized.split(/\n\n+/);
  
  return blocks.map((block, index) => {
    const trimmed = block.trim();
    if (!trimmed) return <React.Fragment key={index} />;

    // Horizontal Rule
    if (trimmed === "---") {
      return <hr key={index} style={{ marginBlock: "32px", border: "0", borderTop: "1px solid var(--ea-border)" }} />;
    }

    // Blockquote
    if (trimmed.startsWith(">")) {
      const content = trimmed.substring(1).trim();
      return (
        <blockquote 
          key={index} 
          style={{
            borderLeft: "3px solid var(--ea-primary)",
            paddingLeft: "16px",
            color: "var(--ea-primary)",
            fontStyle: "italic",
            marginBlock: "24px",
            fontSize: "15px"
          }}
        >
          {renderInlineStyles(content)}
        </blockquote>
      );
    }

    // Headings
    if (trimmed.startsWith("# ")) {
      return <h1 key={index} style={{ fontSize: "var(--ea-h2-size)", marginBlock: "24px 16px", fontFamily: "var(--ea-font-serif)", fontWeight: 450 }}>{renderInlineStyles(trimmed.substring(2))}</h1>;
    }
    if (trimmed.startsWith("## ")) {
      return <h2 key={index} style={{ fontSize: "var(--ea-h3-size)", marginBlock: "24px 16px", fontFamily: "var(--ea-font-serif)", fontWeight: 450 }}>{renderInlineStyles(trimmed.substring(3))}</h2>;
    }
    if (trimmed.startsWith("### ")) {
      return <h3 key={index} style={{ fontSize: "18px", marginBlock: "20px 12px", fontFamily: "var(--ea-font-serif)", fontWeight: 500 }}>{renderInlineStyles(trimmed.substring(4))}</h3>;
    }

    // Lists (unordered)
    if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      const items = trimmed.split(/\n[*-]\s+/).map(item => item.replace(/^[*-]\s+/, ""));
      return (
        <ul key={index} style={{ paddingLeft: "24px", marginBlock: "16px", display: "grid", gap: "8px" }}>
          {items.map((item, itemIdx) => (
            <li key={itemIdx} style={{ color: "var(--ea-muted)", lineHeight: "1.6" }}>
              {renderInlineStyles(item)}
            </li>
          ))}
        </ul>
      );
    }

    // Standard Paragraph
    return (
      <p key={index} style={{ color: "var(--ea-muted)", lineHeight: "1.6", marginBlock: "16px" }}>
        {renderInlineStyles(trimmed)}
      </p>
    );
  });
}

function renderInlineStyles(text: string): React.ReactNode[] {
  // Simple regex parser for bold (**), italic (*), and links [text](url)
  const parts: React.ReactNode[] = [];
  let currentText = text;
  let key = 0;

  while (currentText) {
    const boldMatch = currentText.match(/\*\*([^*]+)\*\*/);
    const italicMatch = currentText.match(/\*([^*]+)\*/);
    const linkMatch = currentText.match(/\[([^\]]+)\]\(([^)]+)\)/);

    const matches = [
      { type: "bold", index: boldMatch?.index ?? -1, length: boldMatch ? boldMatch[0].length : 0, match: boldMatch },
      { type: "italic", index: italicMatch?.index ?? -1, length: italicMatch ? italicMatch[0].length : 0, match: italicMatch },
      { type: "link", index: linkMatch?.index ?? -1, length: linkMatch ? linkMatch[0].length : 0, match: linkMatch }
    ].filter(m => m.index !== -1);

    if (matches.length === 0) {
      parts.push(<span key={key++}>{currentText}</span>);
      break;
    }

    // Sort by earliest match
    matches.sort((a, b) => a.index - b.index);
    const firstMatch = matches[0];

    // Push preceding text
    if (firstMatch.index > 0) {
      parts.push(<span key={key++}>{currentText.substring(0, firstMatch.index)}</span>);
    }

    // Push matched styled element
    if (firstMatch.type === "bold" && firstMatch.match) {
      parts.push(<strong key={key++}>{firstMatch.match[1]}</strong>);
    } else if (firstMatch.type === "italic" && firstMatch.match) {
      parts.push(<em key={key++}>{firstMatch.match[1]}</em>);
    } else if (firstMatch.type === "link" && firstMatch.match) {
      const linkText = firstMatch.match[1];
      const linkUrl = firstMatch.match[2];
      const isInternal = linkUrl.startsWith("/");
      
      if (isInternal) {
        parts.push(
          <Link key={key++} href={linkUrl} style={{ color: "var(--ea-primary)", textDecoration: "underline" }}>
            {linkText}
          </Link>
        );
      } else {
        parts.push(
          <a key={key++} href={linkUrl} target="_blank" rel="noopener noreferrer" style={{ color: "var(--ea-primary)", textDecoration: "underline" }}>
            {linkText}
          </a>
        );
      }
    }

    // Truncate processed text
    currentText = currentText.substring(firstMatch.index + firstMatch.length);
  }

  return parts;
}
