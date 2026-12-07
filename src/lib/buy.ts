/** Every buy button opens this site's own checkout. */
export const BUY_URL = '/checkout';

export function goToBuy(): void {
  window.location.assign(BUY_URL);
}
