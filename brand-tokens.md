# Brand Tokens

Use one restrained visual system. The site should feel calm, grounded, premium, selective, mature, and direct.

## CSS Tokens

```css
:root {
  --ea-bg: #f7f0e7;
  --ea-surface: #fffaf2;
  --ea-surface-strong: #efe1cf;
  --ea-ink: #2d241f;
  --ea-muted: #6f6257;
  --ea-border: rgba(45, 36, 31, 0.08);
  --ea-primary: #a76f2f;
  --ea-primary-hover: #8e5b24;
  --ea-primary-soft: #e7cfaa;
  --ea-clay: #8c4f35;
  --ea-success: #536e4e;
  --ea-warning: #9a6a25;
  --ea-danger: #8a3d32;
  --ea-focus: rgba(167, 111, 47, 0.25);
  --ea-font: "Inter", "Avenir Next", "Helvetica Neue", Arial, sans-serif;
  --ea-font-serif: "Cormorant Garamond", Georgia, serif;
  --ea-ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --ea-ease-luxury: cubic-bezier(0.16, 1, 0.3, 1);
  --ea-transition-duration: 450ms;
  --ea-shadow-calm: 0 24px 60px -15px rgba(45, 36, 31, 0.05),
                     0 12px 24px -10px rgba(45, 36, 31, 0.03);
  --ea-radius-sm: 4px;
  --ea-radius-md: 12px;
  --ea-radius-lg: 20px;
  --ea-section-y-mobile: 64px;
  --ea-section-y-desktop: 128px;
  --ea-container: 1160px;

  /* Responsive Custom Typography variables for Wix Studio (vw-based fluid scaling) */
  --ea-h1-size: clamp(56px, 5.28vw, 76px);
  --ea-h2-size: clamp(30px, 3.19vw, 46px);
  --ea-h3-size: clamp(20px, 1.8vw, 26px);
  --ea-nav-size: clamp(12px, 0.97vw, 15px);
  --ea-logo-size: clamp(18px, 1.46vw, 22px);
  --ea-btn-size: clamp(12px, 0.9vw, 14px);
  --ea-utility-size: clamp(12px, 0.9vw, 14px);
}
@media (max-width: 767px) {
  :root {
    --ea-h1-size: clamp(38px, 10vw, 56px);
    --ea-h2-size: clamp(26px, 6.5vw, 36px);
    --ea-h3-size: clamp(18px, 4.5vw, 22px);
    --ea-nav-size: clamp(13px, 3.2vw, 15px);
    --ea-logo-size: clamp(16px, 4.8vw, 20px);
    --ea-btn-size: clamp(12px, 3vw, 14px);
    --ea-utility-size: clamp(12px, 3vw, 14px);
  }
}
```

## Token Roles

- `--ea-bg`: warm neutral page background
- `--ea-surface`: soft card and form surface
- `--ea-ink`: primary text
- `--ea-muted`: secondary text
- `--ea-primary`: single primary action color
- `--ea-clay`: secondary earthy emphasis, used sparingly
- `--ea-border`: quiet boundaries for cards and form fields

## Section Rhythm

- Desktop standard sections: 128px vertical padding
- Desktop tight sections: 96px vertical padding
- Mobile standard sections: 64px vertical padding
- Mobile tight sections: 48px vertical padding
- Sticky header anchor offset: 96px desktop, 72px mobile

## Typography

Use two families for editorial contrast:
- Display / Headings: Cormorant Garamond for elegant serif hierarchy
- UI / Body text: Inter or Avenir Next for modern, clean readability

Hierarchy:

- Hero: 48-76px desktop, 38-48px mobile, 1.05 line-height, -0.02em tracking
- H2: 36-48px desktop, 30-36px mobile, 1.1 line-height, -0.015em tracking
- H3: 20-26px, 1.2 line-height
- Body: 17-19px, 1.6 line-height
- Small: 13-14px, 1.5 line-height
- Buttons: 16px, 600 weight, 0.02em tracking
- Eyebrows: 12px uppercase, 0.09em tracking

## Logo Identity

The Elizabeth Andrews identity is a pure typographic wordmark — no symbol, no icon.
Two lockup systems serve different placements:

### Route A — The Masthead

Used in: **website header/nav, horizontal placements**

- Text: `ELIZABETH ANDREWS` (all caps, single line)
- Typeface: Cormorant Garamond, weight 400
- Letter-spacing: `0.1em`
- Size: `clamp(11px, 0.83vw, 13px)` desktop, `clamp(10px, 2.6vw, 13px)` mobile
- Color: `--ea-ink` (#2d241f) on linen, or `--ea-surface` (#fffaf2) on dark
- CSS classes: `.logo .logo-masthead` (preview), `.ea-logo .ea-logo-masthead` (Wix)

### Route B — The Imprint

Used in: **footer, email headers, centered layouts**

- Layout: Stacked vertical — `ELIZABETH` (weight 300) over `ANDREWS` (weight 600)
- Typeface: Cormorant Garamond
- Letter-spacing: `0.08em`
- Size: `clamp(26px, 2.8vw, 36px)` desktop, `clamp(22px, 6vw, 30px)` mobile
- Color: `--ea-ink` (#2d241f)
- CSS classes: `.logo-imprint` (preview), `.ea-logo-imprint` (Wix)

### Usage Rules

1. Mark text always reads "Elizabeth Andrews" — no spiritual name in the mark
2. Clear space: minimum 1em on all sides of the wordmark
3. Minimum size: 10px (masthead), 18px per line (imprint)
4. Do not add a tagline to the mark itself
5. Do not combine with symbols, icons, or decorative elements
6. One-color reproduction: deep ink `#2d241f` or ochre `#a76f2f` only

## Image Direction

Use editorial portraits and teaching imagery:

- Hero: close, grounded portrait or meditation image.
- About: teaching or seated image to show authority.
- Aura Reset: calm, direct image with space for copy.

Avoid:

- Generic stock yoga images.
- Pastel fantasy backgrounds as primary imagery.
- Collages, stickers, or ornamental spiritual graphics.

## Accent Discipline

Only one primary color should command action. Use `--ea-primary` for:

- Primary CTA fill.
- One small eligibility badge.
- Focus rings.

Do not use the primary color for every heading, divider, icon, and card.
