import { Check, Clock, Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import {
  checkPromoCode,
  type CheckoutCurrency,
  computeBundleTotals,
  formatCheckoutPrice,
  type MailBundleConfig,
  type PromoQuote,
} from '../../lib/checkout';
import { LIQUID_GLASS_WINDOW } from '../../lib/liquidGlass';
import { GlitchFloraScene } from '../GlitchFloraScene';

interface OrderSummarySidebarProps {
  bundle: MailBundleConfig;
  onChangeBundle: (next: MailBundleConfig) => void;
  currency: CheckoutCurrency;
  invoiceNumber: string;
  promo: PromoQuote | null;
  onPromoChange: (promo: PromoQuote | null) => void;
  authToken?: string;
}

export function OrderSummarySidebar({
  bundle,
  onChangeBundle,
  currency,
  invoiceNumber,
  promo,
  onPromoChange,
  authToken,
}: OrderSummarySidebarProps) {
  const [codeDraft, setCodeDraft] = useState('');
  const [promoError, setPromoError] = useState<string | null>(null);
  const [checkingPromo, setCheckingPromo] = useState(false);

  const totals = computeBundleTotals(bundle);
  const discountUsd = promo
    ? Number(((totals.dueTodayUsd * promo.discountPercent) / 100).toFixed(2))
    : 0;
  const finalDueUsd = Math.max(0, Number((totals.dueTodayUsd - discountUsd).toFixed(2)));

  const payBefore = new Date();
  payBefore.setHours(payBefore.getHours() + 24);
  const formattedDeadline = payBefore.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const handleApplyPromo = async () => {
    if (!codeDraft.trim()) return;
    setCheckingPromo(true);
    setPromoError(null);
    const res = await checkPromoCode(codeDraft, totals.dueTodayUsd, authToken);
    setCheckingPromo(false);
    if (res.valid) {
      onPromoChange(res.quote);
      setCodeDraft('');
    } else {
      setPromoError(res.error);
    }
  };

  return (
    <aside
      aria-label="Order summary"
      className="relative flex w-full flex-1 flex-col justify-start gap-6 overflow-hidden border-t border-black/[0.08] bg-[#f5f5f7] p-6 sm:p-10 lg:min-h-screen lg:border-l lg:border-t-0"
    >
      {/* Subtle Unstretched Porcelain Glitch Flora Ambient Backdrop */}
      <GlitchFloraScene
        paletteKey="porcelain"
        seedOffset={4}
        interactive={false}
        className="absolute inset-0 h-full w-full opacity-55"
      />

      {/* Top Frosted Liquid Glass Order Details Sheet */}
      <div className={`relative z-10 rounded-[28px] p-6 sm:p-7 ${LIQUID_GLASS_WINDOW}`}>
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="text-xl font-bold tracking-[-0.02em] text-[#1d1d1f]">Order Summary</h2>
          <span className="font-mono text-xs font-medium text-[#6e6e73]">#{invoiceNumber}</span>
        </div>

        <div className="mt-3 flex items-center gap-2 border-b border-black/[0.08] pb-5 text-xs font-medium text-[#424245]">
          <Clock className="h-3.5 w-3.5 shrink-0 text-[#6e6e73]" aria-hidden="true" />
          <span>Pay before {formattedDeadline}</span>
        </div>

        {/* Selected Domain Pill */}
        <div className="mt-5 flex items-center justify-between rounded-2xl bg-white/75 px-4 py-3 border border-black/[0.06]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6e6e73]">
              Workspace Domain
            </p>
            <p className="mt-0.5 text-sm font-bold text-[#1d1d1f]">
              {bundle.domain ? bundle.domain : 'Configure after payment'}
            </p>
          </div>
          <span className="rounded-full bg-[#1d1d1f] px-2.5 py-0.5 text-[11px] font-medium text-white">
            {totals.totalAccounts} Seats
          </span>
        </div>

        {/* Line Items */}
        <div className="mt-5 space-y-3.5 text-sm">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-semibold text-[#1d1d1f]">Aivory Mail Base Bundle</p>
              <p className="text-xs text-[#6e6e73]">15 encrypted mailboxes · Billed annually</p>
            </div>
            <span className="font-semibold whitespace-nowrap text-[#1d1d1f]">
              {formatCheckoutPrice(totals.baseYearlyUsd, currency)}
              <span className="text-xs font-normal text-[#6e6e73]">/yr</span>
            </span>
          </div>

          {/* Quick Seat Adjusters right inside Checkout */}
          <div className="rounded-2xl bg-white/70 p-3.5 border border-black/[0.06] space-y-2.5">
            <p className="text-[11px] font-semibold text-[#6e6e73]">
              Extra Annual Mailboxes (Optional)
            </p>
            {(
              [
                ['+1 Seat ($0.50/yr)', bundle.pack1, 'pack1'],
                ['+5 Seats ($2.00/yr)', bundle.pack5, 'pack5'],
                ['+10 Seats ($5.00/yr)', bundle.pack10, 'pack10'],
              ] as const
            ).map(([label, count, key]) => (
              <div key={key} className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#1d1d1f]">{label}</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={count === 0}
                    onClick={() =>
                      onChangeBundle({ ...bundle, [key]: Math.max(0, count - 1) })
                    }
                    aria-label={`Decrease ${label}`}
                    className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#e8e8ed] text-[#1d1d1f] disabled:opacity-35 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#d2d2d7]"
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="w-4 text-center font-mono font-semibold text-[#1d1d1f]">
                    {count}
                  </span>
                  <button
                    type="button"
                    onClick={() => onChangeBundle({ ...bundle, [key]: count + 1 })}
                    aria-label={`Increase ${label}`}
                    className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#e8e8ed] text-[#1d1d1f] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#d2d2d7]"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {totals.extraAccounts > 0 && (
            <div className="flex items-center justify-between text-xs text-[#424245]">
              <span>+{totals.extraAccounts} extra mailboxes (annual)</span>
              <span className="font-semibold text-[#1d1d1f]">
                +{formatCheckoutPrice(totals.extraYearlyUsd, currency)}/yr
              </span>
            </div>
          )}

          {/* Optional Shared AI Toggle */}
          <div className="flex items-start justify-between gap-3 border-t border-black/[0.07] pt-3.5">
            <label htmlFor="checkout-ai-addon" className="flex cursor-pointer items-start gap-2.5">
              <input
                id="checkout-ai-addon"
                name="checkout_ai_addon"
                type="checkbox"
                checked={bundle.includeAi}
                onChange={(e) =>
                  onChangeBundle({ ...bundle, includeAi: e.target.checked })
                }
                className="mt-0.5 h-4 w-4 rounded accent-[#0066cc]"
              />
              <span>
                <span className="block text-xs font-semibold text-[#1d1d1f]">
                  Aivory Mail Assistant (All {totals.totalAccounts} seats)
                </span>
                <span className="block text-[11px] text-[#6e6e73]">
                  Shared monthly add-on · BYOA is always $0
                </span>
              </span>
            </label>
            <span className="text-xs font-semibold whitespace-nowrap text-[#1d1d1f]">
              {bundle.includeAi ? `${formatCheckoutPrice(5, currency)}/mo` : '$0.00'}
            </span>
          </div>
        </div>

        {/* Included Entitlements */}
        <ul className="mt-5 space-y-1.5 border-t border-black/[0.07] pt-4 text-xs text-[#424245]">
          {[
            'Instant mailbox provisioning upon settlement',
            'Guided zero-DNS domain connection & transfer',
            'End-to-end encryption & hardware passkey sign-in',
          ].map((item) => (
            <li key={item} className="flex items-center gap-2">
              <Check className="h-3.5 w-3.5 shrink-0 text-[#0e8a92]" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom Frosted Promo & Total Amount Due Card */}
      <div className={`relative z-10 mt-6 rounded-[24px] p-5 sm:p-6 ${LIQUID_GLASS_WINDOW}`}>
        {promo ? (
          <div className="mb-4 flex items-center justify-between rounded-xl border border-black/[0.08] bg-white/80 px-3.5 py-2.5 text-xs">
            <span className="font-medium text-[#1d1d1f]">
              Promo <strong className="font-mono">{promo.code}</strong> ({promo.discountPercent}%
              off)
            </span>
            <button
              type="button"
              onClick={() => onPromoChange(null)}
              className="font-medium text-[#0066cc] [@media(hover:hover)_and_(pointer:fine)]:hover:underline"
            >
              Remove
            </button>
          </div>
        ) : (
          <div className="mb-4">
            <div className="flex gap-2">
              <input
                id="promo-code-input"
                name="promo_code"
                type="text"
                value={codeDraft}
                onChange={(e) => {
                  setCodeDraft(e.target.value.toUpperCase());
                  if (promoError) setPromoError(null);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    void handleApplyPromo();
                  }
                }}
                placeholder="Promo code"
                aria-label="Promo code"
                maxLength={32}
                autoCorrect="off"
                autoCapitalize="characters"
                spellCheck={false}
                className="min-h-10 min-w-0 flex-1 rounded-xl border border-black/[0.12] bg-white/85 px-3.5 font-mono text-xs text-[#1d1d1f] placeholder:font-sans placeholder:text-[#86868b] focus:border-[#0066cc] focus:outline-none"
              />
              <button
                type="button"
                disabled={checkingPromo || !codeDraft.trim()}
                onClick={() => void handleApplyPromo()}
                className="min-h-10 rounded-xl bg-[#1d1d1f] px-4 text-xs font-semibold text-white transition-opacity disabled:opacity-40 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-black"
              >
                {checkingPromo ? '…' : 'Apply'}
              </button>
            </div>
            {promoError && (
              <p className="mt-1.5 text-xs font-medium text-[#d96518]">{promoError}</p>
            )}
          </div>
        )}

        {promo && (
          <div className="mb-2 flex items-center justify-between text-xs text-[#0e8a92]">
            <span>Discount ({promo.code})</span>
            <span className="font-semibold">−{formatCheckoutPrice(discountUsd, currency)}</span>
          </div>
        )}

        <div className="flex items-baseline justify-between">
          <span className="text-sm font-bold text-[#1d1d1f]">Total Due Today</span>
          <span className="text-2xl font-bold tracking-[-0.025em] text-[#1d1d1f]">
            {formatCheckoutPrice(finalDueUsd, currency)}
          </span>
        </div>
        <p className="mt-2 text-[11px] leading-relaxed text-[#6e6e73]">
          Mailboxes renew annually ({formatCheckoutPrice(totals.yearlyMailUsd, currency)}/yr).
          {bundle.includeAi
            ? ` Shared AI renews at ${formatCheckoutPrice(5, currency)}/month and can be cancelled anytime.`
            : ' Bring Your Own Agent (BYOA) is included free.'}
        </p>
      </div>
    </aside>
  );
}
