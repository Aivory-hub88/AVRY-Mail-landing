export const DOMAIN = 'aivorymail.com';

export const PRODUCTS = {
  mail_annual_5: { name: 'Aivory Mail (5)', note: '5 mailboxes, one year · Early Access', usd: 15, seats: 5 },
  mail_annual_10: { name: 'Aivory Mail (10)', note: '10 mailboxes, one year · Early Access', usd: 25, seats: 10 },
  mail_annual: { name: 'Aivory Mail (15)', note: '15 mailboxes, one year · Early Access', usd: 35, seats: 15 },
  mail_extra_1: { name: '+1 mailbox', note: 'One year', usd: 1, seats: 1 },
  mail_extra_5: { name: '+5 mailboxes', note: 'One year', usd: 5, seats: 5 },
  mail_extra_10: { name: '+10 mailboxes', note: 'One year', usd: 9, seats: 10 },
  mail_storage_50: { name: '+50 GB storage', note: 'One year · shared across all mailboxes', usd: 12, seats: 0 },
  mail_assistant: { name: 'Mail Assistant', note: 'One month ($8/mo from Feb 2027)', usd: 5, seats: 0 },
} as const;

export const BASE_PRODUCTS = ['mail_annual_5', 'mail_annual_10', 'mail_annual'] as const;
export type BaseProductId = (typeof BASE_PRODUCTS)[number];

export function isBaseProduct(id: ProductId): id is BaseProductId {
  return id === 'mail_annual_5' || id === 'mail_annual_10' || id === 'mail_annual';
}

export type ProductId = keyof typeof PRODUCTS;

export interface PromoQuote {
  code: string;
  finalUsd: number;
}

export function formatPrice(n: number): string {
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
