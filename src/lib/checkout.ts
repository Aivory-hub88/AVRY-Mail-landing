/**
 * Checkout pricing, currency conversion, card brand detection, and
 * Aivory backend / Midtrans payment gateway integration (matching aivory.uk).
 */

export type CheckoutCurrency = 'USD' | 'IDR';
export type PaymentChannel =
  | 'credit_card'
  | 'google_pay'
  | 'gopay'
  | 'qris'
  | 'bank_transfer';

export type CardBrand = 'visa' | 'mastercard' | 'jcb' | 'amex';

export interface MailBundleConfig {
  domain: string;
  pack1: number;
  pack5: number;
  pack10: number;
  includeAi: boolean;
}

export interface PromoQuote {
  code: string;
  discountPercent: number;
  discountUsd: number;
  finalUsd: number;
}

export interface DirectChargeState {
  orderId: string;
  channel: PaymentChannel;
  amountIdr: number;
  amountUsd: number;
  vaBank?: string;
  vaNumber?: string;
  billerCode?: string;
  expiryFormatted: string;
}

/** Matches FX_MARGIN_MULTIPLIER in aivory.uk's src/lib/checkout-format.ts */
export const FX_MARGIN_MULTIPLIER = 1.03;
export const DEFAULT_USD_IDR_RATE = 16250;

const STORAGE_KEY = 'aivory_auth';

const BACKEND_URL =
  (import.meta.env.VITE_BACKEND_URL as string | undefined)?.replace(/\/$/, '') || '';
const PAYMENTS_URL =
  (import.meta.env.VITE_PAYMENTS_URL as string | undefined)?.replace(/\/$/, '') || '';

export function computeBundleTotals(bundle: MailBundleConfig) {
  const baseAccounts = 15;
  const baseYearlyUsd = 15;
  const extraAccounts = bundle.pack1 * 1 + bundle.pack5 * 5 + bundle.pack10 * 10;
  const totalAccounts = baseAccounts + extraAccounts;
  const extraYearlyUsd = bundle.pack1 * 0.5 + bundle.pack5 * 2 + bundle.pack10 * 5;
  const yearlyMailUsd = baseYearlyUsd + extraYearlyUsd;
  const monthlyAiUsd = bundle.includeAi ? 5 : 0;
  const dueTodayUsd = yearlyMailUsd + monthlyAiUsd;

  return {
    baseAccounts,
    baseYearlyUsd,
    extraAccounts,
    totalAccounts,
    extraYearlyUsd,
    yearlyMailUsd,
    monthlyAiUsd,
    dueTodayUsd,
  };
}

export function checkoutAmount(
  priceUsd: number,
  currency: CheckoutCurrency,
  exchangeRate = DEFAULT_USD_IDR_RATE
): number {
  if (currency === 'USD') return priceUsd;
  return Math.round(priceUsd * exchangeRate * FX_MARGIN_MULTIPLIER);
}

export function formatCheckoutPrice(
  priceUsd: number,
  currency: CheckoutCurrency,
  exchangeRate = DEFAULT_USD_IDR_RATE
): string {
  if (currency === 'USD') {
    return `USD ${priceUsd.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }
  return `IDR ${checkoutAmount(priceUsd, 'IDR', exchangeRate).toLocaleString('id-ID')}`;
}

export function detectCardBrand(cardNumber: string): CardBrand | null {
  const d = cardNumber.replace(/\D/g, '');
  if (!d) return null;
  if (d[0] === '4') return 'visa';
  if (/^3[47]/.test(d)) return 'amex';
  if (/^35/.test(d)) return 'jcb';

  const two = Number(d.slice(0, 2));
  if (d.length >= 2 && two >= 51 && two <= 55) return 'mastercard';

  if (d.length >= 4) {
    const four = Number(d.slice(0, 4));
    if (four >= 2221 && four <= 2720) return 'mastercard';
  }
  return null;
}

export function formatCardNumber(raw: string): string {
  return raw
    .replace(/\D/g, '')
    .slice(0, 16)
    .replace(/(.{4})/g, '$1 ')
    .trim();
}

export function formatExpiry(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

export interface CheckoutSessionUser {
  userId: string;
  email: string;
  companyName?: string;
  token?: string;
}

export function getPersistedCheckoutUser(): CheckoutSessionUser | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    const session = parsed?.currentSession ?? parsed;
    if (!session?.user?.email) return null;
    return {
      userId: session.user.id || 'usr_local',
      email: session.user.email,
      companyName: session.user?.user_metadata?.company_name,
      token: session.access_token,
    };
  } catch {
    return null;
  }
}

/**
 * Authenticates or registers against `avry-backend` when `VITE_BACKEND_URL` is set,
 * falling back cleanly to a local preview session in standalone dev mode.
 */
export async function authenticateForCheckout(params: {
  mode: 'signin' | 'signup';
  email: string;
  password: string;
  companyName?: string;
}): Promise<CheckoutSessionUser> {
  if (BACKEND_URL) {
    const endpoint =
      params.mode === 'signin' ? '/api/v1/auth/login' : '/api/v1/auth/register';
    const res = await fetch(`${BACKEND_URL}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: params.email,
        password: params.password,
        ...(params.companyName ? { company_name: params.companyName } : {}),
      }),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(
        typeof err?.detail === 'string' ? err.detail : 'Authentication failed. Please check your credentials.'
      );
    }
    const data = await res.json();
    const session = {
      access_token: data.tokens?.access_token,
      refresh_token: data.tokens?.refresh_token,
      user: {
        id: data.user?.user_id || '',
        email: data.user?.email || params.email,
        user_metadata: { company_name: params.companyName },
      },
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    return {
      userId: session.user.id,
      email: session.user.email,
      companyName: params.companyName,
      token: session.access_token,
    };
  }

  // Standalone local preview mode
  await new Promise((r) => setTimeout(r, 350));
  const mockSession = {
    access_token: `preview_jwt_${Date.now()}`,
    user: {
      id: `usr_${Math.floor(100000 + Math.random() * 900000)}`,
      email: params.email,
      user_metadata: { company_name: params.companyName },
    },
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(mockSession));
  return {
    userId: mockSession.user.id,
    email: params.email,
    companyName: params.companyName,
    token: mockSession.access_token,
  };
}

