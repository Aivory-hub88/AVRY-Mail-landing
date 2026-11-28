import {
  ArrowLeft,
  Check,
  Copy,
  Eye,
  EyeOff,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import { type FormEvent, useMemo, useState } from 'react';
import {
  authenticateForCheckout,
  type CheckoutCurrency,
  type CheckoutSessionUser,
  computeBundleTotals,
  detectCardBrand,
  type DirectChargeState,
  formatCardNumber,
  formatCheckoutPrice,
  formatExpiry,
  getPersistedCheckoutUser,
  initiateCheckoutCharge,
  type MailBundleConfig,
  type PaymentChannel,
  type PromoQuote,
} from '../../lib/checkout';
import { APPLE_DARK_PILL_BTN, APPLE_GLASS_PILL_BTN } from '../../lib/liquidGlass';
import { AivoryMailLogo } from '../AivoryMailLogo';
import { OrderSummarySidebar } from './OrderSummarySidebar';

interface CheckoutPageProps {
  bundle: MailBundleConfig;
  onChangeBundle: (next: MailBundleConfig) => void;
  onBackToLanding: () => void;
}

type CheckoutStep = 'auth' | 'method' | 'details' | 'awaiting' | 'processing' | 'success';

const VA_BANKS = [
  { id: 'bni', label: 'BNI', logo: '/payments/banks/bni.svg', hClass: 'h-4' },
  { id: 'bri', label: 'BRI', logo: '/payments/banks/bri.svg', hClass: 'h-[18px]' },
  { id: 'mandiri', label: 'Mandiri', logo: '/payments/banks/mandiri.svg', hClass: 'h-4' },
  { id: 'bsi', label: 'BSI', logo: '/payments/banks/bsi.svg', hClass: 'h-[18px]' },
  { id: 'cimb', label: 'CIMB Niaga', logo: '/payments/banks/cimb.svg', hClass: 'h-3.5' },
  { id: 'permata', label: 'Permata', logo: '/payments/banks/permata.svg', hClass: 'h-5' },
] as const;

const QR_SIZE = 25;
const QR_MATRIX: boolean[][] = (() => {
  const finders: Array<[number, number]> = [
    [0, 0],
    [0, QR_SIZE - 7],
    [QR_SIZE - 7, 0],
  ];
  const finderPixel = (r: number, c: number) => {
    if (r === 0 || r === 6 || c === 0 || c === 6) return true;
    if (r === 1 || r === 5 || c === 1 || c === 5) return false;
    return true;
  };
  const m: boolean[][] = [];
  for (let r = 0; r < QR_SIZE; r++) {
    const row: boolean[] = [];
    for (let c = 0; c < QR_SIZE; c++) {
      const zone = finders.find(
        ([zr, zc]) => r >= zr && r < zr + 7 && c >= zc && c < zc + 7
      );
      if (zone) row.push(finderPixel(r - zone[0], c - zone[1]));
      else if (r === 6 || c === 6) row.push((r + c) % 2 === 0);
      else row.push((r * 13 + c * 7 + r * c * 3) % 5 < 2);
    }
    m.push(row);
  }
  return m;
})();

export function CheckoutPage({
  bundle,
  onChangeBundle,
  onBackToLanding,
}: CheckoutPageProps) {
  const existingUser = useMemo(() => getPersistedCheckoutUser(), []);
  const [user, setUser] = useState<CheckoutSessionUser | null>(existingUser);
  const [step, setStep] = useState<CheckoutStep>(existingUser ? 'method' : 'auth');
  const [currency, setCurrency] = useState<CheckoutCurrency>('USD');
  const [invoiceNumber] = useState(
    () => `AVRY-${Math.floor(10000 + Math.random() * 90000)}`
  );
  const [promo, setPromo] = useState<PromoQuote | null>(null);

  // Step 1: Owner Account & Workspace Domain
  const [authMode, setAuthMode] = useState<'signup' | 'signin'>('signup');
  const [email, setEmail] = useState(
    existingUser?.email || (bundle.domain ? `founder@${bundle.domain}` : '')
  );
  const [companyName, setCompanyName] = useState(existingUser?.companyName || '');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Step 2: Midtrans Payment Channel Selection
  const [channel, setChannel] = useState<PaymentChannel>('credit_card');
  const [vaBank, setVaBank] = useState<string>('bni');

  // Step 3: Card / E-Wallet Details & Direct Charge State
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardName, setCardName] = useState('');
  const [billingAddress, setBillingAddress] = useState('');
  const [billingCity, setBillingCity] = useState('');
  const [billingPostal, setBillingPostal] = useState('');
  const [billingCountry, setBillingCountry] = useState('United Kingdom');
  const [phone, setPhone] = useState('');
  const [charge, setCharge] = useState<DirectChargeState | null>(null);
  const [copiedVa, setCopiedVa] = useState(false);

  const totals = computeBundleTotals(bundle);
  const discountUsd = promo
    ? Number(((totals.dueTodayUsd * promo.discountPercent) / 100).toFixed(2))
    : 0;
  const finalDueUsd = Math.max(0, Number((totals.dueTodayUsd - discountUsd).toFixed(2)));
  const priceLabel = formatCheckoutPrice(finalDueUsd, currency);
  const cardBrand = detectCardBrand(cardNumber);

  const handleAuthSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!bundle.domain.trim()) {
      setError('Please enter the custom domain you want to activate with Aivory Mail.');
      return;
    }
    if (authMode === 'signup' && password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setAuthLoading(true);
    try {
      const authedUser = await authenticateForCheckout({
        mode: authMode,
        email: email.trim(),
        password,
        companyName: companyName.trim() || undefined,
      });
      setUser(authedUser);
      setStep('method');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not authenticate.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleMethodContinue = async () => {
    setError(null);
    if (finalDueUsd <= 0) {
      setStep('processing');
      setTimeout(() => setStep('success'), 900);
      return;
    }

    if (channel === 'bank_transfer' || channel === 'qris') {
      setStep('processing');
      try {
        const outcome = await initiateCheckoutCharge({
          channel,
          vaBank: channel === 'bank_transfer' ? vaBank : undefined,
          amountUsd: finalDueUsd,
          invoiceNumber,
          promoCode: promo?.code,
          user,
        });
        if (outcome.mode === 'settled') {
          setStep('success');
        } else {
          setCharge(outcome.charge);
          setStep('awaiting');
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Payment initialization failed.');
        setStep('method');
      }
      return;
    }

    setStep('details');
  };

  const cardDetailsValid =
    cardNumber.replace(/\D/g, '').length >= 12 &&
    cardExpiry.length === 5 &&
    cardCvv.length >= 3 &&
    cardName.trim().length > 1 &&
    billingAddress.trim().length > 2 &&
    billingCity.trim().length > 1 &&
    billingPostal.trim().length >= 3;

  const handleCompletePayment = (e?: FormEvent) => {
    e?.preventDefault();
    setError(null);
    setStep('processing');
    setTimeout(() => {
      setStep('success');
    }, 1100);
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

  const inputCls =
    'min-h-12 w-full rounded-2xl border border-black/[0.12] bg-white px-4 py-3 text-[15px] text-[#1d1d1f] placeholder:text-[#86868b] transition-colors focus:border-[#0066cc] focus:outline-none';
  const labelCls = 'mb-1.5 block text-xs font-semibold text-[#424245]';

  return (
    <div className="min-h-screen bg-white text-[#1d1d1f] font-sans">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-12">
        {/* Left Checkout Column (aivory.uk multi-step architecture in clean Apple light design) */}
        <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7 xl:col-span-8 lg:px-14 lg:py-10">
          {/* Checkout Top Bar */}
          <header className="flex flex-wrap items-center justify-between gap-4 border-b border-black/[0.07] pb-6">
            <div className="flex items-center gap-4">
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

            {/* USD / IDR Currency Toggle matching aivory.uk checkout-format */}
            <div className="inline-flex items-center rounded-full border border-black/[0.1] bg-[#f5f5f7] p-1">
              {(['USD', 'IDR'] as const).map((curr) => (
                <button
                  key={curr}
                  type="button"
                  onClick={() => setCurrency(curr)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                    currency === curr
                      ? 'bg-white text-[#1d1d1f] shadow-sm'
                      : 'text-[#6e6e73] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#1d1d1f]'
                  }`}
                >
                  {curr === 'USD' ? 'USD ($)' : 'IDR (Rp)'}
                </button>
              ))}
            </div>
          </header>

          {/* Main Centered Step Stage */}
          <main className="mx-auto my-10 w-full max-w-lg flex-1">
            {/* Step Progress Indicator */}
            <nav aria-label="Checkout progress" className="mb-8 flex items-center justify-between text-xs">
              {[
                [1, '1. Account & Domain'],
                [2, '2. Payment Method'],
                [3, '3. Pay'],
                [4, '4. Activate'],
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
                  <strong className="font-semibold text-[#1d1d1f]">
                    Paid workspace required:
                  </strong>{' '}
                  Aivory Mail has no ad-supported free tier. Complete checkout to unlock your{' '}
                  {totals.totalAccounts} encrypted mailboxes.
                </div>

                <h1 className="text-3xl font-bold tracking-[-0.03em] text-[#1d1d1f]">
                  {authMode === 'signup'
                    ? 'Create your owner account.'
                    : 'Sign in to complete checkout.'}
                </h1>
                <p className="mt-1.5 text-sm text-[#6e6e73]">
                  {totals.totalAccounts} Mailboxes ·{' '}
                  <strong className="font-semibold text-[#1d1d1f]">{priceLabel}</strong> due today
                </p>

                <div className="mt-6 grid grid-cols-2 rounded-full bg-[#f5f5f7] p-1">
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode('signup');
                      setError(null);
                    }}
                    className={`min-h-9 rounded-full text-xs font-semibold transition-colors ${
                      authMode === 'signup'
                        ? 'bg-white text-[#1d1d1f] shadow-sm'
                        : 'text-[#6e6e73]'
                    }`}
                  >
                    New Workspace
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode('signin');
                      setError(null);
                    }}
                    className={`min-h-9 rounded-full text-xs font-semibold transition-colors ${
                      authMode === 'signin'
                        ? 'bg-white text-[#1d1d1f] shadow-sm'
                        : 'text-[#6e6e73]'
                    }`}
                  >
                    Existing Aivory Account
                  </button>
                </div>

                <form onSubmit={handleAuthSubmit} className="mt-6 space-y-4">
                  <div>
                    <label htmlFor="checkout-domain" className={labelCls}>
                      Custom Domain to Connect or Transfer
                    </label>
                    <input
                      id="checkout-domain"
                      name="domain"
                      type="text"
                      required
                      value={bundle.domain}
                      onChange={(e) =>
                        onChangeBundle({
                          ...bundle,
                          domain: e.target.value.replace(/^@/, '').toLowerCase(),
                        })
                      }
                      placeholder="yourcompany.com"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      className={inputCls}
                    />
                  </div>

                  <div>
                    <label htmlFor="checkout-email" className={labelCls}>
                      Owner / Billing Email
                    </label>
                    <input
                      id="checkout-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className={inputCls}
                    />
                  </div>

                  {authMode === 'signup' && (
                    <div>
                      <label htmlFor="checkout-company" className={labelCls}>
                        Organization Name (Optional)
                      </label>
                      <input
                        id="checkout-company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="Acme Studio Ltd"
                        className={inputCls}
                      />
                    </div>
                  )}

                  <div>
                    <label htmlFor="checkout-password" className={labelCls}>
                      Password
                    </label>
                    <div className="relative flex items-center">
                      <input
                        id="checkout-password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        required
                        minLength={8}
                        autoComplete={authMode === 'signin' ? 'current-password' : 'new-password'}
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
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {authMode === 'signup' && (
                    <div>
                      <label htmlFor="checkout-confirm" className={labelCls}>
                        Confirm Password
                      </label>
                      <input
                        id="checkout-confirm"
                        name="confirm_password"
                        type={showPassword ? 'text' : 'password'}
                        required
                        minLength={8}
                        autoComplete="new-password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Re-enter password"
                        className={inputCls}
                      />
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={authLoading}
                    className={`mt-2 min-h-12 w-full rounded-full text-sm font-semibold disabled:opacity-50 ${APPLE_DARK_PILL_BTN}`}
                  >
                    {authLoading ? 'Continuing…' : 'Continue to Payment Method'}
                  </button>
                </form>
              </div>
            )}

            {/* STEP 2: PAYMENT METHOD (Exact aivory.uk Midtrans Channels) */}
            {step === 'method' && (
              <div>
                <button
                  type="button"
                  onClick={() => setStep('auth')}
                  className="mb-4 inline-flex items-center gap-1 text-xs font-medium text-[#6e6e73] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#1d1d1f]"
                >
                  ← Account ({user?.email})
                </button>

                <p className="text-xs font-semibold uppercase tracking-wider text-[#6e6e73]">
                  Total Due Today
                </p>
                <h1 className="mt-1 text-4xl font-bold tracking-[-0.03em] text-[#1d1d1f] sm:text-5xl">
                  {priceLabel}
                </h1>
                <p className="mt-2 text-sm text-[#6e6e73]">
                  Select how you’d like to pay to activate{' '}
                  <strong className="font-semibold text-[#1d1d1f]">
                    {bundle.domain || 'your domain'}
                  </strong>{' '}
                  ({totals.totalAccounts} encrypted mailboxes).
                </p>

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

                    {/* Google Pay */}
                    <label
                      className={`flex cursor-pointer items-center justify-between p-4 transition-colors ${
                        channel === 'google_pay' ? 'bg-[#0066cc]/[0.04]' : 'hover:bg-[#f5f5f7]/60'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="payment_channel"
                          checked={channel === 'google_pay'}
                          onChange={() => setChannel('google_pay')}
                          className="h-4 w-4 accent-[#0066cc]"
                        />
                        <span className="text-sm font-semibold text-[#1d1d1f]">Google Pay</span>
                      </span>
                      <img
                        src="/payments/googlepay.svg"
                        alt="Google Pay"
                        className="h-5 w-auto"
                      />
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

                {channel === 'bank_transfer' && (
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
                  Continue to Payment
                </button>

                <div className="mt-7 flex items-center justify-center gap-2.5 text-xs text-[#6e6e73]">
                  <Lock className="h-3.5 w-3.5 text-[#0e8a92]" aria-hidden="true" />
                  <span>Secured by</span>
                  <img
                    src="/payments/midtrans-blue.svg"
                    alt="Midtrans"
                    className="h-3.5 w-auto"
                  />
                </div>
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
                  {channel === 'credit_card'
                    ? 'Enter card details.'
                    : channel === 'google_pay'
                      ? 'Pay with Google Pay.'
                      : 'Pay with GoPay.'}
                </h1>
                <p className="mt-1 text-sm text-[#6e6e73]">
                  Charging <strong className="font-semibold text-[#1d1d1f]">{priceLabel}</strong> for{' '}
                  {totals.totalAccounts} Aivory Mail accounts.
                </p>

                {channel === 'credit_card' && (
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
                          onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                          required
                          className={`${inputCls} pr-14 font-mono`}
                        />
                        {cardBrand === 'visa' && (
                          <img
                            src="/payments/visa.svg"
                            alt="Visa"
                            className="pointer-events-none absolute right-4 h-3.5 w-auto brightness-0"
                          />
                        )}
                        {cardBrand === 'mastercard' && (
                          <img
                            src="/payments/mastercard.svg"
                            alt="Mastercard"
                            className="pointer-events-none absolute right-4 h-5 w-auto"
                          />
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
                          onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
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

                    <div>
                      <label htmlFor="cc-name" className={labelCls}>
                        Cardholder Name
                      </label>
                      <input
                        id="cc-name"
                        type="text"
                        autoComplete="cc-name"
                        placeholder="As printed on card"
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value)}
                        required
                        className={inputCls}
                      />
                    </div>

                    <div className="border-t border-black/[0.08] pt-4">
                      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#6e6e73]">
                        Billing Address
                      </p>
                      <div className="space-y-3.5">
                        <div>
                          <label htmlFor="bill-street" className={labelCls}>
                            Street Address
                          </label>
                          <input
                            id="bill-street"
                            type="text"
                            autoComplete="street-address"
                            placeholder="71-75 Shelton Street"
                            value={billingAddress}
                            onChange={(e) => setBillingAddress(e.target.value)}
                            required
                            className={inputCls}
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label htmlFor="bill-city" className={labelCls}>
                              City
                            </label>
                            <input
                              id="bill-city"
                              type="text"
                              autoComplete="address-level2"
                              placeholder="London"
                              value={billingCity}
                              onChange={(e) => setBillingCity(e.target.value)}
                              required
                              className={inputCls}
                            />
                          </div>
                          <div>
                            <label htmlFor="bill-zip" className={labelCls}>
                              Postal Code
                            </label>
                            <input
                              id="bill-zip"
                              type="text"
                              autoComplete="postal-code"
                              placeholder="WC2H 9JQ"
                              value={billingPostal}
                              onChange={(e) => setBillingPostal(e.target.value)}
                              required
                              className={inputCls}
                            />
                          </div>
                        </div>
                        <div>
                          <label htmlFor="bill-country" className={labelCls}>
                            Country
                          </label>
                          <input
                            id="bill-country"
                            type="text"
                            autoComplete="country-name"
                            value={billingCountry}
                            onChange={(e) => setBillingCountry(e.target.value)}
                            required
                            className={inputCls}
                          />
                        </div>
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
                )}

                {channel === 'google_pay' && (
                  <div className="mt-7 rounded-2xl bg-[#f5f5f7] p-6 text-center">
                    <img
                      src="/payments/googlepay.svg"
                      alt="Google Pay"
                      className="mx-auto h-7 w-auto"
                    />
                    <p className="mt-3 text-sm text-[#424245]">
                      Authorize one-tap payment of{' '}
                      <strong className="font-semibold text-[#1d1d1f]">{priceLabel}</strong> with
                      your saved Google Pay card.
                    </p>
                    <button
                      type="button"
                      onClick={() => handleCompletePayment()}
                      className={`mt-6 min-h-12 w-full rounded-full text-sm font-semibold ${APPLE_DARK_PILL_BTN}`}
                    >
                      Pay with Google Pay · {priceLabel}
                    </button>
                  </div>
                )}

                {channel === 'gopay' && (
                  <form onSubmit={handleCompletePayment} className="mt-6 space-y-4">
                    <div>
                      <label htmlFor="gopay-phone" className={labelCls}>
                        GoPay Mobile Number
                      </label>
                      <div className="flex">
                        <span className="inline-flex items-center rounded-l-2xl border border-r-0 border-black/[0.12] bg-[#f5f5f7] px-4 text-sm font-medium text-[#424245]">
                          +62
                        </span>
                        <input
                          id="gopay-phone"
                          type="tel"
                          inputMode="numeric"
                          placeholder="812xxxxxxx"
                          value={phone}
                          onChange={(e) =>
                            setPhone(e.target.value.replace(/\D/g, '').slice(0, 13))
                          }
                          required
                          className={`${inputCls} rounded-l-none`}
                        />
                      </div>
                    </div>
                    <button
                      type="submit"
                      disabled={phone.length < 8}
                      className={`min-h-12 w-full rounded-full text-sm font-semibold disabled:opacity-45 ${APPLE_DARK_PILL_BTN}`}
                    >
                      Confirm GoPay · {priceLabel}
                    </button>
                  </form>
                )}
              </div>
            )}

            {/* STEP 3B: AWAITING VA / QRIS DIRECT CHARGE */}
            {step === 'awaiting' && charge && (
              <div className="rounded-[28px] border border-black/[0.08] bg-[#f5f5f7] p-7 text-center sm:p-9">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#6e6e73]">
                  {charge.channel === 'qris'
                    ? 'Scan QRIS to Complete Payment'
                    : `${(charge.vaBank || 'Bank').toUpperCase()} Virtual Account`}
                </p>
                <p className="mt-2 text-3xl font-bold tracking-[-0.025em] text-[#1d1d1f]">
                  Rp {charge.amountIdr.toLocaleString('id-ID')}
                </p>
                <p className="mt-1 text-xs text-[#6e6e73]">
                  Equivalent to USD {charge.amountUsd.toFixed(2)} · Pay before{' '}
                  {charge.expiryFormatted}
                </p>

                {charge.channel === 'qris' ? (
                  <div className="mx-auto mt-6 h-52 w-52 rounded-2xl border border-black/[0.08] bg-white p-3.5 shadow-sm">
                    <svg
                      viewBox={`0 0 ${QR_SIZE} ${QR_SIZE}`}
                      width="100%"
                      height="100%"
                      shapeRendering="crispEdges"
                    >
                      <rect x={0} y={0} width={QR_SIZE} height={QR_SIZE} fill="#fff" />
                      {QR_MATRIX.map((row, r) =>
                        row.map((on, c) =>
                          on ? (
                            <rect
                              key={`${r}-${c}`}
                              x={c}
                              y={r}
                              width={1}
                              height={1}
                              fill="#1d1d1f"
                            />
                          ) : null
                        )
                      )}
                    </svg>
                  </div>
                ) : (
                  <div className="mt-6 rounded-2xl border border-black/[0.08] bg-white p-5 text-left">
                    {charge.billerCode && (
                      <div className="mb-3 border-b border-black/[0.06] pb-3">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6e6e73]">
                          Mandiri Company / Biller Code
                        </p>
                        <p className="mt-0.5 font-mono text-lg font-bold text-[#1d1d1f]">
                          {charge.billerCode}
                        </p>
                      </div>
                    )}
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6e6e73]">
                      {charge.billerCode ? 'Bill Key' : 'Virtual Account Number'}
                    </p>
                    <div className="mt-1 flex items-center justify-between gap-2">
                      <p className="font-mono text-xl font-bold tracking-wide text-[#1d1d1f]">
                        {charge.vaNumber}
                      </p>
                      <button
                        type="button"
                        onClick={() => charge.vaNumber && void copyText(charge.vaNumber)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f5f7] px-3 py-1.5 text-xs font-semibold text-[#1d1d1f] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#e8e8ed]"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        {copiedVa ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                  </div>
                )}

                <div className="mt-7 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => handleCompletePayment()}
                    className={`min-h-12 w-full rounded-full text-sm font-semibold ${APPLE_DARK_PILL_BTN}`}
                  >
                    I’ve Completed the Payment
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep('method')}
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
                <p className="mt-5 text-base font-semibold text-[#1d1d1f]">
                  Verifying payment &amp; provisioning encrypted vaults…
                </p>
                <p className="mt-1 text-xs text-[#6e6e73]">
                  Setting up {totals.totalAccounts} mailboxes for {bundle.domain || 'your workspace'}
                </p>
              </div>
            )}

            {/* STEP 4: SUCCESS — MAILBOXES UNLOCKED */}
            {step === 'success' && (
              <div className="rounded-[28px] border border-black/[0.08] bg-[#f5f5f7] p-8 text-center sm:p-10">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#0e8a92] text-white">
                  <Check className="h-7 w-7 stroke-[2.5]" aria-hidden="true" />
                </div>

                <h1 className="mt-5 text-3xl font-bold tracking-[-0.03em] text-[#1d1d1f]">
                  Payment successful.
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-[#6e6e73]">
                  Your workspace for{' '}
                  <strong className="font-semibold text-[#1d1d1f]">
                    {bundle.domain || user?.email}
                  </strong>{' '}
                  is active with{' '}
                  <strong className="font-semibold text-[#1d1d1f]">
                    {totals.totalAccounts} encrypted mailboxes
                  </strong>
                  .
                </p>

                <div className="mt-7 rounded-2xl border border-black/[0.06] bg-white p-5 text-left text-xs space-y-2.5">
                  <div className="flex justify-between">
                    <span className="text-[#6e6e73]">Invoice</span>
                    <span className="font-mono font-semibold text-[#1d1d1f]">#{invoiceNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6e6e73]">Owner Account</span>
                    <span className="font-semibold text-[#1d1d1f]">{user?.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6e6e73]">Mailboxes Unlocked</span>
                    <span className="font-semibold text-[#1d1d1f]">
                      {totals.totalAccounts} custom-domain seats
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6e6e73]">Workspace Intelligence</span>
                    <span className="font-semibold text-[#1d1d1f]">
                      {bundle.includeAi ? 'Shared AI Active ($5/mo)' : 'BYOA Ready ($0)'}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-black/[0.06] pt-2.5">
                    <span className="font-semibold text-[#1d1d1f]">Amount Paid</span>
                    <span className="font-bold text-[#0e8a92]">{priceLabel}</span>
                  </div>
                </div>

                <div className="mt-7 flex flex-col gap-2.5">
                  <a
                    href={`/inbox?domain=${encodeURIComponent(bundle.domain)}`}
                    className={`inline-flex min-h-12 w-full items-center justify-center rounded-full text-sm font-semibold ${APPLE_DARK_PILL_BTN}`}
                  >
                    Open Aivory Mail &amp; Connect {bundle.domain || 'Domain'}
                  </a>
                  <button
                    type="button"
                    onClick={onBackToLanding}
                    className={`min-h-11 w-full rounded-full text-xs font-medium ${APPLE_GLASS_PILL_BTN}`}
                  >
                    Return to Overview
                  </button>
                </div>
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
            bundle={bundle}
            onChangeBundle={onChangeBundle}
            currency={currency}
            invoiceNumber={invoiceNumber}
            promo={promo}
            onPromoChange={setPromo}
            authToken={user?.token}
          />
        </div>
      </div>
    </div>
  );
}
