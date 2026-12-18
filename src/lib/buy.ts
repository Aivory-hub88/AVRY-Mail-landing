/** Every buy button opens this site's own checkout. */
export const BUY_URL = '/checkout';

const SELECTED_TIER_KEY = 'avry_mail_selected_tier';

export function saveSelectedTier(tier: string): void {
  try {
    sessionStorage.setItem(SELECTED_TIER_KEY, tier);
  } catch {
    // Ignore storage errors in private browsing.
  }
}

export function goToBuy(summary?: { baseProduct?: string }): void {
  let product = summary?.baseProduct;
  if (!product) {
    try {
      product = sessionStorage.getItem(SELECTED_TIER_KEY) ?? undefined;
    } catch {
      // Ignore storage errors.
    }
  }
  if (product) {
    window.location.assign(`${BUY_URL}?product=${encodeURIComponent(product)}`);
    return;
  }
  window.location.assign(BUY_URL);
}
