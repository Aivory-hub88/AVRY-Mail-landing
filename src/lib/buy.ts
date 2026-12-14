/** Every buy button opens this site's own checkout. */
export const BUY_URL = '/checkout';

export function goToBuy(summary?: { baseProduct?: string }): void {
  const product = summary?.baseProduct;
  if (product) {
    window.location.assign(`${BUY_URL}?product=${encodeURIComponent(product)}`);
    return;
  }
  window.location.assign(BUY_URL);
}
