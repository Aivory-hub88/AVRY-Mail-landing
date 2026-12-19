import { Check } from 'lucide-react';
import { useState } from 'react';
import * as api from '../../checkout/api';
import { formatPrice, isBaseProduct, PRODUCTS, type ProductId, type PromoQuote } from '../../checkout/rules';
import { LIQUID_GLASS_WINDOW } from '../../lib/liquidGlass';
import { GlitchFloraScene } from '../GlitchFloraScene';

interface OrderSummarySidebarProps {
  product: ProductId;
  name: string;
  orderId?: string;
  session: api.Session | null;
  showTotal: boolean;
  promo: PromoQuote | null;
  onPromoChange: (promo: PromoQuote | null) => void;
}

export function OrderSummarySidebar({
  product,
  name,
  orderId,
  session,
  showTotal,
  promo,
  onPromoChange,
}: OrderSummarySidebarProps) {
  const [codeDraft, setCodeDraft] = useState('');
  const [promoError, setPromoError] = useState<string | null>(null);
  const [checkingPromo, setCheckingPromo] = useState(false);

  const item = PRODUCTS[product];
  const finalDueUsd = promo ? promo.finalUsd : item.usd;

  const handleApplyPromo = async () => {
    if (!codeDraft.trim() || !session) return;
    setCheckingPromo(true);
    setPromoError(null);
    try {
      const out = await api.checkPromo(session, codeDraft.trim(), product);
      if (out.valid && out.final_usd !== undefined) {
        onPromoChange({ code: out.code ?? codeDraft.trim(), finalUsd: out.final_usd });
        setCodeDraft('');
      } else setPromoError(out.error ?? 'That code is not valid');
    } catch (e) {
      setPromoError((e as Error).message);
    } finally {
      setCheckingPromo(false);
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
          {orderId && <span className="break-all font-mono text-xs font-medium text-[#6e6e73]">#{orderId}</span>}
        </div>

        {/* Account / Chosen Address Pill */}
        <div className="mt-5 rounded-2xl bg-white/75 px-4 py-3 border border-black/[0.06]">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6e6e73]">
              {isBaseProduct(product) ? 'Onboarding Address' : 'Plan Add-on'}
            </p>
            <span className="shrink-0 rounded-full bg-[#1d1d1f] px-2.5 py-0.5 text-[11px] font-medium text-white">
              {item.seats > 0
                ? `${isBaseProduct(product) ? '' : '+'}${item.seats} ${item.seats === 1 ? 'Seat' : 'Seats'}`
                : product === 'mail_storage_50'
                  ? '+50 GB'
                  : 'Team Add-on'}
            </span>
          </div>
          <p className="mt-1 break-all text-sm font-bold text-[#1d1d1f]">
            {isBaseProduct(product)
              ? name || 'yourname@aivorymail.com'
              : session?.email || 'Existing Aivory Mail account'}
          </p>
          {isBaseProduct(product) && (
            <p className="mt-1 text-[11.5px] leading-snug text-[#6e6e73]">
              Onboard with @aivorymail.com first, then bring your own domain in Settings.
            </p>
          )}
        </div>

        {/* Line Items */}
        <div className="mt-5 flex items-start justify-between gap-3 text-sm">
          <div>
            <p className="font-semibold text-[#1d1d1f]">{item.name}</p>
            <p className="text-xs text-[#6e6e73]">{item.note}</p>
          </div>
          <span className="font-semibold whitespace-nowrap text-[#1d1d1f]">{formatPrice(item.usd)}</span>
        </div>
        {isBaseProduct(product) && (
          <p className="mt-3 rounded-2xl bg-white/70 p-3.5 text-xs leading-relaxed text-[#424245] border border-black/[0.06]">
            Extra mailboxes (from {formatPrice(1)} a year) and the Mail Assistant ({formatPrice(5)} a month · {formatPrice(8)} from Feb 2027) can be added any
            time after this.
          </p>
        )}

        {/* Included Entitlements */}
        <ul className="mt-5 space-y-1.5 border-t border-black/[0.07] pt-4 text-xs text-[#424245]">
          {(isBaseProduct(product)
            ? [
                'Mailbox created as soon as payment arrives',
                'Hardware passkey sign-in',
                'Bring your own agent at no extra cost',
              ]
            : product === 'mail_storage_50'
              ? [
                  'Storage added as soon as payment arrives',
                  'Shared across all mailboxes on your plan',
                  'Manage usage in Team settings',
                ]
              : [
                  item.seats > 0
                    ? 'Seats added as soon as payment arrives'
                    : 'Activated as soon as payment arrives',
                  'Added directly to your existing plan',
                  'Manage addresses in Team settings',
                ]
          ).map((text) => (
            <li key={text} className="flex items-center gap-2">
              <Check className="h-3.5 w-3.5 shrink-0 text-[#0e8a92]" aria-hidden="true" />
              <span>{text}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom Frosted Promo & Total Amount Due Card */}
      {showTotal && (
      <div className={`relative z-10 mt-6 rounded-[24px] p-5 sm:p-6 ${LIQUID_GLASS_WINDOW}`}>
        {promo ? (
          <div className="mb-4 flex items-center justify-between rounded-xl border border-black/[0.08] bg-white/80 px-3.5 py-2.5 text-xs">
            <span className="font-medium text-[#1d1d1f]">
              Promo <strong className="font-mono">{promo.code}</strong> applied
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
                placeholder={session ? 'Promo code' : 'Promo code (after step 1)'}
                disabled={!session}
                aria-label="Promo code"
                maxLength={32}
                autoCorrect="off"
                autoCapitalize="characters"
                spellCheck={false}
                className="min-h-10 min-w-0 flex-1 rounded-xl border border-black/[0.12] bg-white/85 px-3.5 font-mono text-xs text-[#1d1d1f] placeholder:font-sans placeholder:text-[#86868b] focus:border-[#0066cc] focus:outline-none"
              />
              <button
                type="button"
                disabled={checkingPromo || !codeDraft.trim() || !session}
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
            <span className="font-semibold">−{formatPrice(item.usd - promo.finalUsd)}</span>
          </div>
        )}

        <div className="flex items-baseline justify-between">
          <span className="text-sm font-bold text-[#1d1d1f]">Total Due Today</span>
          <span className="text-2xl font-bold tracking-[-0.025em] text-[#1d1d1f]">
            {formatPrice(finalDueUsd)}
          </span>
        </div>
        <p className="mt-2 text-[11px] leading-relaxed text-[#6e6e73]">
          {finalDueUsd <= 0 ? 'Nothing to pay today.' : 'Charged in rupiah by Midtrans.'} Nothing renews by itself.
        </p>
      </div>
      )}
    </aside>
  );
}
