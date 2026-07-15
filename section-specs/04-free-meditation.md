# 04 Free 11-Day Meditation

## Purpose

Create the low-friction entry point for the funnel.

## Content

Use the free meditation copy in `homepage-copy.md`.

Must include the three-point result list:

- A short daily meditation prompt
- A simple breath or mantra focus
- A grounded note from Elizabeth to help visitors stay with the practice

## Layout

Mobile:

- Headline.
- Two-sentence explanation.
- Form.
- Privacy note.

Desktop:

- Copy and form in a soft panel.
- Form should be above the fold when this section enters the viewport.

## Form Fields

- First name
- Email

## Wix IDs / Classes

- Section class: `.ea-free`
- Form container ID: `#freeMeditationForm`
- Status/error text ID: `#freeMeditationError`
- Submit button ID: `#freeMeditationSubmit`

## Behavior

- Validate first name and email.
- Show visible error text and focus the first invalid field.
- Show a loading/submitting state before redirect.
- On success, redirect to `/thank-you-meditation`.
- Tag lead in email provider as `free-11-day-meditation`.

## Note Copy

Use: "You'll receive the 11-day sequence by email. Unsubscribe anytime."
