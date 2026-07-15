# 02 Hero

## Purpose

Position Elizabeth as a private practice guide and route visitors to the free meditation first.

## Content

Use the copy in `homepage-copy.md`.

Headline:

A structured Kundalini practice for women ready to return to themselves.

Authority row:

- Method: Kundalini Yoga & Meditation
- Lineage: Atha Delray lineage
- Container: Private 40-day practice
- Formats: Private, group, and retreat work

Do not show unconfirmed credentials in the public page. Add "10+ years teaching" only after Elizabeth confirms it.

## Layout

Mobile:

- Copy first.
- CTAs stacked full width.
- Portrait image below.

Desktop:

- Two-column layout.
- Copy width: 50-56%.
- Image width: 34-42%.
- Keep the trust note close to CTAs.

## Image

Recommended: `elizabeth-portrait.jpeg` or a similarly calm portrait from Wix Media Manager.

## Wix IDs / Classes

- Section class: `.ea-hero`
- Media wrapper class for the portrait column: `.ea-hero__media`
- Primary CTA ID: `#primaryCTA`
- Secondary CTA ID: `#secondaryCTA`

## Motion

Use the soft entrance reveal from `section-classes.css` for the first hero copy group and portrait column only. The reveal must use opacity and transform, stay under 650ms, and respect `prefers-reduced-motion`.

## Conversion Rule

The primary CTA must visually dominate. The Aura Reset CTA should be available but secondary.

## Typography Rule

Keep hero type lighter than the first draft: around `clamp(56px, 6vw, 68px)` on desktop and 44px on mobile.
