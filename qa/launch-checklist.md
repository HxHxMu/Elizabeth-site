# Launch Checklist

## Content

- [ ] No medical claims.
- [ ] No therapy claims.
- [ ] No cure language.
- [ ] No cure or symptom-removal promises.
- [ ] No vague spiritual identity language.
- [ ] No extra offers.
- [ ] No blog, shop, social feed, slider, or carousel.
- [ ] Header anchors have scroll offset and do not hide section starts.
- [ ] Footer includes Privacy Policy, Terms, and Disclaimer.
- [ ] Aura Reset CTA is visually serious without overpowering the free meditation CTA.

## Environment Setup (Next.js)

- [ ] Environment variables set (email provider, etc.) — no secrets in frontend.
- [ ] Anchor IDs present (`#freeMeditationForm`, `#primaryCTA`, `#secondaryCTA`, `#auraApplicationButton`).
- [ ] Dedicated routes exist: `/apply-aura-reset`, `/event-request`, `/thank-you-meditation`, `/thank-you-application`.
- [ ] Modals/forms render and submit via `app/api/*`.
- [ ] Email automation connected.
- [ ] Payment and scheduling links configured after approval flow (not before).

> Legacy Wix setup (`Velo enabled`, `global.css` loaded in Wix) is deprecated — see `wix-studio-build-guide.md`.

## Technical

- [ ] No secrets or API keys in frontend code.
- [ ] All CTAs work.
- [ ] Aura Reset and event CTAs route to `/apply-aura-reset` and `/event-request` (homepage modals remain as progressive enhancement).
- [ ] Successful submits redirect to thank-you pages; inline success also visible where modals are used.
- [ ] Mobile sticky CTA works.
- [ ] Form required, loading, error, and success states are visible and keyboard accessible.
- [ ] FAQ controls expose `aria-expanded` and `aria-controls`.
- [ ] Hero entrance motion is subtle, nonblocking, and limited to the first viewport.
- [ ] Reduced-motion preference disables nonessential transform animation.
- [ ] Privacy and terms pages are linked.
- [ ] Images are compressed and have alt text.
- [ ] Site title and meta description are set.

## Final Review

- [ ] The free meditation is the clearest action.
- [ ] Aura Reset feels selective, not hidden.
- [ ] Boundaries are visible before application.
- [ ] Elizabeth's time is protected by the form flow.
