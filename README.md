# Elizabeth Andrews | Kundalini Yoga, Meditation, Breathwork & Sound

Fresh website direction for Elizabeth Andrews / Gian Nihal — a warm, grounded, breathable alternative to the previous Wix-template conversion funnel.

**Branch:** `elizabeth-web-2` — totally separate design, not a redesign of `main`.

## Goal

Create trust, not pressure. When someone lands, they should feel: *I can exhale here. I do not have to perform here. I trust her. I would like to practice with her.*

The visible experience is invitation and rhythm, not a high-pressure funnel. A funnel exists underneath (free 11-day → application → conversation → payment) but is not the emotional lead.

## Site structure

**Homepage** `/` (12 sections):
1. Header (Elizabeth Andrews / Gian Nihal — minimal)
2. Hero (Come Home to Your Breath)
3. Opening philosophy quote (Breath is the first rhythm...)
4. Hi, I’m Elizabeth (intro + video)
5. Free 11-Day Meditation (lead capture)
6. About / Philosophy (Ancient Practices. Modern Lives.)
7. Testimonials (placeholder, no invented names)
8. Aura Reset (private 40-day container — warm, not salesy)
9. Groups / Events (Invite Elizabeth...)
10. FAQ (6 accordions)
11. Final CTA (Begin with one breath)
12. Footer (minimal, legal-safe)

**Dedicated pages:**
- `/apply-aura-reset` — warm application, reviewed before payment, checkboxes for boundaries
- `/event-request` — budget required, reviewed with care
- `/thank-you-meditation` — confirmation after free signup
- `/thank-you-application` — confirmation after application
- `/privacy-policy`, `/terms`, `/disclaimer`, `/refund-cancellation`, `/accessibility` — plain-language drafts via `app/[slug]/page.tsx` reading `legal/*.md`

**APIs:** `/api/meditation`, `/api/apply`, `/api/event` (mocked, log + 200, later wire to ConvertKit/Mailchimp/Klaviyo, Tally/Typeform, Stripe, Calendly)

## Brand & tone

Warm, grounded, wise, inclusive, curious, emotionally intelligent, authentic, calm, modern, trauma-informed, inviting, human, breathable. Not performative, guru-like, mystical, clinical, sales-driven, scarce, or spiritually inflated.

Use more: breath, rhythm, presence, practice, curiosity, connection, discernment, community, nature, embodiment, gentle consistency, returning to yourself, listening, come as you are, honor your body, one breath at a time.

Avoid: transformation, high vibration, awaken your highest self, manifest, breakthrough, luxury wellness, urgency/scarcity, broken/fixed framing, medical/therapy claims.

Audience: inclusive — people, students, practitioners, those returning to practice, anyone seeking breath/rhythm/presence. Do not list all groups repeatedly; do not default to women-only language.

## Visual system

- Warm cream / bone `#fdf9f3` / `#fbf5eb`, soft earth, sage `#7a8178`/`#8e9e8f`, clay `#b07d5a`, ochre `#d4b89a`, muted teal `#7a9a9a`, ink `#2e251f`
- Generous whitespace, `clamp(48-72px)` mobile / `80-120px` desktop sections, 16/24px radius, soft shadows
- Cormorant Garamond (serif) + Inter (sans), editorial photo treatment, quiet motion only, no carousels/sliders/noise

## Routing

- `Begin Your Free 11-Day Meditation` → `#free-meditation`
- `Learn About Aura Reset` → `#aura-reset` (hero secondary) / `Apply for Aura Reset` → `/apply-aura-reset`
- `Submit an Event Request` → `/event-request`
- Free form → `/thank-you-meditation`, Aura application → `/thank-you-application`

## Legal

Drafts in `legal/` state: services are spiritual practice/education, not therapy/medical/diagnosis/crisis; Elizabeth does not diagnose/treat/cure; energy/aura/nervous system language is spiritual/educational, not medical. Keep disclaimers intact on footer + application forms.

## Photography direction

Use authentic moments: laughing with students, teaching, meditating naturally, gong, walking outdoors, conversing after class. Avoid generic yoga stock, luxury spa, over-edited glow, AI skin, guru/beach clichés. Hero uses smiling direct-gaze portrait (`/assets/elizabeth-white.jpeg`).

## Technical

- Next.js 14, App Router, TypeScript, CSS Modules + `app/globals.css`, no Wix/Velo, no member portal
- Accessible: semantic headings, contrast, keyboard forms, alt text, no text in images, FAQ accordions with `aria-expanded`/`aria-controls`
- SEO: Homepage title `Elizabeth Andrews | Kundalini Yoga, Meditation, Breathwork & Sound`, description as in brief; Aura Reset title `Aura Reset | Elizabeth Andrews`
- Responsive: mobile-first, 360/390/430/600/820/1024/1366/1440/1920 no horizontal scroll, header simplifies on mobile

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

No secrets in repo — use `.env.local` for provider keys.

## Previous template

`main` retains the earlier conversion-focused template (Model B). This branch is a fresh direction based on Elizabeth’s voice, philosophy, and feedback — not a copy of `preview/index.html`.

