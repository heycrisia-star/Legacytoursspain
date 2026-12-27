export type CookieConsentState = 'accepted' | 'rejected' | 'unset';

const CONSENT_KEY = 'legacy_cookie_consent';

export const getCookieConsent = (): CookieConsentState => {
  if (typeof window === 'undefined') return 'unset';
  try {
    const value = window.localStorage.getItem(CONSENT_KEY);
    if (value === 'accepted' || value === 'rejected') return value;
  } catch {
    // Ignore storage access errors in private browsing modes
  }
  return 'unset';
};

export const setCookieConsent = (state: 'accepted' | 'rejected'): void => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CONSENT_KEY, state);
  } catch {
    // Ignore storage errors
  }

  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
  if (typeof gtag === 'function') {
    gtag('consent', 'update', {
      analytics_storage: state === 'accepted' ? 'granted' : 'denied',
      ad_storage: state === 'accepted' ? 'granted' : 'denied',
    });
  }
};

export const trackEvent = (eventName: string, params: Record<string, string | number | boolean> = {}): void => {
  if (typeof window === 'undefined') return;
  if (getCookieConsent() !== 'accepted') return;

  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
  if (typeof gtag === 'function') {
    gtag('event', eventName, params);
  }
};
