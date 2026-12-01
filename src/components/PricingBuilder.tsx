import { Check, Minus, Plus, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import {
  APPLE_DARK_PILL_BTN,
  MIST_CARD,
  MIST_SHEET,
  MIST_TONE,
} from '../lib/liquidGlass';

interface PricingBuilderProps {
  onSelectBundle: (summary: {
    totalAccounts: number;
    yearlyMailCost: number;
    includeAi: boolean;
    pack1: number;
    pack5: number;
    pack10: number;
  }) => void;
}

export function PricingBuilder({ onSelectBundle }: PricingBuilderProps) {
  const [pack1, setPack1] = useState(0);
  const [pack5, setPack5] = useState(0);
  const [pack10, setPack10] = useState(0);
  const [includeAi, setIncludeAi] = useState(true);

  const baseAccounts = 15;
  const baseYearlyPrice = 15;

  const extraAccounts = pack1 * 1 + pack5 * 5 + pack10 * 10;
  const totalAccounts = baseAccounts + extraAccounts;

  const extraYearlyCost = pack1 * 0.5 + pack5 * 2 + pack10 * 5;
  const yearlyMailCost = baseYearlyPrice + extraYearlyCost;
  const monthlyAiCost = includeAi ? 5 : 0;
  const totalFirstYearCombined = yearlyMailCost + monthlyAiCost * 12;

  const bigTechMailYearly = Math.round(totalAccounts * 7.2 * 12);
  const bigTechAiYearly = includeAi ? totalAccounts * 20 * 12 : 0;
  const bigTechTotalYearly = bigTechMailYearly + bigTechAiYearly;
  const savingsAmount = Math.max(0, bigTechTotalYearly - totalFirstYearCombined);
  const savingsPercent = Math.min(
    99,
    Math.round((savingsAmount / Math.max(1, bigTechTotalYearly)) * 100)
  );

  const perAccountPerYear = (yearlyMailCost / totalAccounts).toFixed(2);

  const resetPacks = () => {
    setPack1(0);
    setPack5(0);
    setPack10(0);
  };

  return (
    <section id="pricing" className="bg-white pb-24 pt-16 sm:pb-32 sm:pt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[19px] font-semibold tracking-[-0.012em] text-[#1d1d1f] sm:text-[21px]">
            Simple Business Pricing
          </p>
          <h2 className="mt-2 text-[36px] font-normal tracking-[-0.028em] leading-[1.08] text-[#1d1d1f] sm:text-[52px]">
            15 business mailboxes, $15 a year
          </h2>
          <p className="mt-4 text-[17px] font-normal leading-[1.4] tracking-[-0.012em] text-[#6e6e73] sm:text-[21px]">
            <span className="font-medium text-[#1d1d1f]">Every business starts with 15 private mailboxes</span>{' '}
            on your own domain, billed once a year, with simple annual seat blocks and optional{' '}
            <span className="font-medium text-[#1d1d1f]">$5/month shared AI</span>
          </p>
        </div>

        <div className="mt-14 grid items-stretch gap-7 lg:grid-cols-12">
          {/* Left Apple Configurator Card */}
          <div className={`flex h-full flex-col justify-between gap-7 p-7 sm:p-10 lg:col-span-7 ${MIST_CARD} ${MIST_TONE.sky}`}>
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/[0.07] pb-6">
              <div>
                <p className="text-xs font-semibold text-[#0066cc]">Included Base Bundle</p>
                <h3 className="mt-1 text-[22px] font-normal tracking-[-0.02em] text-[#1d1d1f]">
                  15 Business Domain Mailboxes
                </h3>
                <p className="mt-1 text-sm text-[#515154]">
                  Smart inbox, effortless domain setup, and instant passkey sign-in.
                </p>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold tracking-[-0.025em] text-[#1d1d1f]">$15</p>
                <p className="text-xs font-medium text-[#515154]">per year</p>
              </div>
            </div>

            {/* Add-on Account Blocks */}
            <div>
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm font-semibold text-[#1d1d1f]">
                  Add extra annual accounts
                </span>
                {extraAccounts > 0 && (
                  <button
                    type="button"
                    onClick={resetPacks}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0066cc] [@media(hover:hover)_and_(pointer:fine)]:hover:underline"
                  >
                    <RotateCcw className="h-3 w-3" /> Reset (+{extraAccounts})
                  </button>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  {
                    title: '+1 Account',
                    priceLabel: '+$0.50 / year',
                    sub: '$0.50 per seat',
                    count: pack1,
                    setCount: setPack1,
                  },
                  {
                    title: '+5 Accounts',
                    priceLabel: '+$2.00 / year',
                    sub: '$0.40 per seat · Best value',
                    count: pack5,
                    setCount: setPack5,
                  },
                  {
                    title: '+10 Accounts',
                    priceLabel: '+$5.00 / year',
                    sub: '10-seat block',
                    count: pack10,
                    setCount: setPack10,
                  },
                ].map((pack) => (
                  <div
                    key={pack.title}
                    className={`flex flex-col justify-between rounded-2xl p-5 transition-shadow duration-150 ${MIST_SHEET} ${
                      pack.count > 0
                        ? '!bg-white !bg-none !shadow-[0_8px_20px_-16px_rgba(45,60,90,0.22)]'
                        : ''
                    }`}
                  >
                    <div>
                      <p className="text-base font-bold tracking-[-0.015em] text-[#1d1d1f]">
                        {pack.title}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-[#0066cc]">
                        {pack.priceLabel}
                      </p>
                      <p className="mt-1 text-xs text-[#515154]">{pack.sub}</p>
                    </div>

                    <div className="mt-5 flex items-center justify-between rounded-full bg-white/60 p-1">
                      <button
                        type="button"
                        onClick={() => pack.setCount((c) => Math.max(0, c - 1))}
                        disabled={pack.count === 0}
                        aria-label={`Remove ${pack.title} pack`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#e8e8ed] text-[#1d1d1f] transition-transform duration-150 ease-out-expo active:scale-95 disabled:opacity-35 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#d2d2d7]"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="font-mono text-sm font-semibold text-[#1d1d1f]">
                        {pack.count}
                      </span>
                      <button
                        type="button"
                        onClick={() => pack.setCount((c) => c + 1)}
                        aria-label={`Add ${pack.title} pack`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#e8e8ed] text-[#1d1d1f] transition-transform duration-150 ease-out-expo active:scale-95 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#d2d2d7]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Optional Shared AI Toggle */}
            <div className={`rounded-2xl p-5 ${MIST_SHEET}`}>
              <div className="flex items-start gap-3.5">
                <input
                  id="workspace-ai-toggle"
                  name="include_ai"
                  type="checkbox"
                  checked={includeAi}
                  onChange={(e) => setIncludeAi(e.target.checked)}
                  className="mt-1 h-4 w-4 shrink-0 cursor-pointer rounded accent-[#0066cc] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066cc]"
                />
                <label htmlFor="workspace-ai-toggle" className="flex-1 cursor-pointer">
                  <span className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#1d1d1f]">
                      Aivory Mail Assistant for all {totalAccounts} accounts
                    </span>
                    <span className="text-sm font-semibold text-[#d96518]">+$5 / month</span>
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-[#515154]">
                    One flat monthly subscription shared by your entire team. Prefer your own AI
                    stack?{' '}
                    <strong className="font-semibold text-[#1d1d1f]">
                      Bring Your Own Agent (BYOA) is included at $0.
                    </strong>
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* Right Frosted Summary Card — stretched to match exact height of left card */}
          <div className={`flex h-full flex-col justify-between p-7 sm:p-9 lg:col-span-5 ${MIST_CARD} ${MIST_TONE.indigo}`}>
            <div>
              <div className="flex items-baseline justify-between border-b border-black/[0.07] pb-4">
                <span className="text-base font-bold text-[#1d1d1f]">Your Configuration</span>
                <span className="text-sm font-semibold text-[#7c5ce6]">
                  {totalAccounts} Accounts
                </span>
              </div>

              <div className="mt-5 space-y-3 text-sm">
                <div className="flex items-center justify-between text-[#515154]">
                  <span>Base 15 accounts</span>
                  <span className="font-semibold text-[#1d1d1f]">$15.00 / yr</span>
                </div>
                {extraAccounts > 0 && (
                  <div className="flex items-center justify-between text-[#515154]">
                    <span>+{extraAccounts} additional accounts</span>
                    <span className="font-semibold text-[#1d1d1f]">
                      +${extraYearlyCost.toFixed(2)} / yr
                    </span>
                  </div>
                )}

                <div className="flex items-baseline justify-between border-t border-black/[0.07] pt-4">
                  <span className="font-bold text-[#1d1d1f]">Mailboxes billed yearly</span>
                  <span className="text-3xl font-bold tracking-[-0.025em] text-[#1d1d1f]">
                    ${yearlyMailCost.toFixed(2)}
                    <span className="text-xs font-normal text-[#515154]"> / yr</span>
                  </span>
                </div>
                <p className="text-right text-xs text-[#515154]">
                  Equals <strong className="font-semibold text-[#1d1d1f]">${perAccountPerYear}</strong>{' '}
                  per account per year
                </p>

                <div className="flex items-center justify-between border-t border-black/[0.07] pt-3 text-[#515154]">
                  <span>{includeAi ? 'Team-wide AI Assistant' : 'Bring Your Own Agent (BYOA)'}</span>
                  <span className="font-semibold text-[#1d1d1f]">
                    {includeAi ? '$5.00 / mo' : '$0.00'}
                  </span>
                </div>
              </div>

              <div className={`mt-6 rounded-2xl p-4 ${MIST_SHEET}`}>
                <div className="flex items-center justify-between text-xs text-[#515154]">
                  <span>Typical per-seat suite ({totalAccounts} users)</span>
                  <span className="line-through">${bigTechTotalYearly.toLocaleString()}/yr</span>
                </div>
                <div className="mt-1 flex items-center justify-between text-xs font-bold text-[#0e8a92]">
                  <span>Annual savings ({savingsPercent}%)</span>
                  <span>Save ${savingsAmount.toLocaleString()}/yr</span>
                </div>
              </div>

              <ul className="mt-6 space-y-2.5 text-xs text-[#424245]">
                {[
                  'Guided non-technical domain transfer & setup',
                  'Hardware passkeys on every account',
                  'Open BYOA support for MCP, OpenAI, Claude & local models',
                ].map((perk) => (
                  <li key={perk} className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#0e8a92]" aria-hidden="true" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() =>
                onSelectBundle({
                  totalAccounts,
                  yearlyMailCost,
                  includeAi,
                  pack1,
                  pack5,
                  pack10,
                })
              }
              className={`mt-8 inline-flex min-h-12 w-full items-center justify-center rounded-full px-6 py-3 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066cc] ${APPLE_DARK_PILL_BTN}`}
            >
              Checkout with {totalAccounts} Accounts
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
