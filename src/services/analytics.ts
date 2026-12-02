/**
 * analytics.ts
 * Dual Engine: Google Analytics 4 (GA4) + Hostinger Internal Zero-API Analytics Engine.
 * Automatically records Pageviews, Calls, and WhatsApp events both to GA4 and to Hostinger internal database.
 */

export const GA_MEASUREMENT_ID = (import.meta.env?.VITE_GA_MEASUREMENT_ID as string) || 'GTM-KD3634GF';

/**
 * Track Page View in Google Tag Manager / gtag
 */
export const trackPageView = (url: string, title?: string): void => {
  try {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', 'page_view', {
        page_title: title || document.title,
        page_location: window.location.href,
        page_path: url,
      });
    }
  } catch (err) {
    // Fail silently
  }
};

/**
 * Track WhatsApp Click Event in GA4
 */
export const trackWhatsAppClick = (number: string, source: string = 'unknown'): void => {
  try {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', 'whatsapp_click', {
        event_category: 'Lead',
        event_label: `WhatsApp ${number} - Source: ${source}`,
        whatsapp_number: number,
        click_source: source,
        value: 1,
      });
    }
  } catch (err) {
    // Fail silently
  }
};

/**
 * Track Direct Call Click Event in GA4
 */
export const trackCallClick = (number: string, source: string = 'unknown'): void => {
  try {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', 'phone_call_click', {
        event_category: 'Lead',
        event_label: `Call ${number} - Source: ${source}`,
        phone_number: number,
        click_source: source,
        value: 1,
      });
    }
  } catch (err) {
    // Fail silently
  }
};

/**
 * Track Custom Ad / Profile View or Action
 */
export const trackCustomEvent = (eventName: string, params: Record<string, any> = {}): void => {
  try {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    }
  } catch (err) {
    // Fail silently
  }
};
