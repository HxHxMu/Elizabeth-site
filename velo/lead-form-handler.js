// Velo page code example for the free 11-day meditation signup.
// Add this on the homepage or adapt to a masterPage/site file as needed.
// No secrets or provider API keys belong in frontend Velo code.

import wixLocation from 'wix-location';
import { local } from 'wix-storage';

const THANK_YOU_PATH = '/thank-you-meditation';

$w.onReady(function () {
  wireFreeMeditationForm();
  wirePrimaryCtas();
  wireStickyMobileCta();
});

function wireFreeMeditationForm() {
  const submit = getElement('#freeMeditationSubmit');
  if (!submit) return;

  submit.onClick(async () => {
    const originalLabel = submit.label;
    const firstName = readValue('#freeFirstName');
    const email = readValue('#freeEmail');
    const errors = [];

    if (!firstName) errors.push('Please enter your first name.');
    if (!isEmail(email)) errors.push('Please enter a valid email address.');

    if (errors.length) {
      showMessage('#freeMeditationError', errors.join(' '));
      focusElement(!firstName ? '#freeFirstName' : '#freeEmail');
      return;
    }

    submit.disable();
    submit.label = 'Sending...';
    showMessage('#freeMeditationError', 'Preparing your first meditation email...');

    try {
      local.setItem('eaLeadSource', 'free-11-day-meditation');

      // Integration point:
      // 1. If using Wix Forms, let the native form submit handle CRM capture.
      // 2. If using custom fields, insert into a Wix collection here.
      // 3. If using Mailchimp/ConvertKit/Klaviyo, call a backend web module.
      // Never call provider APIs with private keys from frontend code.

      trackEvent('free_meditation_signup', {
        source: 'homepage',
        offer: 'free_11_day_meditation'
      });

      wixLocation.to(THANK_YOU_PATH);
    } catch (error) {
      submit.enable();
      submit.label = originalLabel;
      showMessage('#freeMeditationError', 'Something did not submit. Please try again.');
    }
  });
}

function wirePrimaryCtas() {
  const primary = getElement('#primaryCTA');
  const secondary = getElement('#secondaryCTA');

  if (primary) {
    primary.onClick(() => {
      trackEvent('primary_cta_click', { target: 'free_meditation' });
      scrollToOrRoute('#freeMeditationForm', '/#free-meditation');
    });
  }

  if (secondary) {
    secondary.onClick(() => {
      trackEvent('secondary_cta_click', { target: 'aura_reset_application' });
      wixLocation.to('/apply-aura-reset');
    });
  }
}

function wireStickyMobileCta() {
  const sticky = getElement('#stickyMobileCTA');
  if (!sticky) return;

  sticky.onClick(() => {
    trackEvent('sticky_mobile_cta_click', { target: 'free_meditation' });
    scrollToOrRoute('#freeMeditationForm', '/#free-meditation');
  });
}

function scrollToOrRoute(selector, fallbackPath) {
  const target = getElement(selector);
  if (target && target.scrollTo) {
    target.scrollTo();
  } else {
    wixLocation.to(fallbackPath);
  }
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

function focusElement(selector) {
  const el = getElement(selector);
  if (el && el.focus) el.focus();
}

function getElement(selector) {
  try {
    return $w(selector);
  } catch (error) {
    return null;
  }
}

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function trackEvent(eventName, payload) {
  // Optional: connect to analytics-events.js or a backend logging function.
  console.log('[EA event]', eventName, payload);
}
