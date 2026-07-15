# Aura Reset Application

## Purpose

Qualify candidates before Elizabeth spends time on approval calls.

## Page

Path: `/apply-aura-reset`

## Fields

| Field | Type | Required |
|---|---|---:|
| Name | Text | Yes |
| Email | Email | Yes |
| Phone | Phone | Yes |
| Location | Text | Yes |
| Main pattern they want to work with | Long text | Yes |
| Prior experience with yoga, meditation, therapy, or inner work | Long text | Yes |
| Can commit to 20 minutes daily | Checkbox | Yes |
| Understands that Aura Reset is a Kundalini Yoga and meditation practice container, not therapy, medical care, diagnosis, treatment, or crisis support | Checkbox | Yes |
| Understands that Aura Reset is $1,500 USD, paid in full, with no payment plans, no refunds, and no extensions | Checkbox | Yes |
| Understands that all four private sessions must be completed within 60 calendar days from payment, and unused sessions expire after that period | Checkbox | Yes |
| Why now | Long text | Yes |

## Suggested Velo IDs

- `#appName`
- `#appEmail`
- `#appPhone`
- `#appLocation`
- `#appPattern`
- `#appExperience`
- `#commitDailyCheckbox`
- `#notTherapyCheckbox`
- `#paymentUpfrontCheckbox`
- `#completeWithin60DaysCheckbox`
- `#appWhyNow`
- `#auraApplicationSubmit`
- `#auraApplicationError`

## Success Behavior

- Redirect to `/thank-you-application`.
- Tag lead as `aura-reset-applied`.
- Notify Elizabeth.

## Review Rules

Approve only after Elizabeth confirms:

- The applicant understands the container.
- The applicant can complete the timeline.
- The applicant is not seeking therapy, medical care, or crisis support.
- The applicant is ready for paid-in-full private work.

## Payment Rule

Do not show a payment link before approval.
