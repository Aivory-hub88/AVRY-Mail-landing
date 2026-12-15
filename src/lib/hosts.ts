/**
 * The marketing site and checkout live on aivorymail.com. The mailbox app, and
 * the sign-in panel it relies on, stay on mail.aivory.uk: the session token is
 * stored per origin, so signing in has to happen there.
 */
export const SITE_ORIGIN = 'https://aivorymail.com';
export const APP_ORIGIN = 'https://mail.aivory.uk';

const host = typeof window !== 'undefined' ? window.location.hostname : '';

export const onSite = host === 'aivorymail.com';
export const onApp = host === 'mail.aivory.uk';

export const APP_SIGN_IN = `${APP_ORIGIN}/?signin=1`;
// Absolute: this page is also served on mail.aivory.uk, where /privacy is a 404.
export const PRIVACY_URL = `${SITE_ORIGIN}/privacy`;
export const SUPPORT_URL = `${SITE_ORIGIN}/support`;

function hasToken(): boolean {
  return !!(localStorage.getItem('aivory_mail_token') || sessionStorage.getItem('aivory_mail_token'));
}

/** Sends a visit to the host that serves it. True when the page is leaving. */
export function leaveForRightHost(inApp: boolean): boolean {
  if (inApp || typeof window === 'undefined') return false;
  const { pathname, search, hash } = window.location;
  const signIn = new URLSearchParams(search).has('signin');

  if (onSite && signIn) {
    window.location.replace(`${APP_ORIGIN}/${search}`);
    return true;
  }
  if (onApp && !signIn) {
    if (pathname === '/' && hasToken()) {
      window.location.replace('/inbox');
      return true;
    }
    // aivorymail.com briefly redirected here with a 301 that browsers cache.
    // Coming straight back means that cache is in play: stay instead of looping.
    const sentAt = Number(sessionStorage.getItem('aivory_mail_sent') || 0);
    if (Date.now() - sentAt < 10_000) return false;
    sessionStorage.setItem('aivory_mail_sent', String(Date.now()));
    window.location.replace(`${SITE_ORIGIN}${pathname}${search}${hash}`);
    return true;
  }
  return false;
}
