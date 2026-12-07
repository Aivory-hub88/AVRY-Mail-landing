/**
 * The Aivory Mail checkout talks to the Aivory account, payment and mail
 * services directly. The customer only ever sees mail.aivory.uk.
 */
const BACKEND = (import.meta.env.VITE_BACKEND_URL as string | undefined) || 'https://api.aivory.id';
const PAYMENTS =
  (import.meta.env.VITE_PAYMENTS_URL as string | undefined) || 'https://api.aivory.id/payments';
const SESSION_KEY = 'aivory_mail_billing';

export interface Session {
  token: string;
  userId: string;
  email: string;
}

export interface PlanStatus {
  plan_active: boolean;
  plan_expires_at: string | null;
  assistant_active: boolean;
  max_mailboxes: number;
  used_mailboxes: number;
  mailboxes: { address: string }[];
}

export interface Charge {
  success: boolean;
  free?: boolean;
  order_id?: string;
  transaction_status?: string;
  amount_idr?: number;
  qr_url?: string;
  deeplink_url?: string;
  va_number?: string;
  va_bank?: string;
  biller_code?: string;
  redirect_url?: string;
  expiry_time?: string;
  error?: string;
}

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function call<T>(url: string, init: { token?: string; body?: unknown } = {}): Promise<T> {
  let res: Response;
  try {
    res = await fetch(url, {
      method: init.body === undefined ? 'GET' : 'POST',
      headers: {
        'content-type': 'application/json',
        ...(init.token ? { authorization: `Bearer ${init.token}` } : {}),
      },
      ...(init.body === undefined ? {} : { body: JSON.stringify(init.body) }),
    });
  } catch {
    throw new ApiError('We could not reach the server. Check your connection and try again', 0);
  }
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const detail = data?.detail ?? data?.error;
    throw new ApiError(
      typeof detail === 'string' ? detail : 'Something went wrong. Please try again',
      res.status
    );
  }
  return data as T;
}

export function savedSession(): Session | null {
  try {
    const parsed = JSON.parse(sessionStorage.getItem(SESSION_KEY) ?? 'null');
    return parsed?.token && parsed?.userId ? (parsed as Session) : null;
  } catch {
    return null;
  }
}

export function clearSession(): void {
  sessionStorage.removeItem(SESSION_KEY);
}

function keep(data: { user?: { user_id?: string; email?: string }; tokens?: { access_token?: string } }): Session {
  const token = data.tokens?.access_token;
  const userId = data.user?.user_id;
  if (!token || !userId) throw new ApiError('Sign-in did not return a session', 500);
  const session = { token, userId: String(userId), email: data.user?.email ?? '' };
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}

export async function register(email: string, password: string, turnstileToken: string | null): Promise<Session> {
  return keep(
    await call(`${BACKEND}/api/v1/auth/register`, {
      body: { email, password, ...(turnstileToken ? { turnstile_token: turnstileToken } : {}) },
    })
  );
}

export async function login(email: string, password: string): Promise<Session> {
  return keep(await call(`${BACKEND}/api/v1/auth/login`, { body: { email, password } }));
}

export function planStatus(s: Session): Promise<PlanStatus> {
  return call(`${BACKEND}/api/v1/mail/status`, { token: s.token });
}

export function claimMailbox(
  s: Session,
  localPart: string,
  password: string
): Promise<{ address: string; imap_password: string | null }> {
  return call(`${BACKEND}/api/v1/mail/claim`, { token: s.token, body: { local_part: localPart, password } });
}

export async function nameAvailability(localPart: string): Promise<{ available: boolean; message?: string }> {
  const out = await call<{ data?: { available?: boolean; error?: string }; error?: string }>(
    `/v1/signup/availability?local_part=${encodeURIComponent(localPart)}`
  );
  return { available: out.data?.available === true, message: out.data?.error ?? out.error };
}

export function clientKey(): Promise<{ client_key: string; is_production: boolean }> {
  return call(`${PAYMENTS}/api/v1/payments/client-key`);
}

export function charge(
  s: Session,
  input: { product: string; channel: string; cardTokenId?: string; bank?: string; promoCode?: string }
): Promise<Charge> {
  return call(`${PAYMENTS}/api/v1/payments/midtrans/charge`, {
    token: s.token,
    // No amount: the payment service prices from its own catalogue.
    body: {
      product: input.product,
      channel: input.channel,
      customer_email: s.email,
      customer_first_name: s.email.split('@')[0],
      ...(input.cardTokenId ? { card_token_id: input.cardTokenId } : {}),
      ...(input.bank ? { bank: input.bank } : {}),
      ...(input.promoCode ? { promo_code: input.promoCode } : {}),
    },
  });
}

export function confirmOrder(
  s: Session,
  orderId: string
): Promise<{ success: boolean; granted?: boolean; status?: string | null }> {
  return call(`${PAYMENTS}/api/v1/payments/confirm`, { token: s.token, body: { order_id: orderId } });
}

export function checkPromo(
  s: Session,
  code: string,
  product: string
): Promise<{ valid: boolean; code?: string; final_usd?: number; error?: string }> {
  return call(`${PAYMENTS}/api/v1/payments/promo/validate`, { token: s.token, body: { code, product } });
}

/** Rupiah per dollar that charges are billed at, margin included. */
export function usdIdrRate(): Promise<{ usd_idr_rate: number }> {
  return call(`${PAYMENTS}/api/v1/payments/fx/current`);
}
