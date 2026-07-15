# Free 11-Day Meditation Form

## Purpose

Capture a low-friction lead for the free meditation sequence.

## Recommended Placement

Homepage section: Free 11-Day Meditation

Container ID: `#freeMeditationForm`

Submit ID: `#freeMeditationSubmit`

Status/error text ID: `#freeMeditationError`

## Fields

| Field | Type | Required | Notes |
|---|---|---:|---|
| First name | Text | Yes | Use ID `#freeFirstName` if using Velo custom fields |
| Email | Email | Yes | Use ID `#freeEmail` if using Velo custom fields |

## Success Behavior

- Redirect to `/thank-you-meditation`.
- Show a short loading state before redirect if the email provider or Wix Form submission needs time.
- Trigger email `00-confirmation.md`.
- Add tag `free-11-day-meditation`.

## Error Behavior

- Missing name: "Please enter your first name."
- Invalid email: "Please enter a valid email address."
- Failed submit: "Something did not submit. Please try again."
- Focus should move to the first invalid field.

## Consent Copy

**Required Checkbox:**
"I agree to receive the free 11-day meditation sequence and occasional emails from Elizabeth Andrews / Gian Nihal. I understand I can unsubscribe at any time."
