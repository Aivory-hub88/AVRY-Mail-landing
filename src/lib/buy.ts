/**
 * Where every buy button goes. Payment and the address claim live in the Aivory
 * dashboard; this site never takes card or bank details. The page creates or
 * signs in the account, then opens /dashboard/mail. A custom domain is
 * connected there after the purchase, not before it.
 */
export const BUY_URL = 'https://aivory.uk/free-diagnostic?next=%2Fdashboard%2Fmail';

export function goToBuy(): void {
  window.location.assign(BUY_URL);
}
