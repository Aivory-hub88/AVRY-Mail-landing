import { ArrowLeft, Check, Copy, Eye, EyeOff, Lock, ShieldCheck } from 'lucide-react';
import { type FormEvent, useCallback, useEffect, useState } from 'react';
import * as api from '../../checkout/api';
import { authenticate3ds, cardToken, loadMidtrans } from '../../checkout/midtrans';
import {
  DOMAIN,
  formatPrice,
  isBaseProduct,
  nameProblem,
  passwordProblem,
  PRODUCTS,
  type BaseProductId,
  type ProductId,
  type PromoQuote,
} from '../../checkout/rules';
import { Turnstile } from '../../checkout/Turnstile';
import { APP_ORIGIN, APP_SIGN_IN, onSite } from '../../lib/hosts';
import { signInBody } from '../../lib/keySignIn';
import { APPLE_DARK_PILL_BTN, APPLE_GLASS_PILL_BTN } from '../../lib/liquidGlass';
import { AivoryMailLogo } from '../AivoryMailLogo';
import { OrderSummarySidebar } from './OrderSummarySidebar';
import { LiquidGlassTabs } from '../LiquidGlassButton';

type PaymentChannel = 'credit_card' | 'gopay' | 'qris' | 'bank_transfer';

type CheckoutStep =
  | 'auth'
  | 'method'
  | 'details'
  | 'awaiting'
  | 'processing'
  | 'claim'
  | 'plan'
  | 'success';

const DEAD = ['deny', 'cancel', 'expire', 'expired', 'failure', 'failed'];
const ADD_ONS: ProductId[] = ['mail_extra_1', 'mail_extra_5', 'mail_extra_10', 'mail_storage_50', 'mail_assistant'];

const VA_BANKS = [
  { id: 'bni', label: 'BNI', logo: '/payments/banks/bni.svg', hClass: 'h-4' },
  { id: 'bri', label: 'BRI', logo: '/payments/banks/bri.svg', hClass: 'h-[18px]' },
  { id: 'mandiri', label: 'Mandiri', logo: '/payments/banks/mandiri.svg', hClass: 'h-4' },
  { id: 'bsi', label: 'BSI', logo: '/payments/banks/bsi.svg', hClass: 'h-[18px]' },
  { id: 'cimb', label: 'CIMB Niaga', logo: '/payments/banks/cimb.svg', hClass: 'h-3.5' },
  { id: 'permata', label: 'Permata', logo: '/payments/banks/permata.svg', hClass: 'h-5' },
] as const;

function initialProductFromUrl(): ProductId {
  if (typeof window === 'undefined') return 'mail_annual';
  const raw = new URLSearchParams(window.location.search).get('product');
  return raw && raw in PRODUCTS ? (raw as ProductId) : 'mail_annual';
}

function initialAuthModeFromUrl(): 'signup' | 'signin' {
  if (typeof window === 'undefined') return 'signup';
  const params = new URLSearchParams(window.location.search);
  if (params.get('mode') === 'signin') return 'signin';
  const raw = params.get('product');
  if (raw && raw in PRODUCTS && !isBaseProduct(raw as ProductId)) return 'signin';
  return 'signup';
}

function initialEmailFromUrl(): string {
  if (typeof window === 'undefined') return '';
  return new URLSearchParams(window.location.search).get('email') ?? '';
}

