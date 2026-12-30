import { Check, Minus, Plus, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { MailboxesIcon } from './AivoryMailIcons';
import { LiquidGlassActionButton } from './LiquidGlassButton';
import { LIQUID_GLASS_WINDOW } from '../lib/liquidGlass';
import type { BaseProductId } from '../checkout/rules';
import { saveSelectedTier } from '../lib/buy';

interface PricingBuilderProps {
  onSelectBundle: (summary: {
    baseProduct: BaseProductId;
    totalAccounts: number;
    yearlyMailCost: number;
    includeAi: boolean;
    pack1: number;
    pack5: number;
    pack10: number;
    storage50: number;
  }) => void;
}

/** Storage is pooled per workspace: every mailbox adds this much to the shared pool. */
const GB_PER_MAILBOX = 2;
const STORAGE_PACK_GB = 50;
const STORAGE_PACK_USD = 12;

function formatPrice(amount: number): string {
  return Number.isInteger(amount) ? `$${amount}` : `$${amount.toFixed(2)}`;
}

const PLAN_TIERS: {
  id: BaseProductId;
  seats: number;
  label: string;
  earlyUsd: number;
  normalUsd: number;
  tagline: string;
  badge?: string;
}[] = [
  {
    id: 'mail_annual_5',
    seats: 5,
    label: '5 Mailboxes',
    earlyUsd: 15,
    normalUsd: 29,
    tagline: 'For founders & solo operators',
  },
  {
    id: 'mail_annual_10',
    seats: 10,
    label: '10 Mailboxes',
    earlyUsd: 25,
    normalUsd: 49,
    tagline: 'For lean growing teams',
  },
  {
    id: 'mail_annual',
    seats: 15,
    label: '15 Mailboxes',
    earlyUsd: 35,
    normalUsd: 69,
    tagline: 'Full business workspace',
    badge: 'Best value',
  },
];

export function PricingBuilder({ onSelectBundle }: PricingBuilderProps) {
  const [selectedTier, setSelectedTier] = useState<BaseProductId>('mail_annual');
  const [pack1, setPack1] = useState(0);
  const [pack5, setPack5] = useState(0);
  const [pack10, setPack10] = useState(0);
  const [storage50, setStorage50] = useState(0);
  const [includeAi, setIncludeAi] = useState(true);

  const tier = PLAN_TIERS.find((t) => t.id === selectedTier) ?? PLAN_TIERS[2];
  const baseAccounts = tier.seats;
  const baseYearlyPrice = tier.earlyUsd;

  const extraAccounts = pack1 * 1 + pack5 * 5 + pack10 * 10;
  const totalAccounts = baseAccounts + extraAccounts;

  const extraYearlyCost = pack1 * 1 + pack5 * 5 + pack10 * 9;
  const extraStorageGb = storage50 * STORAGE_PACK_GB;
  const storageYearlyCost = storage50 * STORAGE_PACK_USD;
  const totalStorageGb = totalAccounts * GB_PER_MAILBOX + extraStorageGb;
  const yearlyMailCost = baseYearlyPrice + extraYearlyCost + storageYearlyCost;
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

  // Mailboxes only: the storage add-on is listed on its own line.
  const perAccountPerYear = ((baseYearlyPrice + extraYearlyCost) / totalAccounts).toFixed(2);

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
            <span>Early Access until Feb 2027</span>
          </div>
          <h2 className="mt-2 text-[36px] font-semibold tracking-[-0.03em] leading-[1.08] text-[#1d1d1f] sm:text-[52px]">
            15 business mailboxes, $35 a year.
          </h2>
          <p className="mt-4 text-[17px] font-normal leading-[1.45] tracking-[-0.012em] text-[#6e6e73] sm:text-[19px]">
            Lock in <strong className="font-bold text-[#1d1d1f]">Early Access</strong> pricing before normal rates (<strong className="font-bold text-[#1d1d1f] line-through">$69/yr</strong> for 15 seats) begin in February 2027. Enable optional{' '}
            <strong className="font-bold text-[#1d1d1f]">$5/mo team AI</strong> (<strong className="font-bold text-[#1d1d1f]">$8/mo</strong> from Feb 2027) or bring your own agent free.
          </p>
        </div>

        {/* 3 Modern Borderless Plan Tier Cards */}
        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {PLAN_TIERS.map((card) => {
            const active = card.id === selectedTier;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => {
                  setSelectedTier(card.id);
                  saveSelectedTier(card.id);
                }}
                className={`group relative flex flex-col justify-between rounded-[26px] p-6 text-left transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  active
                    ? 'bg-[#111214] text-white shadow-[0_24px_48px_-18px_rgba(15,23,42,0.38),inset_0_1px_0_rgba(255,255,255,0.18)] scale-[1.01]'
                    : 'bg-[#f5f5f7] text-[#1d1d1f] hover:bg-[#ededf0]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-[18px] font-semibold tracking-[-0.02em] ${active ? 'text-white' : 'text-[#1d1d1f]'}`}>
                      {card.label}
                    </span>
                    {card.badge && (
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                          active ? 'bg-white/15 text-white' : 'bg-[#111214] text-white'
                        }`}
                      >
                        {card.badge}
                      </span>
                    )}
                  </div>
                  <p className={`mt-1 text-[13px] ${active ? 'text-white/65' : 'text-[#6e6e73]'}`}>
                    {card.tagline}
                  </p>
                </div>

                <div className="mt-7 flex items-baseline gap-2">
                  <span className={`text-[36px] font-bold tracking-[-0.03em] tabular-nums ${active ? 'text-white' : 'text-[#1d1d1f]'}`}>
                    ${card.earlyUsd}
                  </span>
                  <span className={`text-[14px] font-medium ${active ? 'text-white/65' : 'text-[#6e6e73]'}`}>/ yr</span>
                  <span className={`ml-1 text-[15px] font-bold line-through tabular-nums ${active ? 'text-white/45' : 'text-[#6e6e73]'}`}>
                    ${card.normalUsd}
                  </span>
                </div>
                <p className={`mt-1.5 text-[12px] font-semibold ${active ? 'text-[#5aa9ff]' : 'text-[#0071e3]'}`}>
                  Early Access · ${(card.earlyUsd / card.seats).toFixed(2)}/mailbox/yr
                </p>
                <p className={`mt-1 text-[12px] font-semibold ${active ? 'text-white/65' : 'text-[#6e6e73]'}`}>
                  {card.seats * GB_PER_MAILBOX} GB shared storage ({GB_PER_MAILBOX} GB per mailbox)
                </p>
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Borderless Grouped Configurator */}
          <div className="flex h-full flex-col justify-between gap-7 lg:col-span-7">
            {/* Selected Base Bundle Row */}
            <div className="flex items-baseline justify-between px-1">
              <div>
                <h3 className="text-[21px] font-semibold tracking-[-0.02em] text-[#1d1d1f]">
                  {tier.label} · Early Access
                </h3>
                <p className="mt-1 text-[14px] text-[#6e6e73]">
                  Custom domain, Mail Guard protection, passkey sign-in, and {baseAccounts * GB_PER_MAILBOX} GB of shared storage included.
                </p>
              </div>
              <div className="shrink-0 pl-4 text-right">
                <span className="text-[24px] font-bold tracking-[-0.02em] text-[#1d1d1f] tabular-nums">
                  ${tier.earlyUsd}
                </span>
                <span className="text-[14px] text-[#6e6e73]"> / yr</span>
              </div>
            </div>

            {/* Extra Seats: Unified Borderless Group */}
            <div>
              <div className="mb-3 flex items-center justify-between px-1">
                <h4 className="text-[15px] font-semibold tracking-[-0.015em] text-[#1d1d1f]">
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

              <div className="divide-y divide-black/[0.05] overflow-hidden rounded-[24px] bg-[#f5f5f7]">
                {[
                  {
                    title: '+1 Mailbox',
                    priceLabel: '+$1 / yr',
                    sub: '$1 per seat · Add individually any time',
                    count: pack1,
                    setCount: setPack1,
                  },
                  {
                    title: '+5 Mailboxes',
                    priceLabel: '+$5 / yr',
                    sub: '$1 per seat · 5-seat block',
                    count: pack5,
                    setCount: setPack5,
                  },
                  {
                    title: '+10 Mailboxes',
                    priceLabel: '+$9 / yr',
                    sub: '$0.90 per seat · Best value extra block',
                    count: pack10,
                    setCount: setPack10,
                  },
                ].map((pack) => {
                  const active = pack.count > 0;
                  return (
                    <div
                      key={pack.title}
                      className={`flex items-center justify-between gap-4 px-5 py-4 transition-colors duration-150 ${
                        active ? 'bg-[#0071e3]/[0.05]' : ''
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-baseline gap-x-2.5">
                          <span className="text-[15.5px] font-semibold tracking-[-0.015em] text-[#1d1d1f]">
                            {pack.title}
                          </span>
                          <span className="text-[13.5px] font-semibold text-[#0071e3] tabular-nums">
                            {pack.priceLabel}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[13px] text-[#6e6e73]">{pack.sub}</p>
                      </div>

                      <div className="flex shrink-0 items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => pack.setCount((c) => Math.max(0, c - 1))}
                          disabled={pack.count === 0}
                          aria-label={`Remove ${pack.title}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#1d1d1f] shadow-[0_2px_6px_rgba(15,23,42,0.08)] transition-transform duration-150 hover:scale-105 active:scale-95 disabled:opacity-30"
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
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#1d1d1f] shadow-[0_2px_6px_rgba(15,23,42,0.08)] transition-transform duration-150 hover:scale-105 active:scale-95"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Extra Storage: same borderless row as the mailbox packs */}
            <div>
              <div className="mb-3 flex items-center justify-between gap-3 px-1">
                <h4 className="text-[15px] font-semibold tracking-[-0.015em] text-[#1d1d1f]">
                  Need more storage?
                </h4>
                <div className="flex items-center gap-3">
                  <a
                    href="/checkout?product=mail_storage_50"
                    className="text-[13px] font-medium text-[#0071e3] transition-opacity hover:opacity-80"
                  >
                    Already a customer? Add storage
                  </a>
                  {storage50 > 0 && (
                    <button
                      type="button"
                      onClick={() => setStorage50(0)}
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#0071e3] transition-opacity hover:opacity-80"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Reset (+{extraStorageGb} GB)
                  </button>
                )}
                </div>
              </div>

              <div className="overflow-hidden rounded-[24px] bg-[#f5f5f7]">
                <div
                  className={`flex items-center justify-between gap-4 px-5 py-4 transition-colors duration-150 ${
                    storage50 > 0 ? 'bg-[#0071e3]/[0.05]' : ''
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-x-2.5">
                      <span className="text-[15.5px] font-semibold tracking-[-0.015em] text-[#1d1d1f]">
                        +{STORAGE_PACK_GB} GB Storage
                      </span>
                      <span className="text-[13.5px] font-semibold text-[#0071e3] tabular-nums">
                        +{formatPrice(STORAGE_PACK_USD)} / yr
                      </span>
                    </div>
                    <p className="mt-0.5 text-[13px] text-[#6e6e73]">
                      Shared across all mailboxes in your plan
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setStorage50((c) => Math.max(0, c - 1))}
                      disabled={storage50 === 0}
                      aria-label={`Remove +${STORAGE_PACK_GB} GB Storage`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#1d1d1f] shadow-[0_2px_6px_rgba(15,23,42,0.08)] transition-transform duration-150 hover:scale-105 active:scale-95 disabled:opacity-30"
                    >
                      <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <span className="min-w-[1.5rem] text-center text-[15px] font-semibold text-[#1d1d1f] tabular-nums">
                      {storage50}
                    </span>
                    <button
                      type="button"
                      onClick={() => setStorage50((c) => c + 1)}
                      aria-label={`Add +${STORAGE_PACK_GB} GB Storage`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#1d1d1f] shadow-[0_2px_6px_rgba(15,23,42,0.08)] transition-transform duration-150 hover:scale-105 active:scale-95"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* AI Add-on + BYOA: Borderless Toggle Card */}
            <div>
              <h4 className="mb-3 px-1 text-[15px] font-semibold tracking-[-0.015em] text-[#1d1d1f]">
                Team Intelligence
              </h4>
              <button
                type="button"
                role="switch"
                aria-checked={includeAi}
                onClick={() => setIncludeAi((v) => !v)}
                className="flex w-full items-start justify-between gap-4 rounded-[24px] bg-[#f5f5f7] p-5 text-left transition-colors duration-150 hover:bg-[#ededf0]"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-[15.5px] font-semibold tracking-[-0.015em] text-[#1d1d1f]">
                      Aivory Mail Assistant for all {totalAccounts} accounts
                    </p>
                    <span className="text-[13px] font-bold text-[#1d1d1f] tabular-nums">+$5/mo</span>
                    <span className="text-[11.5px] font-bold text-[#6e6e73]">($8/mo Feb 2027)</span>
                  </div>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#6e6e73]">
                    One flat team subscription (<strong className="font-bold text-[#1d1d1f]">$5/mo</strong> Early Access, <strong className="font-bold text-[#1d1d1f]">$8/mo</strong> starting Feb 2027). Prefer your own AI stack? Bring Your Own Agent (BYOA) is always free.
                  </p>
                </div>

                {/* Apple-style Pill Switch */}
                <span
                  aria-hidden="true"
                  className={`relative mt-0.5 inline-flex h-7 w-12 shrink-0 items-center rounded-full p-0.5 transition-colors duration-200 ${
                    includeAi ? 'bg-[#0071e3]' : 'bg-black/[0.14]'
                  }`}
                >
                  <span
                    className={`h-6 w-6 rounded-full bg-white shadow-[0_2px_6px_rgba(0,0,0,0.2)] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      includeAi ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>

          {/* Right: Liquid Glass Summary Panel */}
          <div className="relative isolate flex h-full flex-col justify-between overflow-hidden rounded-[30px] bg-[#eef2f7] p-4 sm:p-5 lg:col-span-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-12 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(120,175,255,0.28),transparent_55%),radial-gradient(circle_at_85%_80%,rgba(255,190,130,0.26),transparent_55%)] blur-2xl"
            />
            <div className={`flex h-full flex-col justify-between rounded-[24px] p-6 sm:p-7 ${LIQUID_GLASS_WINDOW}`}>
            <div>
              <div className="flex items-baseline justify-between">
                <span className="text-[15px] font-semibold text-[#1d1d1f]">Your Workspace</span>
                <span className="text-[14px] font-medium text-[#6e6e73] tabular-nums">
                  {totalAccounts} mailboxes · {totalStorageGb} GB
                </span>
              </div>

              <div className="mt-5 border-b border-black/[0.08] pb-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-[42px] font-bold tracking-[-0.035em] leading-none text-[#1d1d1f] tabular-nums">
                    {formatPrice(yearlyMailCost)}
                  </span>
                  <span className="text-[15px] font-medium text-[#6e6e73]">/ yr</span>
                  {extraAccounts === 0 && storage50 === 0 && (
                    <span className="text-[16px] font-bold text-[#6e6e73] line-through tabular-nums">
                      ${tier.normalUsd}
                    </span>
                  )}
                </div>
                <p className="mt-2 text-[13px] text-[#6e6e73] tabular-nums">
                  ${perAccountPerYear} per mailbox per year
                  {includeAi ? ' · +$5 / mo team AI ($8 / mo Feb 2027)' : ' · BYOA included ($0)'}
                </p>
              </div>

              <div className="mt-5 space-y-3 border-b border-black/[0.08] pb-5 text-[14px]">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[#6e6e73]">Base {baseAccounts} mailboxes (Early Access)</span>
                  <span className="shrink-0 whitespace-nowrap font-semibold text-[#1d1d1f] tabular-nums">{formatPrice(tier.earlyUsd)} / yr</span>
                </div>
                {extraAccounts > 0 && (
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[#6e6e73]">+{extraAccounts} extra mailboxes</span>
                    <span className="shrink-0 whitespace-nowrap font-semibold text-[#1d1d1f] tabular-nums">
                      +{formatPrice(extraYearlyCost)} / yr
                    </span>
                  </div>
                )}
                {storage50 > 0 && (
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[#6e6e73]">+{extraStorageGb} GB extra storage</span>
                    <span className="shrink-0 whitespace-nowrap font-semibold text-[#1d1d1f] tabular-nums">
                      +{formatPrice(storageYearlyCost)} / yr
                    </span>
                  </div>
                )}
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[#6e6e73]">
                    {includeAi ? 'Team AI Assistant' : 'Bring Your Own Agent'}
                  </span>
                  <span className="shrink-0 whitespace-nowrap font-semibold text-[#1d1d1f] tabular-nums">
                    {includeAi ? '$5 / mo' : '$0'}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 pt-1">
                  <span className="text-[#6e6e73]">
                    vs. typical suites (${bigTechTotalYearly.toLocaleString()} / yr)
                  </span>
                  <span className="shrink-0 whitespace-nowrap font-semibold text-[#15803d] tabular-nums">
                    Save {savingsPercent}%
                  </span>
                </div>
              </div>

              <ul className="mt-5 space-y-2.5 text-[13px] font-semibold text-[#1d1d1f]">
                {[
                  `${totalStorageGb} GB shared storage across all mailboxes`,
                  'Guided domain transfer with zero downtime',
                  'Hardware passkeys on every mailbox',
                  'Open BYOA for MCP, OpenAI, Claude & local models',
                  'Bring your own SMTP relay for email marketing in webmail ($0)',
                ].map((perk) => (
                  <li key={perk} className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#0071e3]" aria-hidden="true" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </div>

            <LiquidGlassActionButton
              type="button"
              material="tinted"
              onClick={() =>
                onSelectBundle({
                  baseProduct: selectedTier,
                  totalAccounts,
                  yearlyMailCost,
                  includeAi,
                  pack1,
                  pack5,
                  pack10,
                  storage50,
                })
              }
              className="mt-7 min-h-[46px] w-full text-[15px]"
            >
              Get {tier.label} · ${tier.earlyUsd}/yr
            </LiquidGlassActionButton>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
