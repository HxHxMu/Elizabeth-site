# Site Map

## Homepage

Path: `/`

Purpose: Convert aligned visitors into the free 11-day meditation while presenting Aura Reset as a selective paid container.

Sections:

1. Header
2. Hero
3. About Elizabeth
4. Free 11-Day Meditation
5. The 40-Day Aura Reset
6. Who It's For
7. Who It's Not For
8. Privates / Groups / Events
9. FAQ
10. Final CTA
11. Minimal footer
12. Sticky mobile CTA bar

## Funnel Interactions

Homepage hosts in-page modals for quick conversion, but dedicated routes are the canonical utility pages (Model B).

### `/#free-meditation` — Free 11-Day Meditation (homepage)

Inline form `#freeMeditationForm` on `/` at `/#free-meditation`; also reachable as a section. Successful submit on the dedicated flow redirects to `/thank-you-meditation`.

### `/apply-aura-reset` — Aura Reset Application (dedicated route)

Dedicated page hosting the Aura Reset application form, eligibility reminders, container rules, and disclaimer. Triggered from `#auraApplicationButton` and `#secondaryCTA` (both link to this route). On success → `/thank-you-application`.

### `/event-request` — Event Request (dedicated route)

Dedicated page for groups, private events, and retreats (requires budget field). Triggered from `#eventCTA`. On success → `/thank-you-application`.

### `/thank-you-meditation`

Confirmation after free meditation signup. Primary message: "Your first meditation email is on its way." CTA: "Return to the homepage".

### `/thank-you-application`

Confirmation after Aura Reset or event request submission. Primary message: "Your application has been received. If it looks aligned, Elizabeth will reply with next steps." CTA: "Return to the homepage".

### Modals on `/` (progressive enhancement)

Homepage also exposes the same forms in modals (Aura Reset / Event Request) for in-page conversion without navigation; modal success can show inline confirmation or redirect to the same thank-you routes.

### `/privacy-policy`

Purpose: Privacy disclosure for forms, email sequence, payment links, and scheduling links.

### `/terms`

Purpose: Website terms plus Aura Reset purchase boundaries.

## Navigation Rules

- Header should include only: Free Meditation, Aura Reset, Events, FAQ.
- Primary header CTA: Start the Free 11-Day Meditation.
- Do not add blog, shop, social feed, course library, or unrelated service pages.