export function CheckoutPage({ onBackToLanding }: { onBackToLanding: () => void }) {
  const [session, setSession] = useState<api.Session | null>(() => api.savedSession());
  const [step, setStep] = useState<CheckoutStep>(() => (api.savedSession() ? 'processing' : 'auth'));
  const [status, setStatus] = useState<api.PlanStatus | null>(null);
  const [product, setProduct] = useState<ProductId>(initialProductFromUrl);
  const [promo, setPromo] = useState<PromoQuote | null>(null);

  const [authMode, setAuthMode] = useState<'signup' | 'signin'>(initialAuthModeFromUrl);
  const [name, setName] = useState('');
  const [nameCheck, setNameCheck] = useState<{ ok: boolean; message: string } | null>(null);
  const [email, setEmail] = useState(initialEmailFromUrl);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [accountPassword, setAccountPassword] = useState('');
  const [needsAccountPassword, setNeedsAccountPassword] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [turnstile, setTurnstile] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [authLoading, setAuthLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [channel, setChannel] = useState<PaymentChannel>('credit_card');
  const [vaBank, setVaBank] = useState<string>('bni');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [charge, setCharge] = useState<api.Charge | null>(null);
  const [frame, setFrame] = useState<string | null>(null);
  const [copiedVa, setCopiedVa] = useState(false);
  const [mailbox, setMailbox] = useState<{ address: string; imapPassword: string | null } | null>(null);

  const item = PRODUCTS[product];
  const finalDueUsd = promo ? promo.finalUsd : item.usd;
  const priceLabel = formatPrice(finalDueUsd);
  // A 100% code: nothing for Midtrans to collect, so no method to choose.
  const free = finalDueUsd <= 0;

  useEffect(() => {
    setNameCheck(null);
    if (!name) return;
    const problem = nameProblem(name);
    if (problem) {
      setNameCheck({ ok: false, message: problem });
      return;
    }
    let stale = false;
    const timer = window.setTimeout(async () => {
      try {
        const out = await api.nameAvailability(name);
        if (!stale)
          setNameCheck({
            ok: out.available,
            message: out.available ? `${name}@${DOMAIN} is available` : (out.message ?? 'That name is taken'),
          });
      } catch {
        // The claim after payment still checks it.
      }
    }, 400);
    return () => {
      stale = true;
      window.clearTimeout(timer);
    };
  }, [name]);

  /** Where a signed-in customer belongs depends on what they already have. */
  const route = useCallback(async (s: api.Session) => {
    const next = await api.planStatus(s);
    setStatus(next);
    setPromo(null);
    if (!next.plan_active) {
      setProduct((cur) => (isBaseProduct(cur) ? cur : 'mail_annual'));
      setStep('method');
    } else if (!isBaseProduct(product)) {
      setStep('method');
    } else if (next.used_mailboxes === 0) setStep('claim');
    else setStep('plan');
    return next;
  }, [product]);

  useEffect(() => {
    const saved = api.savedSession();
    if (!saved) return;
    route(saved).catch(() => {
      api.clearSession();
      setSession(null);
      setStep('auth');
    });
  }, [route]);

  const createMailbox = useCallback(
    async (s: api.Session) => {
      const out = await api.claimMailbox(s, name, password);
      setMailbox({ address: out.address, imapPassword: out.imap_password });
      setStep('success');
    },
    [name, password]
  );

  /** After a payment: a first purchase goes on to create the mailbox it was chosen for. */
  const paid = useCallback(async () => {
    if (!session) return;
    setError(null);
    setCharge(null);
    setStep('processing');
    try {
      const next = await route(session);
      const chosen = !nameProblem(name) && !passwordProblem(password, name);
      if (next.plan_active && next.used_mailboxes === 0 && chosen) await createMailbox(session);
    } catch (err) {
      // The money is taken care of; the mailbox form lets them finish.
      setError((err as Error).message);
      setStep('claim');
    }
  }, [session, route, name, password, createMailbox]);

  // Only the payment service decides that money arrived.
  useEffect(() => {
    const orderId = charge?.order_id;
    if (!session || !orderId) return;
    let stopped = false;
    let timer = 0;
    const check = async () => {
      try {
        const out = await api.confirmOrder(session, orderId);
        if (stopped) return;
        if (out.granted) return void paid();
        if (out.status && DEAD.includes(out.status)) {
          setCharge(null);
          setError('That payment did not go through. Choose a method and try again');
          setStep('method');
          return;
        }
      } catch {
        // A missed check is retried on the next tick.
      }
      if (!stopped) timer = window.setTimeout(check, 5000);
    };
    timer = window.setTimeout(check, 1500);
    return () => {
      stopped = true;
      window.clearTimeout(timer);
    };
  }, [charge, session, paid]);

  const handleAuthSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    if (authMode === 'signup') {
      const problem = nameProblem(name) ?? passwordProblem(password, name);
      if (problem) return setError(problem);
      if (password !== confirmPassword) return setError('Passwords do not match.');
    }
    setAuthLoading(true);
    try {
      let signedIn: api.Session;
      if (authMode === 'signin' || needsAccountPassword) {
        signedIn = await api.login(email.trim(), needsAccountPassword ? accountPassword : password);
      } else {
        if (!turnstile) throw new Error('Wait for the verification check to finish');
        try {
          signedIn = await api.register(email.trim(), password, turnstile);
        } catch (err) {
          setAttempt((n) => n + 1);
          if (!/already (registered|exists)/i.test((err as Error).message)) throw err;
          try {
            signedIn = await api.login(email.trim(), password);
          } catch {
            setNeedsAccountPassword(true);
            throw new Error('This email already has an Aivory account. Enter its password to continue');
          }
        }
      }
      setSession(signedIn);
      await route(signedIn);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setAuthLoading(false);
    }
  };

  const startCharge = async (cardTokenId?: string) => {
    if (!session) return;
    const out = await api.charge(session, {
      product,
      channel,
      cardTokenId,
      bank: channel === 'bank_transfer' ? vaBank : undefined,
      promoCode: promo?.code,
    });
    if (out.free) return void paid();
    if (!out.success || !out.order_id) throw new Error(out.error || 'The payment could not be started');
    if (channel === 'credit_card' && out.redirect_url) await authenticate3ds(out.redirect_url, setFrame);
    setCharge(out);
    setStep('awaiting');
  };

  const handleMethodContinue = async () => {
    setError(null);
    if (!free && channel === 'credit_card') return setStep('details');
    setStep('processing');
    try {
      await startCharge();
    } catch (err) {
      setError((err as Error).message);
      setStep('method');
    }
  };

  const cardDetailsValid =
    cardNumber.replace(/\D/g, '').length >= 12 && cardExpiry.length === 5 && cardCvv.length >= 3;

  const handleCompletePayment = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setStep('processing');
    try {
      const key = await api.clientKey();
      await loadMidtrans(key.client_key, key.is_production);
      await startCharge(await cardToken(cardNumber, cardExpiry, cardCvv));
    } catch (err) {
      setError((err as Error).message);
      setStep('details');
    }
  };

  const handleClaim = async (e: FormEvent) => {
    e.preventDefault();
    if (!session) return;
    setError(null);
    const problem = nameProblem(name) ?? passwordProblem(password, name);
    if (problem) return setError(problem);
    setAuthLoading(true);
    try {
      await createMailbox(session);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setAuthLoading(false);
    }
  };

  const openInbox = async () => {
    if (!mailbox) return;
    // The session belongs to the app's origin, so sign in there.
    if (onSite) return window.location.assign(APP_SIGN_IN);
    setAuthLoading(true);
    try {
      const res = await fetch('/v1/auth/login', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(await signInBody(mailbox.address, password)),
      });
      const json = await res.json();
      if (json?.data?.token) {
        localStorage.setItem('aivory_mail_token', json.data.token);
        localStorage.setItem('aivory_mail_email', json.data.email || mailbox.address);
        window.location.href = '/inbox';
        return;
      }
    } catch {
      // Fall through to the sign-in form.
    }
    window.location.assign(onSite ? APP_SIGN_IN : '/?signin=1');
  };

  const selectBaseProduct = (next: BaseProductId) => {
    setProduct(next);
    setPromo(null);
    setError(null);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('product', next);
      window.history.replaceState({}, '', url.toString());
    }
  };

  const signOut = () => {
    api.clearSession();
    setSession(null);
    setStatus(null);
    setPromo(null);
    setProduct((cur) => (isBaseProduct(cur) ? cur : 'mail_annual'));
    setNeedsAccountPassword(false);
    setError(null);
    setStep('auth');
  };

  const copyText = async (val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedVa(true);
      setTimeout(() => setCopiedVa(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  const stepIndex =
    step === 'auth'
      ? 1
      : step === 'method'
        ? 2
        : step === 'details' || step === 'awaiting' || step === 'processing'
          ? 3
          : 4;
  const buying = step === 'auth' || step === 'method' || step === 'details' || step === 'awaiting';

  const inputCls =
    'min-h-12 w-full rounded-2xl border border-black/[0.12] bg-white px-4 py-3 text-[15px] text-[#1d1d1f] placeholder:text-[#86868b] transition-colors focus:border-[#0066cc] focus:outline-none';
  const labelCls = 'mb-1.5 block text-xs font-semibold text-[#424245]';

  const nameField = (
    <div>
      <label htmlFor="checkout-name" className={labelCls}>
        Onboarding Address
      </label>
      <div className="flex min-h-12 items-center rounded-2xl border border-black/[0.12] bg-white pr-4 focus-within:border-[#0066cc]">
        <input
          id="checkout-name"
          required
          value={name}
          onChange={(e) => setName(e.target.value.toLowerCase().replace(/\s|@.*/g, ''))}
          placeholder="yourname"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          className="min-h-11 w-full min-w-0 rounded-2xl bg-transparent px-4 text-[15px] text-[#1d1d1f] placeholder:text-[#86868b] focus:outline-none"
        />
        <span className="shrink-0 text-[15px] font-medium text-[#424245]">@{DOMAIN}</span>
      </div>
      {nameCheck && (
        <p role="status" className={`mt-1.5 text-xs font-medium ${nameCheck.ok ? 'text-[#0e8a92]' : 'text-[#d96518]'}`}>
          {nameCheck.message}
        </p>
      )}
      <p className="mt-1.5 text-[12px] text-[#6e6e73]">
        Onboard with @aivorymail.com first, then bring your own domain in Settings.
      </p>
    </div>
  );

  const passwordField = (label: string, autoComplete: string) => (
    <div>
      <label htmlFor="checkout-password" className={labelCls}>
        {label}
      </label>
      <div className="relative flex items-center">
        <input
          id="checkout-password"
          type={showPassword ? 'text' : 'password'}
          required
          autoComplete={autoComplete}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Minimum 8 characters"
          className={`${inputCls} pr-11`}
        />
        <button
          type="button"
          onClick={() => setShowPassword((s) => !s)}
          aria-pressed={showPassword}
          aria-label={showPassword ? 'Hide password' : 'Show password'}
          className="absolute right-3 inline-flex h-8 w-8 items-center justify-center rounded-full text-[#6e6e73] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#1d1d1f]"
        >
          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
    </div>
  );

  const primary = (label: string) => (
    <button
      type="submit"
      disabled={authLoading}
      className={`mt-2 min-h-12 w-full rounded-full text-sm font-semibold disabled:opacity-50 ${APPLE_DARK_PILL_BTN}`}
    >
      {authLoading ? 'Please wait…' : label}
    </button>
  );

  return (
    <div className="min-h-screen bg-white text-[#1d1d1f] font-sans">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-12">
        {/* Left Checkout Column (aivory.uk multi-step architecture in clean Apple light design) */}
        <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7 xl:col-span-8 lg:px-14 lg:py-10">
          {/* Checkout Top Bar */}
          <header className="flex flex-wrap items-center justify-between gap-4 border-b border-black/[0.07] pb-6">
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBackToLanding}
                className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.1] bg-[#f5f5f7] px-3.5 py-1.5 text-xs font-medium text-[#1d1d1f] transition-colors [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#e8e8ed]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Back
              </button>
              <AivoryMailLogo size="md" />
            </div>
          </header>

          {/* Main Centered Step Stage */}
          <main className="mx-auto my-10 w-full max-w-lg flex-1">
            {/* Step Progress Indicator */}
            <nav
              aria-label="Checkout progress"
              hidden={step === 'plan'}
              className={step === 'plan' ? 'hidden' : 'mb-8 flex items-center justify-between text-xs'}
            >
              {[
                [1, '1. Your Address'],
                [2, '2. Payment Method'],
                [3, '3. Pay'],
                [4, '4. Inbox'],
              ].map(([num, label]) => {
                const active = stepIndex === num;
                const done = stepIndex > (num as number);
                return (
                  <span
                    key={label}
                    aria-current={active ? 'step' : undefined}
                    className={`font-medium ${
                      active
                        ? 'font-bold text-[#1d1d1f]'
                        : done
                          ? 'text-[#0e8a92]'
                          : 'text-[#86868b]'
                    }`}
                  >
                    {label}
                  </span>
                );
              })}
            </nav>

            {error && (
              <div
                role="alert"
                className="mb-6 flex items-center justify-between rounded-2xl border border-[#d96518]/30 bg-[#d96518]/[0.07] px-4 py-3 text-xs font-medium text-[#1d1d1f]"
              >
                <span>{error}</span>
                <button
                  type="button"
                  onClick={() => setError(null)}
                  className="ml-3 font-bold text-[#6e6e73]"
                >
                  ✕
                </button>
              </div>
            )}

            {/* STEP 1: MANDATORY ACCOUNT + DOMAIN SETUP */}
            {step === 'auth' && (
              <div>
                <div className="mb-6 rounded-2xl bg-[#f5f5f7] px-4 py-3 text-xs leading-relaxed text-[#424245]">
                  {isBaseProduct(product) ? (
                    <>
                      <strong className="font-semibold text-[#1d1d1f]">
                        Paid workspace required:
                      </strong>{' '}
                      Complete checkout to unlock your{' '}
                      {PRODUCTS[product].seats > 0 ? PRODUCTS[product].seats : 15} private mailboxes.
                    </>
                  ) : (
                    <>
                      <strong className="font-semibold text-[#1d1d1f]">
                        Existing plan required:
                      </strong>{' '}
                      Sign in to your billing account to add{' '}
                      {PRODUCTS[product].seats > 0 ? `+${PRODUCTS[product].seats} extra mailboxes` : PRODUCTS[product].name} to your plan.
                    </>
                  )}
                </div>

                <h1 className="text-3xl font-bold tracking-[-0.03em] text-[#1d1d1f]">
                  {authMode === 'signup' ? 'Claim your address.' : 'Sign in to your plan.'}
                </h1>
                <p className="mt-1.5 text-sm text-[#6e6e73]">
                  {isBaseProduct(product) && PRODUCTS[product].seats > 0
                    ? `${PRODUCTS[product].seats} Mailboxes`
                    : PRODUCTS[product].name}{' '}
                  · <strong className="font-semibold text-[#1d1d1f]">{priceLabel}</strong>{' '}
                  {product === 'mail_assistant' ? 'a month' : 'a year'}
                </p>

                {isBaseProduct(product) && (
                  <div className="mt-4 space-y-3">
                    <LiquidGlassTabs
                      ariaLabel="Select mailbox plan"
                      fullWidth
                      value={product}
                      onChange={selectBaseProduct}
                      options={[
                        { id: 'mail_annual_5', label: '5 seats · $7/yr' },
                        { id: 'mail_annual_10', label: '10 seats · $11/yr' },
                        { id: 'mail_annual', label: '15 seats · $15/yr' },
                      ]}
                      className="border border-black/[0.08] bg-[#f5f5f7] [&_button]:min-h-9 [&_button]:font-bold [&_button[aria-selected=false]]:!text-[#1d1d1f]/80 [&_button[aria-selected=false]]:hover:!text-[#1d1d1f]"
                    />
                    <LiquidGlassTabs
                      ariaLabel="Checkout account mode"
                      fullWidth
                      value={authMode}
                      onChange={(next) => {
                        setAuthMode(next);
                        setError(null);
                      }}
                      options={[
                        { id: 'signup', label: 'New Address' },
                        { id: 'signin', label: 'Manage My Plan' },
                      ]}
                      className="[&_button]:min-h-9"
                    />
                  </div>
                )}

                <form onSubmit={handleAuthSubmit} className="mt-6 space-y-4">
                  {authMode === 'signup' && (
                    <>
                      {nameField}
                      {passwordField('Password for This Mailbox', 'new-password')}
                      <div>
                        <label htmlFor="checkout-confirm" className={labelCls}>
                          Confirm Password
                        </label>
                        <input
                          id="checkout-confirm"
                          type={showPassword ? 'text' : 'password'}
                          required
                          autoComplete="new-password"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder="Re-enter password"
                          className={inputCls}
                        />
                      </div>
                    </>
                  )}

                  <div>
                    <label htmlFor="checkout-email" className={labelCls}>
                      {authMode === 'signup' ? 'Your Current Email (for receipts)' : 'Billing Email'}
                    </label>
                    <input
                      id="checkout-email"
                      type="email"
                      required
                      autoComplete="email"
                      autoCapitalize="none"
                      spellCheck={false}
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setNeedsAccountPassword(false);
                      }}
                      placeholder="you@example.com"
                      className={inputCls}
                    />
                  </div>

                  {authMode === 'signin' && passwordField('Password', 'current-password')}

                  {authMode === 'signup' && needsAccountPassword && (
                    <div>
                      <label htmlFor="checkout-account" className={labelCls}>
                        Password of Your Aivory Account
                      </label>
                      <input
                        id="checkout-account"
                        type="password"
                        required
                        autoComplete="current-password"
                        value={accountPassword}
                        onChange={(e) => setAccountPassword(e.target.value)}
                        className={inputCls}
                      />
                    </div>
                  )}

                  {authMode === 'signup' && !needsAccountPassword && (
                    <Turnstile attempt={attempt} onToken={setTurnstile} />
                  )}

                  {primary(authMode === 'signup' ? 'Continue to Payment Method' : 'Sign In')}
                </form>
              </div>
            )}

            {/* STEP 2: PAYMENT METHOD (Exact aivory.uk Midtrans Channels) */}
            {step === 'method' && (
              <div>
                <button
                  type="button"
                  onClick={isBaseProduct(product) ? signOut : () => setStep('plan')}
                  className="mb-4 inline-flex items-center gap-1 text-xs font-medium text-[#6e6e73] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#1d1d1f]"
                >
                  {isBaseProduct(product) ? `← Account (${session?.email ?? ''})` : '← Your plan'}
                </button>

                <p className="text-xs font-semibold uppercase tracking-wider text-[#6e6e73]">
                  Total Due Today
                </p>
                <h1 className="mt-1 text-4xl font-bold tracking-[-0.03em] text-[#1d1d1f] sm:text-5xl">
                  {priceLabel}
                </h1>
                <p className="mt-2 text-sm text-[#6e6e73]">
                  {free ? 'Your promo code covers' : 'Select how you’d like to pay for'}{' '}
                  <strong className="font-semibold text-[#1d1d1f]">{item.name}</strong> ({item.note}).
                  {free && ' There is nothing to pay.'}
                </p>

                {isBaseProduct(product) && (
                  <div className="mt-4">
                    <LiquidGlassTabs
                      ariaLabel="Select mailbox plan"
                      fullWidth
                      value={product}
                      onChange={selectBaseProduct}
                      options={[
                        { id: 'mail_annual_5', label: '5 seats · $7/yr' },
                        { id: 'mail_annual_10', label: '10 seats · $11/yr' },
                        { id: 'mail_annual', label: '15 seats · $15/yr' },
                      ]}
                      className="border border-black/[0.08] bg-[#f5f5f7] [&_button]:min-h-9 [&_button]:font-bold [&_button[aria-selected=false]]:!text-[#1d1d1f]/80 [&_button[aria-selected=false]]:hover:!text-[#1d1d1f]"
                    />
                  </div>
                )}

                {!free && (
                <fieldset className="mt-7">
                  <legend className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#6e6e73]">
                    Payment Method
                  </legend>
                  <div className="divide-y divide-black/[0.08] overflow-hidden rounded-2xl border border-black/[0.12] bg-white">
                    {/* Credit / Debit Card */}
                    <label
                      className={`flex cursor-pointer items-center justify-between p-4 transition-colors ${
                        channel === 'credit_card' ? 'bg-[#0066cc]/[0.04]' : 'hover:bg-[#f5f5f7]/60'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="payment_channel"
                          checked={channel === 'credit_card'}
                          onChange={() => setChannel('credit_card')}
                          className="h-4 w-4 accent-[#0066cc]"
                        />
                        <span className="text-sm font-semibold text-[#1d1d1f]">
                          Credit / Debit Card
                        </span>
                      </span>
                      <span className="flex items-center gap-2.5">
                        <img
                          src="/payments/visa.svg"
                          alt="Visa"
                          className="h-3.5 w-auto brightness-0 opacity-85"
                        />
                        <img
                          src="/payments/mastercard.svg"
                          alt="Mastercard"
                          className="h-[18px] w-auto"
                        />
                      </span>
                    </label>

                    {/* GoPay */}
                    <label
                      className={`flex cursor-pointer items-center justify-between p-4 transition-colors ${
                        channel === 'gopay' ? 'bg-[#0066cc]/[0.04]' : 'hover:bg-[#f5f5f7]/60'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="payment_channel"
                          checked={channel === 'gopay'}
                          onChange={() => setChannel('gopay')}
                          className="h-4 w-4 accent-[#0066cc]"
                        />
                        <span className="text-sm font-semibold text-[#1d1d1f]">
                          GoPay (E-Wallet)
                        </span>
                      </span>
                      <img src="/payments/gopay.svg" alt="GoPay" className="h-3.5 w-auto" />
                    </label>

                    {/* QRIS */}
                    <label
                      className={`flex cursor-pointer items-center justify-between p-4 transition-colors ${
                        channel === 'qris' ? 'bg-[#0066cc]/[0.04]' : 'hover:bg-[#f5f5f7]/60'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="payment_channel"
                          checked={channel === 'qris'}
                          onChange={() => setChannel('qris')}
                          className="h-4 w-4 accent-[#0066cc]"
                        />
                        <span className="text-sm font-semibold text-[#1d1d1f]">QRIS</span>
                      </span>
                      <img
                        src="/payments/qris.svg"
                        alt="QRIS"
                        className="h-3.5 w-auto brightness-0 opacity-85"
                      />
                    </label>

                    {/* Virtual Account / Bank Transfer */}
                    <label
                      className={`flex cursor-pointer items-center justify-between p-4 transition-colors ${
                        channel === 'bank_transfer'
                          ? 'bg-[#0066cc]/[0.04]'
                          : 'hover:bg-[#f5f5f7]/60'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="payment_channel"
                          checked={channel === 'bank_transfer'}
                          onChange={() => setChannel('bank_transfer')}
                          className="h-4 w-4 accent-[#0066cc]"
                        />
                        <span className="text-sm font-semibold text-[#1d1d1f]">
                          Virtual Account / Bank Transfer
                        </span>
                      </span>
                      <span className="hidden items-center gap-2 sm:flex">
                        {VA_BANKS.slice(0, 3).map((b) => (
                          <img key={b.id} src={b.logo} alt={b.label} className="h-3 w-auto" />
                        ))}
                        <span className="text-[11px] font-medium text-[#6e6e73]">+3</span>
                      </span>
                    </label>
                  </div>
                </fieldset>
                )}

                {!free && channel === 'bank_transfer' && (
                  <div className="mt-5">
                    <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[#6e6e73]">
                      Choose Virtual Account Bank
                    </p>
                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                      {VA_BANKS.map((bank) => (
                        <button
                          key={bank.id}
                          type="button"
                          onClick={() => setVaBank(bank.id)}
                          aria-pressed={vaBank === bank.id}
                          className={`flex h-14 items-center justify-center rounded-2xl border px-3 transition-colors ${
                            vaBank === bank.id
                              ? 'border-[#0066cc] bg-[#0066cc]/[0.04] ring-1 ring-[#0066cc]'
                              : 'border-black/[0.1] bg-white [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#f5f5f7]'
                          }`}
                        >
                          <img src={bank.logo} alt={bank.label} className={`${bank.hClass} w-auto`} />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleMethodContinue}
                  className={`mt-7 min-h-12 w-full rounded-full text-sm font-semibold ${APPLE_DARK_PILL_BTN}`}
                >
                  {free ? 'Activate for Free' : 'Continue to Payment'}
                </button>

                {!free && (
                <div className="mt-7 flex items-center justify-center gap-2.5 text-xs text-[#6e6e73]">
                  <Lock className="h-3.5 w-3.5 text-[#0e8a92]" aria-hidden="true" />
                  <span>Secured by</span>
                  <img
                    src="/payments/midtrans-blue.svg"
                    alt="Midtrans"
                    className="h-3.5 w-auto"
                  />
                </div>
                )}
              </div>
            )}

            {/* STEP 3A: CARD / GOOGLE PAY / GOPAY DETAILS */}
            {step === 'details' && (
              <div>
                <button
                  type="button"
                  onClick={() => setStep('method')}
                  className="mb-4 inline-flex items-center gap-1 text-xs font-medium text-[#6e6e73] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#1d1d1f]"
                >
                  ← Change payment method
                </button>

                <h1 className="text-2xl font-bold tracking-[-0.025em] text-[#1d1d1f] sm:text-3xl">
                  Enter card details.
                </h1>
                <p className="mt-1 text-sm text-[#6e6e73]">
                  Charging <strong className="font-semibold text-[#1d1d1f]">{priceLabel}</strong> for {item.name}.
                </p>

                  <form onSubmit={handleCompletePayment} className="mt-6 space-y-4">
                    <div>
                      <label htmlFor="cc-num" className={labelCls}>
                        Card Number
                      </label>
                      <div className="relative flex items-center">
                        <input
                          id="cc-num"
                          type="text"
                          inputMode="numeric"
                          autoComplete="cc-number"
                          placeholder="4811 1111 1111 1114"
                          value={cardNumber}
                          onChange={(e) =>
                            setCardNumber(
                              e.target.value.replace(/\D/g, '').slice(0, 19).replace(/(.{4})/g, '$1 ').trim()
                            )
                          }
                          required
                          className={`${inputCls} pr-14 font-mono`}
                        />
                        {cardNumber.startsWith('4') && (
                          <img src="/payments/visa.svg" alt="Visa" className="pointer-events-none absolute right-4 h-3.5 w-auto brightness-0" />
                        )}
                        {/^5[1-5]/.test(cardNumber) && (
                          <img src="/payments/mastercard.svg" alt="Mastercard" className="pointer-events-none absolute right-4 h-5 w-auto" />
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="cc-exp" className={labelCls}>
                          Expiry (MM/YY)
                        </label>
                        <input
                          id="cc-exp"
                          type="text"
                          inputMode="numeric"
                          autoComplete="cc-exp"
                          placeholder="08/29"
                          value={cardExpiry}
                          onChange={(e) => {
                            const d = e.target.value.replace(/\D/g, '').slice(0, 4);
                            setCardExpiry(d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d);
                          }}
                          required
                          className={`${inputCls} font-mono`}
                        />
                      </div>
                      <div>
                        <label htmlFor="cc-csc" className={labelCls}>
                          CVV
                        </label>
                        <input
                          id="cc-csc"
                          type="password"
                          inputMode="numeric"
                          autoComplete="cc-csc"
                          placeholder="123"
                          maxLength={4}
                          value={cardCvv}
                          onChange={(e) =>
                            setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 4))
                          }
                          required
                          className={`${inputCls} font-mono`}
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={!cardDetailsValid}
                      className={`mt-4 min-h-12 w-full rounded-full text-sm font-semibold disabled:opacity-45 ${APPLE_DARK_PILL_BTN}`}
                    >
                      Pay {priceLabel}
                    </button>
                  </form>
              </div>
            )}

            {/* STEP 3B: AWAITING PAYMENT */}
            {step === 'awaiting' && charge && (
              <div className="rounded-[28px] border border-black/[0.08] bg-[#f5f5f7] p-7 text-center sm:p-9">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#6e6e73]">
                  {charge.va_number
                    ? `${(charge.va_bank || vaBank).toUpperCase()} Virtual Account`
                    : charge.qr_url
                      ? 'Scan to Complete Payment'
                      : 'Confirming Your Payment'}
                </p>
                {charge.amount_idr !== undefined && (
                  <p className="mt-2 text-3xl font-bold tracking-[-0.025em] text-[#1d1d1f]">
                    Rp {charge.amount_idr.toLocaleString('id-ID')}
                  </p>
                )}
                {charge.expiry_time && (
                  <p className="mt-1 text-xs text-[#6e6e73]">Pay before {charge.expiry_time} WIB</p>
                )}

                {charge.va_number ? (
                  <div className="mt-6 rounded-2xl border border-black/[0.08] bg-white p-5 text-left">
                    {charge.biller_code && (
                      <div className="mb-3 border-b border-black/[0.06] pb-3">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6e6e73]">
                          Mandiri Company / Biller Code
                        </p>
                        <p className="mt-0.5 font-mono text-lg font-bold text-[#1d1d1f]">{charge.biller_code}</p>
                      </div>
                    )}
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6e6e73]">
                      {charge.biller_code ? 'Bill Key' : 'Virtual Account Number'}
                    </p>
                    <div className="mt-1 flex items-center justify-between gap-2">
                      <p className="break-all font-mono text-xl font-bold tracking-wide text-[#1d1d1f]">{charge.va_number}</p>
                      <button
                        type="button"
                        onClick={() => charge.va_number && void copyText(charge.va_number)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f5f7] px-3 py-1.5 text-xs font-semibold text-[#1d1d1f] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#e8e8ed]"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        {copiedVa ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                  </div>
                ) : charge.qr_url ? (
                  <img
                    src={charge.qr_url}
                    alt="Payment QR code"
                    className="mx-auto mt-6 h-56 w-56 rounded-2xl border border-black/[0.08] bg-white p-3 shadow-sm"
                  />
                ) : null}

                <p role="status" className="mt-6 text-xs text-[#6e6e73]">
                  This page continues by itself once the payment arrives
                </p>
                <div className="mt-5 space-y-2.5">
                  {charge.deeplink_url && (
                    <a
                      href={charge.deeplink_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex min-h-12 w-full items-center justify-center rounded-full text-sm font-semibold ${APPLE_DARK_PILL_BTN}`}
                    >
                      Open the GoPay App
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setCharge(null);
                      setStep('method');
                    }}
                    className={`min-h-11 w-full rounded-full text-xs font-medium ${APPLE_GLASS_PILL_BTN}`}
                  >
                    Choose Another Payment Method
                  </button>
                </div>
              </div>
            )}

            {/* PROCESSING */}
            {step === 'processing' && (
              <div className="py-20 text-center">
                <div className="mx-auto h-11 w-11 animate-spin rounded-full border-[3px] border-black/10 border-t-[#1d1d1f]" />
                <p className="mt-5 text-base font-semibold text-[#1d1d1f]">One moment…</p>
              </div>
            )}

            {step === 'claim' && (
              <div>
                <h1 className="text-3xl font-bold tracking-[-0.03em] text-[#1d1d1f]">Create your mailbox.</h1>
                <p className="mt-1.5 text-sm text-[#6e6e73]">Your plan is active.</p>
                <form onSubmit={handleClaim} className="mt-6 space-y-4">
                  {nameField}
                  {passwordField('Password for This Mailbox', 'new-password')}
                  {primary('Create Mailbox')}
                </form>
              </div>
            )}

            {step === 'plan' && status && (
              <div>
                <h1 className="text-3xl font-bold tracking-[-0.03em] text-[#1d1d1f]">Your plan.</h1>
                <p className="mt-1.5 text-sm text-[#6e6e73]">
                  {status.used_mailboxes} of {status.max_mailboxes} mailboxes used
                  {status.plan_expires_at
                    ? ` · until ${new Date(status.plan_expires_at).toLocaleDateString('en-GB')}`
                    : ''}
                </p>
                <ul className="mt-5 divide-y divide-black/[0.07] rounded-2xl bg-[#f5f5f7] px-4">
                  {status.mailboxes.map((m) => (
                    <li key={m.address} className="break-all py-3 text-sm font-medium">
                      {m.address}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex gap-3">
                  <a
                    href={onSite ? `${APP_ORIGIN}/inbox` : '/inbox'}
                    className={`inline-flex min-h-11 flex-1 items-center justify-center rounded-full text-sm font-semibold ${APPLE_DARK_PILL_BTN}`}
                  >
                    Open Inbox
                  </a>
                  {status.used_mailboxes < status.max_mailboxes && (
                    <button
                      type="button"
                      onClick={() => {
                        setName('');
                        setPassword('');
                        setError(null);
                        setStep('claim');
                      }}
                      className={`min-h-11 flex-1 rounded-full text-sm font-semibold ${APPLE_GLASS_PILL_BTN}`}
                    >
                      Add a Mailbox
                    </button>
                  )}
                </div>
                <h2 className="mt-8 text-xs font-semibold uppercase tracking-wider text-[#6e6e73]">Add-ons</h2>
                <ul className="mt-2 divide-y divide-black/[0.08] overflow-hidden rounded-2xl border border-black/[0.12]">
                  {ADD_ONS.map((id) => (
                    <li key={id} className="flex items-center justify-between gap-3 p-4">
                      <div>
                        <p className="text-sm font-semibold">{PRODUCTS[id].name}</p>
                        <p className="text-xs text-[#6e6e73]">
                          {formatPrice(PRODUCTS[id].usd)} · {PRODUCTS[id].note}
                        </p>
                      </div>
                      {id === 'mail_assistant' && status.assistant_active ? (
                        <span className="text-xs font-semibold text-[#0e8a92]">Active</span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setProduct(id);
                            setPromo(null);
                            setError(null);
                            setStep('method');
                          }}
                          className={`rounded-full px-5 py-2 text-xs font-semibold ${APPLE_GLASS_PILL_BTN}`}
                        >
                          Add
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
                <button type="button" onClick={signOut} className="mt-6 text-xs font-medium text-[#6e6e73]">
                  Sign out ({session?.email})
                </button>
              </div>
            )}

            {/* STEP 4: SUCCESS */}
            {step === 'success' && mailbox && (
              <div className="rounded-[28px] border border-black/[0.08] bg-[#f5f5f7] p-8 text-center sm:p-10">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#0e8a92] text-white">
                  <Check className="h-7 w-7 stroke-[2.5]" aria-hidden="true" />
                </div>
                <h1 className="mt-5 text-3xl font-bold tracking-[-0.03em] text-[#1d1d1f]">Your mailbox is ready.</h1>
                <p className="mt-2 break-all text-base font-semibold text-[#1d1d1f]">{mailbox.address}</p>
                {mailbox.imapPassword && (
                  <div className="mt-6 rounded-2xl border border-black/[0.06] bg-white p-5 text-left">
                    <p className="text-xs text-[#6e6e73]">Password for mail apps (IMAP), shown only once</p>
                    <p className="mt-1 break-all font-mono text-sm font-semibold">{mailbox.imapPassword}</p>
                  </div>
                )}
                <button
                  type="button"
                  disabled={authLoading}
                  onClick={() => void openInbox()}
                  className={`mt-7 min-h-12 w-full rounded-full text-sm font-semibold disabled:opacity-50 ${APPLE_DARK_PILL_BTN}`}
                >
                  Open Aivory Mail
                </button>
              </div>
            )}

            {frame && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                <iframe title="Bank verification" src={frame} className="h-[600px] w-full max-w-md rounded-3xl bg-white" />
              </div>
            )}
          </main>

          {/* Trust Footer inside Checkout */}
          <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.07] pt-5 text-xs text-[#86868b]">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-[#0e8a92]" aria-hidden="true" />
              TLS 1.3 + PCI-DSS compliant tokenisation
            </span>
            <span>Need help? hello@aivory.uk</span>
          </footer>
        </div>

        {/* Right Order Summary Sidebar */}
        <div className="flex flex-col lg:col-span-5 xl:col-span-4">
          <OrderSummarySidebar
            product={buying || step === 'processing' ? product : 'mail_annual'}
            name={mailbox?.address ?? (name ? `${name}@${DOMAIN}` : (status?.mailboxes[0]?.address ?? ''))}
            orderId={charge?.order_id}
            session={session}
            showTotal={buying}
            promo={promo}
            onPromoChange={setPromo}
          />
        </div>
      </div>
    </div>
  );
}
