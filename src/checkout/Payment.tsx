import { Copy, Lock } from 'lucide-react';
import { type FormEvent, useEffect, useState } from 'react';
import { APPLE_DARK_PILL_BTN, APPLE_GLASS_PILL_BTN } from '../lib/liquidGlass';
import * as api from './api';
import { authenticate3ds, cardToken, loadMidtrans } from './midtrans';
import { PRODUCTS, type ProductId, usd } from './rules';
import { Field, inputCls, Notice } from './ui';

type Channel = 'credit_card' | 'gopay' | 'qris' | 'bank_transfer';

const CHANNELS: { id: Channel; label: string; logos: string[] }[] = [
  { id: 'credit_card', label: 'Credit or debit card', logos: ['/payments/visa.svg', '/payments/mastercard.svg'] },
  { id: 'gopay', label: 'GoPay', logos: ['/payments/gopay.svg'] },
  { id: 'qris', label: 'QRIS', logos: ['/payments/qris.svg'] },
  { id: 'bank_transfer', label: 'Bank transfer (virtual account)', logos: [] },
];

const BANKS = ['bni', 'bri', 'mandiri', 'bsi', 'cimb', 'permata'];
const DEAD = ['deny', 'cancel', 'expire', 'expired', 'failure', 'failed'];
const POLL_MS = 5000;

