# Mobile QA Checklist

## Layout

- [ ] Header fits at 360px without text collision.
- [ ] Sticky header does not cover anchored sections.
- [ ] Hero headline stays readable and does not overflow.
- [ ] Primary CTA appears before the hero image.
- [ ] Portrait crops are intentional on mobile.
- [ ] Free meditation form fields are full width.
- [ ] Aura Reset price, capacity, includes, and rules are visible without horizontal scroll.
- [ ] Fit and not-fit cards stack cleanly.
- [ ] FAQ items are readable and tappable.
- [ ] Footer is minimal.

## Interaction

- [ ] `#primaryCTA` routes or scrolls to the free meditation form.
- [ ] `#secondaryCTA` routes to `/apply-aura-reset`.
- [ ] `#auraApplicationButton` routes to `/apply-aura-reset`.
- [ ] `#stickyMobileCTA` appears after the hero.
- [ ] `#stickyMobileCTA` does not cover final CTA or footer.
- [ ] Form error messages are visible on mobile.
- [ ] Form loading and success messages are visible without shifting the section.
- [ ] Invalid fields expose `aria-invalid="true"` until corrected.
- [ ] FAQ plus signs expand/collapse answers.
- [ ] FAQ buttons expose `aria-expanded` and `aria-controls`.
- [ ] Reduced-motion users do not get transform-based sticky CTA animation.

## Touch Targets

- [ ] Buttons are at least 44px tall.
- [ ] Form fields are at least 44px tall.
- [ ] Links in footer have enough spacing.
