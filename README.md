# Elizabeth Andrews / Gian Nihal Wix Studio Package

Developer-ready implementation package for a one-page conversion website built in Wix Studio with Velo enabled.

## Goal

Build a boundary-and-conversion system for Elizabeth, not a broad yoga brochure.

The funnel is:

Visitor -> Free 11-Day Meditation signup -> Email sequence -> Aura Reset application -> Approval call -> Stripe/Wix payment -> Intake form -> 40-day container.

## Primary CTAs

- Primary: Start the Free 11-Day Meditation
- Secondary: Apply for Aura Reset
- Third: Submit an Event Request

## Package Contents

- `wix-studio-build-guide.md` - build workflow and Wix Studio setup notes
- `site-map.md` - main page and utility page structure
- `brand-tokens.md` - brand token contract for Wix styles and CSS
- `homepage-copy.md` - complete one-page copy
- `homepage-wireframe.md` - section order and responsive structure
- `section-specs/` - section-by-section implementation specs
- `css/` - `global.css`, section classes, and sticky mobile CTA CSS
- `velo/` - Velo examples for lead capture, applications, event requests, and analytics
- `forms/` - form schemas and qualification rules
- `emails/` - 11-day meditation sequence plus Aura Reset invitation
- `legal/` - disclaimer, privacy, and terms draft copy
- `qa/` - mobile, funnel, and launch checklists
- `preview/` - static HTML review preview using local supplied Elizabeth imagery

## Implementation Notes

This package is intentionally Wix-first. Do not rebuild the final site as React, Next.js, Webflow, Squarespace, or a generic static site. The static preview is only a review aid.

Use Wix Studio sections, global CSS classes, named element IDs, and Velo snippets. Keep integrations modular: form provider, payment link, scheduler, and email provider can be swapped without changing the page strategy.

Do not hardcode secrets or API keys. Use Wix Secrets Manager, provider dashboards, or native integrations for private credentials.

## Required Element IDs

Create these IDs in Wix Studio so the CSS and Velo snippets can target them:

- `#freeMeditationForm`
- `#freeMeditationSubmit`
- `#auraApplicationButton`
- `#eventRequestForm`
- `#stickyMobileCTA`
- `#primaryCTA`
- `#secondaryCTA`

## Conversion Principle

The page should make the free meditation easy to start and the paid container selective to enter. Strong candidates should feel clear and invited. Bad-fit visitors should self-select out before they consume Elizabeth's time.
