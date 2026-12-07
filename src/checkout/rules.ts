export const DOMAIN = 'aivorymail.com';

export const PRODUCTS = {
  mail_annual: { name: 'Aivory Mail', note: '15 mailboxes, one year', usd: 15 },
  mail_extra_1: { name: '+1 mailbox', note: 'One year', usd: 0.5 },
  mail_extra_5: { name: '+5 mailboxes', note: 'One year', usd: 2 },
  mail_extra_10: { name: '+10 mailboxes', note: 'One year', usd: 5 },
  mail_assistant: { name: 'Mail Assistant', note: 'One month', usd: 5 },
} as const;

export type ProductId = keyof typeof PRODUCTS;

export type CheckoutCurrency = 'USD' | 'IDR';
export interface PromoQuote {
  code: string;
  finalUsd: number;
}

/** Rupiah needs the live billing rate; without it the dollar price is shown. */
export function formatPrice(n: number, currency: CheckoutCurrency, rate: number | null): string {
  if (currency === 'IDR' && rate) return `IDR ${Math.round(n * rate).toLocaleString('id-ID')}`;
  return `USD ${n.toFixed(2)}`;
}

/** Same rule the account service applies to the part before the @. */
export function nameProblem(name: string): string | null {
  if (name.length < 3) return 'Use at least 3 characters';
  if (name.length > 32) return 'Use 32 characters or fewer';
  if (!/^[a-z0-9](?:[a-z0-9._-]*[a-z0-9])?$/.test(name) || name.includes('..'))
    return 'Use letters, numbers, dots, dashes or underscores';
  return null;
}

export function passwordProblem(password: string, name: string): string | null {
  if (password.length < 8) return 'Use at least 8 characters';
  if (password.length > 128) return 'Use 128 characters or fewer';
  if (!password.trim()) return 'The password cannot be only spaces';
  if ([name, `${name}@${DOMAIN}`].includes(password.trim().toLowerCase()))
    return 'The password cannot be the same as the address';
  return null;
}
