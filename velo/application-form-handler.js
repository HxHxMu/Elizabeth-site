// Velo example for /apply-aura-reset.
// This validates the boundary acknowledgements before redirecting to the
// application thank-you page or handing off to a form provider.

import wixLocation from 'wix-location';

const REQUIRED_CHECKBOXES = [
  '#commitDailyCheckbox',
  '#notTherapyCheckbox',
  '#paymentUpfrontCheckbox',
  '#completeWithin60DaysCheckbox'
];

$w.onReady(function () {
  wireAuraApplicationButton();
  wireAuraApplicationForm();
});

function wireAuraApplicationButton() {
  const button = getElement('#auraApplicationButton');
  if (!button) return;

  button.onClick(() => {
    trackEvent('aura_application_cta_click', { source: 'homepage' });
    wixLocation.to('/apply-aura-reset');
  });
}

function wireAuraApplicationForm() {
  const submit = getElement('#auraApplicationSubmit');
  if (!submit) return;

  submit.onClick(async () => {
    const errors = validateApplication();
    if (errors.length) {
      showMessage('#auraApplicationError', errors.join(' '));
      return;
    }

    submit.disable();

    try {
      // Integration point:
      // Save to Wix CMS, submit a Wix Form, or call a backend web module that
      // forwards the application to Tally/Typeform/email automation.
      // Keep payment links out of the public page until Elizabeth approves.
      trackEvent('aura_application_submit', { price: 1500, capacity: 2 });
      wixLocation.to('/thank-you-application');
    } catch (error) {
      submit.enable();
      showMessage('#auraApplicationError', 'The application did not submit. Please try again.');
    }
  });
}

function validateApplication() {
  const errors = [];
  const requiredValues = [
    ['#appName', 'Name is required.'],
    ['#appEmail', 'Email is required.'],
    ['#appPhone', 'Phone is required.'],
    ['#appLocation', 'Location is required.'],
    ['#appPattern', 'Please name the main pattern you want to work with.'],
    ['#appExperience', 'Please describe your prior experience.'],
    ['#appWhyNow', 'Please answer why now.']
  ];

  requiredValues.forEach(([selector, message]) => {
    if (!readValue(selector)) errors.push(message);
  });

  REQUIRED_CHECKBOXES.forEach((selector) => {
    const checkbox = getElement(selector);
    if (checkbox && !checkbox.checked) {
      errors.push('Please confirm each container agreement.');
    }
  });

  return Array.from(new Set(errors));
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
