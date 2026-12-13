import { Check, Minus, Plus, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { MailboxesIcon } from './AivoryMailIcons';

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

  const extraYearlyCost = pack1 * 1 + pack5 * 5 + pack10 * 10;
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
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center justify-center gap-2 text-[17px] font-semibold tracking-[-0.012em] text-[#1d1d1f] sm:text-[19px]">
            <MailboxesIcon className="h-6 w-6 shrink-0" />
            <span>Simple Business Pricing</span>
          </div>
          <h2 className="mt-2 text-[36px] font-semibold tracking-[-0.03em] leading-[1.08] text-[#1d1d1f] sm:text-[52px]">
            15 business mailboxes, $15 a year.
          </h2>
          <p className="mt-4 text-[17px] font-normal leading-[1.45] tracking-[-0.012em] text-[#6e6e73] sm:text-[19px]">
            Start with 15 private mailboxes on @aivorymail.com or your own domain, add seats as you grow, and enable optional{' '}
            <span className="font-medium text-[#1d1d1f]">$5/mo shared team AI</span>.
          </p>
        </div>

        <div className="mt-14 grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Apple Store-style Clean Configurator */}
          <div className="flex h-full flex-col justify-between gap-8 lg:col-span-7">
            {/* Base Bundle Row */}
            <div className="flex items-baseline justify-between border-b border-black/[0.08] pb-6">
              <div>
                <h3 className="text-[21px] font-semibold tracking-[-0.02em] text-[#1d1d1f]">
                  15 Business Mailboxes
                </h3>
                <p className="mt-1 text-[14px] text-[#6e6e73]">
                  Custom domain, Mail Guard protection, and passkey sign-in included.
                </p>
              </div>
              <div className="shrink-0 pl-4 text-right">
                <span className="text-[24px] font-semibold tracking-[-0.02em] text-[#1d1d1f] tabular-nums">
                  $15
                </span>
                <span className="text-[14px] text-[#6e6e73]"> / yr</span>
              </div>
            </div>

            {/* Extra Seats: Clean Apple Store Option Rows */}
            <div>
              <div className="mb-4 flex items-center justify-between">
                <h4 className="text-[17px] font-semibold tracking-[-0.015em] text-[#1d1d1f]">
                  Need more mailboxes?
                </h4>
                {extraAccounts > 0 && (
                  <button
                    type="button"
                    onClick={resetPacks}
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#0071e3] transition-opacity hover:opacity-80"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Reset (+{extraAccounts})
                  </button>
                )}
              </div>

              <div className="space-y-3">
                {[
                  {
                    title: '+1 Mailbox',
                    priceLabel: '+$1.00 / yr',
                    sub: '$1.00 per seat',
                    count: pack1,
                    setCount: setPack1,
                  },
                  {
                    title: '+5 Mailboxes',
                    priceLabel: '+$5.00 / yr',
                    sub: '$1.00 per seat · 5-seat block',
                    count: pack5,
                    setCount: setPack5,
                  },
                  {
                    title: '+10 Mailboxes',
                    priceLabel: '+$10.00 / yr',
                    sub: '$1.00 per seat · 10-seat block',
                    count: pack10,
                    setCount: setPack10,
                  },
                ].map((pack) => {
                  const active = pack.count > 0;
                  return (
                    <div
                      key={pack.title}
                      className={`flex items-center justify-between gap-4 rounded-2xl border px-5 py-4 transition-all duration-150 ${
                        active
                          ? 'border-[#0071e3] bg-[#0071e3]/[0.03]'
                          : 'border-[#d2d2d7] bg-white hover:border-[#86868b]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-baseline gap-x-2.5">
                          <span className="text-[16px] font-semibold tracking-[-0.015em] text-[#1d1d1f]">
                            {pack.title}
                          </span>
                          <span className="text-[14px] font-medium text-[#0071e3] tabular-nums">
                            {pack.priceLabel}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[13px] text-[#6e6e73]">{pack.sub}</p>
                      </div>

                      <div className="flex shrink-0 items-center gap-3">
                        <button
                          type="button"
                          onClick={() => pack.setCount((c) => Math.max(0, c - 1))}
                          disabled={pack.count === 0}
                          aria-label={`Remove ${pack.title}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#d2d2d7] bg-white text-[#1d1d1f] transition-transform duration-100 active:scale-95 disabled:opacity-30 hover:border-[#86868b]"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="min-w-[1.5rem] text-center text-[15px] font-semibold text-[#1d1d1f] tabular-nums">
                          {pack.count}
                        </span>
                        <button
                          type="button"
                          onClick={() => pack.setCount((c) => c + 1)}
                          aria-label={`Add ${pack.title}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#d2d2d7] bg-white text-[#1d1d1f] transition-transform duration-100 active:scale-95 hover:border-[#86868b]"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* AI Add-on: Apple Store Selection Card */}
            <div>
              <h4 className="mb-4 text-[17px] font-semibold tracking-[-0.015em] text-[#1d1d1f]">
                Team Intelligence
              </h4>
              <label
                htmlFor="workspace-ai-toggle"
                className={`flex cursor-pointer items-start justify-between gap-4 rounded-2xl border p-5 transition-all duration-150 ${
                  includeAi
                    ? 'border-[#0071e3] bg-[#0071e3]/[0.03]'
                    : 'border-[#d2d2d7] bg-white hover:border-[#86868b]'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <input
                    id="workspace-ai-toggle"
                    name="include_ai"
                    type="checkbox"
                    checked={includeAi}
                    onChange={(e) => setIncludeAi(e.target.checked)}
                    className="mt-1 h-4 w-4 shrink-0 cursor-pointer rounded accent-[#0071e3]"
                  />
                  <div>
                    <p className="text-[16px] font-semibold tracking-[-0.015em] text-[#1d1d1f]">
                      Aivory Mail Assistant for all {totalAccounts} accounts
                    </p>
                    <p className="mt-1 text-[13px] leading-relaxed text-[#6e6e73]">
                      One flat team subscription. Prefer your own AI stack? Bring Your Own Agent (BYOA) is included at no extra cost.
                    </p>
                  </div>
                </div>
                <span className="shrink-0 text-[15px] font-semibold text-[#1d1d1f] tabular-nums">
                  +$5 / mo
                </span>
              </label>
            </div>
          </div>

          {/* Right: Clean Apple Bag Summary Panel */}
          <div className="flex h-full flex-col justify-between rounded-[28px] bg-[#f5f5f7] p-7 sm:p-9 lg:col-span-5">
            <div>
              <div className="flex items-baseline justify-between">
                <span className="text-[15px] font-semibold text-[#1d1d1f]">Your Workspace</span>
                <span className="text-[14px] font-medium text-[#6e6e73] tabular-nums">
                  {totalAccounts} mailboxes
                </span>
              </div>

              <div className="mt-5 border-b border-black/[0.08] pb-6">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-[42px] font-semibold tracking-[-0.035em] leading-none text-[#1d1d1f] tabular-nums">
                    ${yearlyMailCost.toFixed(2)}
                  </span>
                  <span className="text-[15px] text-[#6e6e73]">/ year</span>
                </div>
                <p className="mt-2 text-[13px] text-[#6e6e73] tabular-nums">
                  ${perAccountPerYear} per mailbox per year
                  {includeAi ? ' · +$5/mo team AI' : ' · BYOA included ($0)'}
                </p>
              </div>

              <div className="mt-5 space-y-3 border-b border-black/[0.08] pb-5 text-[14px]">
                <div className="flex items-center justify-between">
                  <span className="text-[#6e6e73]">Base 15 mailboxes</span>
                  <span className="font-medium text-[#1d1d1f] tabular-nums">$15.00 / yr</span>
                </div>
                {extraAccounts > 0 && (
                  <div className="flex items-center justify-between">
                    <span className="text-[#6e6e73]">+{extraAccounts} extra mailboxes</span>
                    <span className="font-medium text-[#1d1d1f] tabular-nums">
                      +${extraYearlyCost.toFixed(2)} / yr
                    </span>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-[#6e6e73]">
                    {includeAi ? 'Team AI Assistant' : 'Bring Your Own Agent'}
                  </span>
                  <span className="font-medium text-[#1d1d1f] tabular-nums">
                    {includeAi ? '$5.00 / mo' : '$0.00'}
                  </span>
                </div>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[#6e6e73]">
                    vs. typical suites (${bigTechTotalYearly.toLocaleString()}/yr)
                  </span>
                  <span className="font-semibold text-[#15803d] tabular-nums">
                    Save {savingsPercent}%
                  </span>
                </div>
              </div>

              <ul className="mt-5 space-y-2.5 text-[13px] text-[#424245]">
                {[
                  'Guided domain transfer with zero downtime',
                  'Hardware passkeys on every mailbox',
                  'Open BYOA for MCP, OpenAI, Claude & local models',
                ].map((perk) => (
                  <li key={perk} className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#0071e3]" aria-hidden="true" />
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
              className="mt-7 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#0071e3] px-6 py-3 text-[15px] font-medium text-white transition-all duration-150 hover:bg-[#0077ed] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071e3]"
            >
              Get Aivory Mail
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
