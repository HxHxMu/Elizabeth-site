// Optional event tracking examples.
// Replace console logging with your chosen analytics provider or a Wix backend
// function. Do not place private tokens in frontend code.

$w.onReady(function () {
  bindClick('#primaryCTA', 'primary_cta_click', { target: 'free_meditation' });
  bindClick('#secondaryCTA', 'secondary_cta_click', { target: 'aura_reset' });
  bindClick('#auraApplicationButton', 'aura_application_cta_click', { target: 'apply' });
  bindClick('#freeMeditationSubmit', 'free_meditation_submit_click', { target: 'lead_capture' });
});

function bindClick(selector, eventName, payload) {
  const el = getElement(selector);
  if (!el) return;

  el.onClick(() => {
    trackEvent(eventName, payload);
  });
}

function trackEvent(eventName, payload = {}) {
  const event = {
    event: eventName,
    page: typeof location !== 'undefined' ? location.pathname : '',
    timestamp: new Date().toISOString(),
    ...payload
  };

  console.log('[EA analytics]', event);

  // Examples:
  // window.dataLayer?.push(event);
  // wixWindow.trackEvent('CustomEvent', event);
  // backend.logAnalyticsEvent(event);
}

function getElement(selector) {
  try {
    return $w(selector);
  } catch (error) {
    return null;
  }
}
