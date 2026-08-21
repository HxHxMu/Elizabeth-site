# Wix Studio Build Guide — DEPRECATED

> **Deprecated:** This guide described the original Wix Studio + Velo build path. The project now ships as a Next.js site with dedicated routes (`/apply-aura-reset`, `/event-request`, `/thank-you-*`) plus homepage modals. Retained for reference only — do not use for new builds. For Next.js setup, see `README.md` and `site-map.md`.

# Wix Studio Build Guide (Legacy — Reference Only)

## 1. Project Setup

1. Create a new Wix Studio site.
2. Enable Velo.
3. Add a single long-scroll homepage.
4. Add the utility pages listed in `site-map.md`.
5. Add custom CSS using the contents of `css/global.css`, then layer `css/section-classes.css` and `css/mobile-sticky-cta.css`.
6. Use the tokens in `brand-tokens.md` for theme colors, text styles, button styles, and spacing.
7. Upload the supplied Elizabeth photography into Wix Media Manager.

## 2. Page Strategy

Build the homepage as a selective funnel:

1. Establish Elizabeth's positioning.
2. Offer the free 11-day meditation as the low-friction first step.
3. Present Aura Reset as a private, bounded container.
4. State who it is for and not for.
5. Route group/event inquiries away from the private-client funnel.
6. Close with the free meditation CTA and a secondary application path.

## 3. Wix Studio Section Order

Use the exact section order in `homepage-wireframe.md`. Avoid extra sections unless Elizabeth approves them.

Recommended section names in Wix:

- `section-header`
- `section-hero`
- `section-about`
- `section-free-meditation`
- `section-aura-reset`
- `section-fit-not-fit`
- `section-groups-events`
- `section-faq`
- `section-final-cta`
- `section-footer`
- `sticky-mobile-cta`

## 4. Forms

Acceptable implementation paths:

- Wix Forms for simple capture and application forms.
- Tally or Typeform embeds for faster iteration.
- Custom Wix input fields plus Velo if qualification logic should run before redirect.

Recommended:

- Use Wix Forms or custom Wix inputs for the free meditation form.
- Use Tally or Typeform for Aura Reset application if Elizabeth wants application review and notification workflows quickly.
- Use a separate event request form so private-client leads and group inquiries do not mix.

## 5. Email Sequence

Use `emails/` as source copy for Wix Email Marketing, Mailchimp, ConvertKit, or Klaviyo.

Automation:

- Trigger `00-confirmation.md` immediately after free signup.
- Send day 01 through day 11 daily.
- Send `day-12-aura-reset-invite.md` after the sequence.
- Tag subscribers: `free-11-day-meditation`.
- Tag applicants: `aura-reset-applied`.
- Tag event leads: `event-request`.

## 6. Payment and Scheduling

Do not put payment before approval.

Recommended flow:

1. Visitor submits Aura Reset application.
2. Elizabeth reviews.
3. Approved applicant gets Calendly link for approval call.
4. After the call, Elizabeth sends Stripe payment link or Wix Payments invoice.
5. After paid-in-full confirmation, send the intake form.

## 7. Velo Wiring

Use files in `velo/` as examples. They are deliberately commented at integration points.

Minimum wiring:

- CTA click tracking.
- Form validation.
- Redirect after successful submission.
- Sticky mobile CTA visibility.
- Optional provider handoff for email tags.

## 8. Accessibility and UX

- Buttons must be large enough for touch.
- Do not hide eligibility rules.
- Keep form errors specific and human.
- Use real labels for all form fields.
- Keep the mobile sticky CTA visible after the hero.
- Avoid sliders, carousels, popups, and competing offers.

## 9. Launch Order

1. Build homepage sections.
2. Add utility pages.
3. Add CSS and verify mobile layout.
4. Add forms and redirects.
5. Connect email automation.
6. Add payment/scheduling links after approval flow is confirmed.
7. Run all QA checklists.
8. Publish.
