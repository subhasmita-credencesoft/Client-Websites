export type AnalyticsEventName =
  | 'phone_click'
  | 'whatsapp_click'
  | 'booking_click'
  | 'room_search'
  | 'event_form_start'
  | 'generate_lead';

type AnalyticsParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(event: AnalyticsEventName, params: AnalyticsParams = {}): void {
  if (typeof window === 'undefined') return;

  const cleanParams: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) {
      cleanParams[key] = value;
    }
  }

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event,
    ...cleanParams,
  });

  if (typeof window.gtag === 'function') {
    window.gtag('event', event, cleanParams);
  }
}