export async function checkPromoCode(
  codeRaw: string,
  subtotalUsd: number,
  token?: string
): Promise<{ valid: true; quote: PromoQuote } | { valid: false; error: string }> {
  const code = codeRaw.trim().toUpperCase();
  if (!code) return { valid: false, error: 'Enter a promo code.' };

  if (PAYMENTS_URL && token) {
    try {
      const res = await fetch(`${PAYMENTS_URL}/api/v1/payments/promo/validate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ code, product: 'aivory_mail_annual' }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.valid) {
        return {
          valid: true,
          quote: {
            code: data.code,
            discountPercent: Math.round((data.discount_usd / Math.max(1, data.list_usd)) * 100),
            discountUsd: data.discount_usd,
            finalUsd: data.final_usd,
          },
        };
      }
    } catch {
      // Fall through to local promo catalogue in preview mode
    }
  }

  await new Promise((r) => setTimeout(r, 250));
  const PROMOS: Record<string, number> = {
    AIVORY10: 10,
    BUILDER20: 20,
    LAUNCH15: 15,
  };
  const pct = PROMOS[code];
  if (!pct) {
    return { valid: false, error: 'That promo code isn’t valid or has expired.' };
  }
  const discountUsd = Number(((subtotalUsd * pct) / 100).toFixed(2));
  const finalUsd = Math.max(0, Number((subtotalUsd - discountUsd).toFixed(2)));
  return {
    valid: true,
    quote: {
      code,
      discountPercent: pct,
      discountUsd,
      finalUsd,
    },
  };
}

export async function initiateCheckoutCharge(params: {
  channel: PaymentChannel;
  vaBank?: string;
  amountUsd: number;
  invoiceNumber: string;
  promoCode?: string;
  user?: CheckoutSessionUser | null;
}): Promise<{ mode: 'awaiting'; charge: DirectChargeState } | { mode: 'settled' }> {
  // Live Midtrans Core API / Snap path when VITE_PAYMENTS_URL is configured
  if (PAYMENTS_URL && params.user?.token) {
    const res = await fetch(`${PAYMENTS_URL}/api/v1/payments/midtrans/charge`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${params.user.token}`,
      },
      body: JSON.stringify({
        user_id: params.user.userId,
        product: 'aivory_mail_annual',
        channel: params.channel,
        customer_email: params.user.email,
        customer_first_name: params.user.email.split('@')[0],
        ...(params.promoCode ? { promo_code: params.promoCode } : {}),
        ...(params.vaBank ? { bank: params.vaBank } : {}),
      }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(
        typeof err?.detail === 'string' ? err.detail : 'Failed to start payment transaction.'
      );
    }

    const data = await res.json();
    if (data.free || data.transaction_status === 'settlement') {
      return { mode: 'settled' };
    }

    return {
      mode: 'awaiting',
      charge: {
        orderId: data.order_id || params.invoiceNumber,
        channel: params.channel,
        amountIdr: data.amount_idr ?? checkoutAmount(params.amountUsd, 'IDR'),
        amountUsd: params.amountUsd,
        vaBank: data.va_bank ?? params.vaBank,
        vaNumber: data.va_number ?? undefined,
        billerCode: data.biller_code ?? undefined,
        expiryFormatted: data.expiry_time || 'Within 24 hours',
      },
    };
  }

  // Interactive standalone preview path
  await new Promise((r) => setTimeout(r, 550));
  return {
    mode: 'awaiting',
    charge: createSimulatedDirectCharge(params),
  };
}

export function createSimulatedDirectCharge(params: {
  channel: PaymentChannel;
  vaBank?: string;
  amountUsd: number;
  invoiceNumber: string;
}): DirectChargeState {
  const amountIdr = checkoutAmount(params.amountUsd, 'IDR');
  const suffix = String(Math.floor(1000000000 + Math.random() * 8999999999));
  const isMandiri = params.vaBank === 'mandiri';
  const exp = new Date();
  exp.setHours(exp.getHours() + 24);

  return {
    orderId: `${params.invoiceNumber}-${Date.now().toString().slice(-4)}`,
    channel: params.channel,
    amountIdr,
    amountUsd: params.amountUsd,
    vaBank: params.vaBank,
    billerCode: isMandiri ? '70012' : undefined,
    vaNumber:
      params.channel === 'bank_transfer'
        ? isMandiri
          ? `8902${suffix.slice(0, 8)}`
          : `8808${suffix}`
        : undefined,
    expiryFormatted: exp.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }),
  };
}
