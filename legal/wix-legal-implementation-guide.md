# Wix Studio Legal Implementation Guide

Step-by-step guide for implementing the legal footer and legal page system on Wix Studio.

---

## Footer Implementation

1. Add footer as a global site footer in Wix Studio (appears on every page automatically).
2. Use the Route B Imprint lockup (`.ea-logo-imprint`) for the footer logo.
3. Add Instagram icon as an inline SVG using a simple monoline Instagram glyph, styled in `--ea-muted` color, hover to `--ea-primary`. Link to [https://www.instagram.com/kundalini_aura](https://www.instagram.com/kundalini_aura) with `target="_blank"` and `rel="noopener noreferrer"`.
4. Place legal links in a flex-wrap row on desktop, stacked vertically on mobile.
5. Place footer disclaimer text below the tagline, always visible, never hidden.
6. Add copyright line at bottom of footer.

---

## Legal Pages

### Page Setup

Create the following pages in Wix Studio (not connected to main navigation — accessible only through footer links):

- `/privacy-policy`
- `/terms`
- `/disclaimer`
- `/refund-cancellation`
- `/accessibility`
- `/cookie-notice` (only if analytics, ad pixels, or tracking scripts are active)

### Page Layout

Each legal page should use:

- The same header and footer as the main site
- A simple, single-column layout
- Max content width: 720px centered
- Left-aligned body text
- Same typography system (Inter for body, Cormorant Garamond for page title)
- Generous padding (128px desktop, 64px mobile) matching site sections

### Typography

- **Page title:** Use `h1` in Cormorant Garamond, 400 weight, aligned left.
- **Section headings:** Use `h2` in Cormorant Garamond, 400 weight.
- **Body text:** Use Inter, 16–17px, `--ea-ink` color, 1.6 line height, max-width 65ch.

---

## Disclaimer Link Placement

- Add a small text link to `/disclaimer` near the Aura Reset CTA and application button.
- Add a small text link to `/refund-cancellation` near the Aura Reset CTA.
- Format: 14px, `--ea-muted` color, underlined, below the CTA.
- Example: "By applying, you agree to our [disclaimer](/disclaimer) and [refund policy](/refund-cancellation)."

---

## Form Consent Checkboxes

- Add required consent checkboxes to the free meditation form, Aura Reset application modal, and event request modal.
- Use the exact copy from `forms/form-consent-copy.md`.
- Checkboxes must be required — forms should not submit without them.
- On Wix Studio, implement via Wix Forms checkbox elements or custom Velo validation.
- Each checkbox maps to validation in the corresponding Velo handler (`lead-form-handler.js`, `application-form-handler.js`, `event-request-handler.js`).

---

## Cookie Banner

- If analytics, ad tracking, or cookie consent is needed, enable Wix Cookie Consent Banner in Wix Studio settings.
- Add `/cookie-notice` page and link it from the cookie consent banner.
- Add optional "Cookie Settings" link in footer only when cookie consent is active.

---

## Do Not

- Add legal pages to the main navigation.
- Add medical, therapy, diagnosis, treatment, cure, or crisis claims anywhere in site copy.
- Hide the footer disclaimer behind a toggle, accordion, or hover state.
- Add a newsletter signup form in the footer.
- Add social feeds or Instagram grids in the footer.

---

## CSS Guidance

```css
/* Footer */
footer {
  background: var(--ea-bg);
  border-top: 1px solid var(--ea-border);
  color: var(--ea-muted);
  font-size: 14px; /* minimum 14px desktop, 13px mobile */
}

footer a {
  text-decoration: underline;
}

footer a:hover {
  text-decoration: underline;
}

/* Legal Pages */
.legal-page-body {
  max-width: 720px;
  margin-inline: auto;
}

.legal-page-body h1 {
  font-family: var(--ea-font-serif);
  font-weight: 400;
  font-size: var(--ea-h2-size);
}

.legal-page-body h2 {
  font-family: var(--ea-font-serif);
  font-weight: 400;
  font-size: var(--ea-h3-size);
}
```
