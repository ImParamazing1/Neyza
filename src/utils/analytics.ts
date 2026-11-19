declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
  }
}

export type AnalyticsEventName =
  | 'cta_click'
  | 'enquiry_modal_open'
  | 'enquiry_submit_success'
  | 'enquiry_submit_error'
  | 'whatsapp_click'
  | 'plan_select'
  | 'service_select'
  | 'service_enquiry_click';

interface AnalyticsPayload {
  source?: string;
  location?: string;
  target?: string;
  label?: string;
  plan?: string;
  price_inr?: number;
  service?: string;
}

export function trackEvent(eventName: AnalyticsEventName, payload: AnalyticsPayload = {}) {
  if (typeof window === 'undefined') return;
  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, payload);
    } else if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event: eventName, ...payload });
    }
  } catch {
    // Ignore analytics dispatch failures
  }
}
