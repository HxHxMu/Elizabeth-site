// Velo example for /event-request.
// Budget is required so unqualified event inquiries do not consume review time.

$w.onReady(function () {
  wireEventRequestForm();
});

function wireEventRequestForm() {
  const form = getElement('#eventRequestForm');
  const submit = getElement('#eventRequestSubmit');
  if (!submit) return;

  submit.onClick(async () => {
    const errors = validateEventRequest();
    if (errors.length) {
      showMessage('#eventRequestError', errors.join(' '));
      return;
    }

    submit.disable();

    try {
      // Integration point:
      // Submit Wix Form, insert into CMS, or call a backend provider handoff.
      // Tag as "event-request" and keep separate from Aura Reset applicants.
      trackEvent('event_request_submit', {
        eventType: readValue('#eventType'),
        budget: readValue('#eventBudget')
      });

      if (form && form.collapse) form.collapse();
      showMessage('#eventRequestSuccess', 'Your request has been received. Elizabeth will review fit and reply if aligned.');
    } catch (error) {
      submit.enable();
      showMessage('#eventRequestError', 'The request did not submit. Please try again.');
    }
  });
}

function validateEventRequest() {
  const errors = [];
  const required = [
    ['#eventName', 'Name is required.'],
    ['#eventEmail', 'Email is required.'],
    ['#eventPhone', 'Phone is required.'],
    ['#eventType', 'Event type is required.'],
    ['#eventDate', 'Date is required.'],
    ['#eventLocation', 'Location is required.'],
    ['#eventAttendees', 'Number of attendees is required.'],
    ['#eventBudget', 'Budget is required.'],
    ['#eventLength', 'Desired session length is required.'],
    ['#eventLead', 'Please describe what you want Elizabeth to lead.']
  ];

  required.forEach(([selector, message]) => {
    if (!readValue(selector)) errors.push(message);
  });

  const consent = getElement('#eventConsentCheckbox');
  if (consent && !consent.checked) {
    errors.push('Please confirm you understand booking terms.');
  }

  return errors;
}

function readValue(selector) {
  const el = getElement(selector);
  return el && typeof el.value === 'string' ? el.value.trim() : '';
}

function showMessage(selector, message) {
  const el = getElement(selector);
  if (!el) return;
  el.text = message;
  message ? el.show() : el.hide();
}

function getElement(selector) {
  try {
    return $w(selector);
  } catch (error) {
    return null;
  }
}

function trackEvent(eventName, payload) {
  console.log('[EA event]', eventName, payload);
}
