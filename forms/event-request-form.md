# Event Request Form

## Purpose

Separate group and event inquiries from the private-client funnel.

## Page

Path: `/event-request`

Form ID: `#eventRequestForm`

## Fields

| Field | Type | Required |
|---|---|---:|
| Name | Text | Yes |
| Email | Email | Yes |
| Phone | Phone | Yes |
| Event type | Select or text | Yes |
| Date | Date | Yes |
| Location | Text | Yes |
| Number of attendees | Number | Yes |
| Budget | Text or currency | Yes |
| Desired session length | Select or text | Yes |
| What they want Elizabeth to lead | Long text | Yes |
| Travel required | Yes/no | Yes |
| Understands that submitting this form does not confirm an event booking. Event requests are reviewed separately and require agreed payment terms before confirmation | Checkbox | Yes |

## Suggested Velo IDs

- `#eventName`
- `#eventEmail`
- `#eventPhone`
- `#eventType`
- `#eventDate`
- `#eventLocation`
- `#eventAttendees`
- `#eventBudget`
- `#eventLength`
- `#eventLead`
- `#eventTravelRequired`
- `#eventConsentCheckbox`
- `#eventRequestSubmit`
- `#eventRequestError`
- `#eventRequestSuccess`

## Required Boundary

Budget must be required. Do not allow event requests without budget context.
