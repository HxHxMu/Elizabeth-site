# Funnel QA Checklist

> **Next.js Model B:** Homepage modals and dedicated utility routes both exist. Homepage forms may show inline success; dedicated routes redirect to thank-you pages.

## Free Meditation Funnel

- [ ] Visitor can sign up with first name and email in `#freeMeditationForm` on `/`.
- [ ] Invalid email shows an error.
- [ ] Successful signup on dedicated flow redirects to `/thank-you-meditation` (homepage inline success also acceptable for modal).
- [ ] Confirmation email sends immediately.
- [ ] Day 01 through day 11 emails are scheduled.
- [ ] Day 12 Aura Reset invitation sends after sequence.

## Aura Reset Funnel

- [ ] How-it-works sequence is visible before or inside Aura Reset.
- [ ] `/apply-aura-reset` states price, capacity, and rules.
- [ ] Application requires all boundary acknowledgements.
- [ ] Application states this is not therapy or crisis support.
- [ ] Successful application redirects to `/thank-you-application`.
- [ ] Elizabeth receives applicant notification.
- [ ] No payment link appears before approval.
- [ ] Application expectation note says applications are reviewed before payment.
- [ ] Approved applicants receive approval-call scheduling link.
- [ ] Payment is paid in full only.
- [ ] Intake form is sent only after payment.

## Event Funnel

- [ ] `/event-request` is separate from Aura Reset (`/apply-aura-reset`).
- [ ] Budget field is required.
- [ ] Event copy requests date, location, group size, session length, and budget before review.
- [ ] Event leads are tagged separately.
- [ ] Event form does not imply guaranteed booking.
