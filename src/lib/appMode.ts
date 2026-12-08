/**
 * Set by the Aivory Mail apps (iOS, Mac) before the page's own scripts run. Inside an app this
 * site is only a sign-in screen: app stores do not allow prices or a checkout there.
 */
declare global {
  interface Window {
    __AIVORY_APP__?: { passkeys?: boolean };
  }
}

export const appShell = typeof window !== 'undefined' ? window.__AIVORY_APP__ : undefined;
export const inApp = !!appShell;
/** Off until the app is signed for the domain; the app turns it on itself. */
export const passkeysAvailable = !appShell || !!appShell.passkeys;

// Draw under the status bar, so the screen has one colour from edge to edge.
if (inApp) {
  const viewport = document.querySelector('meta[name="viewport"]');
  const content = viewport?.getAttribute('content') ?? '';
  if (viewport && !content.includes('viewport-fit')) {
    viewport.setAttribute('content', `${content}, viewport-fit=cover`);
  }
}
