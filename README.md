# Elizabeth Andrews / Gian Nihal — Next.js Site

Single-page conversion site built with Next.js (React). Former Wix Studio template assets are retained in `preview/`, `css/`, `velo/`, and `wix-studio-build-guide.md` for reference only — the Wix build path is deprecated.

## Goal

Build a boundary-and-conversion system for Elizabeth, not a broad yoga brochure.

The funnel is:

Visitor -> Free 11-Day Meditation signup -> Email sequence -> Aura Reset application -> Approval call -> Stripe/Wix payment -> Intake form -> 40-day container.

## Primary CTAs

- Primary: Start the Free 11-Day Meditation
- Secondary: Apply for Aura Reset
- Third: Submit an Event Request

## Package Contents

- `site-map.md` - main page, legal pages, and utility routes (`/apply-aura-reset`, `/event-request`, `/thank-you-*`)
- `brand-tokens.md` - brand token contract (canonical values mirrored in `app/globals.css`)
- `homepage-copy.md` - complete one-page copy
- `homepage-wireframe.md` - section order and responsive structure
- `section-specs/` - section-by-section implementation specs
- `forms/` - form schemas and qualification rules
- `emails/` - 11-day meditation sequence plus Aura Reset invitation
- `legal/` - disclaimer, privacy, and terms draft copy (served via `app/[slug]/page.tsx`)
- `qa/` - mobile, funnel, and launch checklists
- `preview/` - static HTML review preview / visual reference (not a build target)
- `css/` - legacy Wix CSS (reference only, not used by Next.js build)
- `velo/` - legacy Velo examples (reference only, not used by Next.js build)
- `wix-studio-build-guide.md` - legacy Wix Studio guide (deprecated, reference only)

## Implementation Notes

Next.js is the build target. `app/page.tsx` is a single long-scroll homepage; `app/[slug]/page.tsx` serves legal pages; funnel interactions are handled both as in-page modals on `/` and as dedicated routes (`/apply-aura-reset`, `/event-request`, `/thank-you-meditation`, `/thank-you-application`) with `app/api/*` handlers. The static preview in `preview/` is a visual reference only.

Keep integrations modular: form provider, payment link, scheduler, and email provider can be swapped without changing the page strategy.

Do not hardcode secrets or API keys. Use environment variables (`.env.local`, Vercel env) and provider dashboards/native integrations for private credentials.

## Anchor / Element IDs (Next.js)

These IDs are retained for anchor navigation, tests, and QA targeting (homepage + utility routes):

- `#freeMeditationForm`
- `#freeMeditationSubmit`
- `#auraApplicationButton` → links to `/apply-aura-reset`
- `#eventRequestForm`
- `#stickyMobileCTA`
- `#primaryCTA`
- `#secondaryCTA` → links to `/apply-aura-reset`

## Conversion Principle

The page should make the free meditation easy to start and the paid container selective to enter. Strong candidates should feel clear and invited. Bad-fit visitors should self-select out before they consume Elizabeth's time.