/** Pays for one product and calls `onPaid` once the payment service has granted it. */
export function Payment({
  session,
  product,
  onPaid,
}: {
  session: api.Session;
  product: ProductId;
  onPaid: () => void;
}) {
  const item = PRODUCTS[product];
  const [channel, setChannel] = useState<Channel>('credit_card');
  const [bank, setBank] = useState('bni');
  const [card, setCard] = useState({ number: '', expiry: '', cvv: '' });
  const [promoDraft, setPromoDraft] = useState('');
  const [promo, setPromo] = useState<{ code: string; finalUsd: number } | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [order, setOrder] = useState<api.Charge | null>(null);
  const [frame, setFrame] = useState<string | null>(null);
  const total = promo ? promo.finalUsd : item.usd;

  // Only the payment service decides that money arrived.
  useEffect(() => {
    const orderId = order?.order_id;
    if (!orderId) return;
    let stopped = false;
    let timer: number;
    const check = async () => {
      try {
        const out = await api.confirmOrder(session, orderId);
        if (stopped) return;
        if (out.granted) return onPaid();
        if (out.status && DEAD.includes(out.status)) {
          setOrder(null);
          setError('That payment did not go through. Choose a method and try again');
          return;
        }
      } catch {
        // A missed check is retried on the next tick.
      }
      if (!stopped) timer = window.setTimeout(check, POLL_MS);
    };
    timer = window.setTimeout(check, 1500);
    return () => {
      stopped = true;
      window.clearTimeout(timer);
    };
  }, [order, session, onPaid]);

  const applyPromo = async () => {
    if (!promoDraft.trim()) return;
    setError(null);
    try {
      const out = await api.checkPromo(session, promoDraft.trim(), product);
      if (!out.valid || out.final_usd === undefined) return setError(out.error ?? 'That code is not valid');
      setPromo({ code: out.code ?? promoDraft.trim(), finalUsd: out.final_usd });
    } catch (e) {
      setError((e as Error).message);
    }
  };

  const pay = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      let cardTokenId: string | undefined;
      if (channel === 'credit_card' && total > 0) {
        const key = await api.clientKey();
        await loadMidtrans(key.client_key, key.is_production);
        cardTokenId = await cardToken(card.number, card.expiry, card.cvv);
      }
      const out = await api.charge(session, {
        product,
        channel,
        cardTokenId,
        bank: channel === 'bank_transfer' ? bank : undefined,
        promoCode: promo?.code,
      });
      if (out.free) return onPaid();
      if (!out.success || !out.order_id) throw new Error(out.error || 'The payment could not be started');
      if (channel === 'credit_card' && out.redirect_url) await authenticate3ds(out.redirect_url, setFrame);
      setOrder(out);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  if (order) {
    return (
      <div className="rounded-[28px] border border-black/[0.08] bg-[#f5f5f7] p-7 text-center">
        {order.amount_idr !== undefined && (
          <p className="text-3xl font-bold tracking-[-0.025em]">Rp {order.amount_idr.toLocaleString('id-ID')}</p>
        )}
        {order.va_number ? (
          <div className="mt-5 rounded-2xl bg-white p-5 text-left">
            {order.biller_code && (
              <p className="mb-3 text-sm">
                Biller code <strong className="font-mono">{order.biller_code}</strong>
              </p>
            )}
            <p className="text-xs text-[#6e6e73]">
              {(order.va_bank ?? bank).toUpperCase()} {order.biller_code ? 'bill key' : 'virtual account number'}
            </p>
            <div className="mt-1 flex items-center justify-between gap-2">
              <p className="break-all font-mono text-xl font-bold">{order.va_number}</p>
              <button
                type="button"
                onClick={() => void navigator.clipboard?.writeText(order.va_number ?? '')}
                aria-label="Copy number"
                className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${APPLE_GLASS_PILL_BTN}`}
              >
                <Copy className="h-4 w-4" />
              </button>
            </div>
          </div>
        ) : order.qr_url ? (
          <img src={order.qr_url} alt="Payment QR code" className="mx-auto mt-5 h-56 w-56 rounded-2xl bg-white p-2" />
        ) : null}
        {order.deeplink_url && (
          <a
            href={order.deeplink_url}
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-4 inline-flex min-h-11 items-center rounded-full px-6 text-sm font-semibold ${APPLE_GLASS_PILL_BTN}`}
          >
            Open the GoPay app
          </a>
        )}
        <p role="status" className="mt-5 text-sm text-[#424245]">
          Waiting for your payment{order.expiry_time ? ` (pay before ${order.expiry_time} WIB)` : ''}. This page
          continues by itself
        </p>
        <button
          type="button"
          onClick={() => setOrder(null)}
          className="mt-4 text-xs font-medium text-[#6e6e73] underline"
        >
          Choose another payment method
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={pay} className="space-y-5">
      <div className="flex items-baseline justify-between gap-3 border-b border-black/[0.08] pb-4">
        <div>
          <p className="font-semibold">{item.name}</p>
          <p className="text-xs text-[#6e6e73]">{item.note}</p>
        </div>
        <p className="text-2xl font-bold">
          {promo && <span className="mr-2 text-sm font-normal text-[#86868b] line-through">{usd(item.usd)}</span>}
          {usd(total)}
        </p>
      </div>

      <div className="flex gap-2">
        <input
          value={promoDraft}
          onChange={(e) => setPromoDraft(e.target.value)}
          placeholder="Promo code"
          aria-label="Promo code"
          className={inputCls}
        />
        <button
          type="button"
          onClick={() => void applyPromo()}
          className={`rounded-full px-5 text-sm font-semibold ${APPLE_GLASS_PILL_BTN}`}
        >
          Apply
        </button>
      </div>

      {total > 0 && (
        <fieldset>
          <legend className="mb-2 text-xs font-semibold text-[#424245]">Payment method</legend>
          <div className="divide-y divide-black/[0.08] overflow-hidden rounded-2xl border border-black/[0.12]">
            {CHANNELS.map((c) => (
              <label key={c.id} className="flex cursor-pointer items-center justify-between gap-3 p-4">
                <span className="flex items-center gap-3 text-sm font-semibold">
                  <input
                    type="radio"
                    name="channel"
                    checked={channel === c.id}
                    onChange={() => setChannel(c.id)}
                    className="h-4 w-4 accent-[#0066cc]"
                  />
                  {c.label}
                </span>
                <span className="flex items-center gap-2">
                  {c.logos.map((src) => (
                    <img key={src} src={src} alt="" className="h-3.5 w-auto" />
                  ))}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {total > 0 && channel === 'bank_transfer' && (
        <div className="grid grid-cols-3 gap-2">
          {BANKS.map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => setBank(b)}
              aria-pressed={bank === b}
              className={`flex h-14 items-center justify-center rounded-2xl border ${
                bank === b ? 'border-[#0066cc] ring-1 ring-[#0066cc]' : 'border-black/[0.1]'
              }`}
            >
              <img src={`/payments/banks/${b}.svg`} alt={b.toUpperCase()} className="h-4 w-auto" />
            </button>
          ))}
        </div>
      )}

      {total > 0 && channel === 'credit_card' && (
        <div className="space-y-3">
          <Field label="Card number">
            <input
              required
              inputMode="numeric"
              autoComplete="cc-number"
              value={card.number}
              onChange={(e) =>
                setCard({
                  ...card,
                  number: e.target.value.replace(/\D/g, '').slice(0, 19).replace(/(.{4})/g, '$1 ').trim(),
                })
              }
              className={`${inputCls} font-mono`}
            />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Expiry (MM/YY)">
              <input
                required
                inputMode="numeric"
                autoComplete="cc-exp"
                value={card.expiry}
                onChange={(e) => {
                  const d = e.target.value.replace(/\D/g, '').slice(0, 4);
                  setCard({ ...card, expiry: d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d });
                }}
                className={`${inputCls} font-mono`}
              />
            </Field>
            <Field label="CVV">
              <input
                required
                type="password"
                inputMode="numeric"
                autoComplete="cc-csc"
                value={card.cvv}
                onChange={(e) => setCard({ ...card, cvv: e.target.value.replace(/\D/g, '').slice(0, 4) })}
                className={`${inputCls} font-mono`}
              />
            </Field>
          </div>
        </div>
      )}

      {error && <Notice>{error}</Notice>}

      <button
        type="submit"
        disabled={busy}
        className={`min-h-12 w-full rounded-full text-sm font-semibold disabled:opacity-50 ${APPLE_DARK_PILL_BTN}`}
      >
        {busy ? 'Please wait…' : total > 0 ? `Pay ${usd(total)}` : 'Activate'}
      </button>

      <p className="flex items-center justify-center gap-2 text-xs text-[#6e6e73]">
        <Lock className="h-3.5 w-3.5" aria-hidden="true" />
        Charged in rupiah by
        <img src="/payments/midtrans-blue.svg" alt="Midtrans" className="h-3.5 w-auto" />
      </p>

      {frame && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <iframe title="Bank verification" src={frame} className="h-[600px] w-full max-w-md rounded-3xl bg-white" />
        </div>
      )}
    </form>
  );
}
