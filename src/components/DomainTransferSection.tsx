import { Check, ChevronRight, Globe, ShieldCheck, UserPlus } from 'lucide-react';
import { useState } from 'react';
import { APPLE_GLASS_PILL_BTN, MIST_CARD, MIST_SHEET, MIST_TONE } from '../lib/liquidGlass';

interface DomainTransferSectionProps {
  onStartTransfer: () => void;
}

const STEPS = [
  {
    step: '01',
    tone: MIST_TONE.indigo,
    icon: Globe,
    accent: 'text-[#7c5ce6]',
    title: 'Enter your business domain',
    subtitle: 'Instant provider detection',
    description:
      'Type the domain you already own—whether at Cloudflare, Namecheap, GoDaddy, or a local registrar. We detect your setup automatically in plain English.',
    visualTitle: 'Domain Check · velvetroast.co.uk',
    visualLines: [
      { label: 'Current registrar', value: 'Detected automatically', status: 'Ready' },
      { label: 'Zero-downtime continuity', value: 'Incoming messages buffered safely', status: 'Active' },
    ],
  },
  {
    step: '02',
    tone: MIST_TONE.peach,
    icon: ShieldCheck,
    accent: 'text-[#d96518]',
    title: 'Approve with one guided click',
    subtitle: 'Zero technical setup needed',
    description:
      'Skip confusing DNS tables and manual records. Confirm once through our guided handoff and Aivory automatically sets up routing and the records your mail needs.',
    visualTitle: 'Automated Verification',
    visualLines: [
      { label: 'Mail routing & TLS certificates', value: 'Provisioned automatically', status: 'Verified' },
      { label: 'Domain authenticity signatures', value: 'Locked & active', status: 'Verified' },
    ],
  },
  {
    step: '03',
    tone: MIST_TONE.teal,
    icon: UserPlus,
    accent: 'text-[#0e8a92]',
    title: 'Create team mailboxes right away',
    subtitle: '15 business addresses ready',
    description:
      'Set up hello@, sales@, finance@, and personal team addresses in seconds. Share one invite link so everyone signs in effortlessly with Touch ID or Face ID.',
    visualTitle: 'Workspace Directory · 15 Seats Included',
    visualLines: [
      { label: 'hello@, support@, founder@', value: 'Mailboxes active', status: 'Live' },
      { label: 'Passkey onboarding link', value: 'Ready to share with team', status: 'Ready' },
    ],
  },
];

export function DomainTransferSection({ onStartTransfer }: DomainTransferSectionProps) {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="domain-transfer" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[19px] font-semibold tracking-[-0.012em] text-[#1d1d1f] sm:text-[21px]">
            Effortless Domain Setup
          </p>
          <h2 className="mt-2 text-[36px] font-normal tracking-[-0.028em] leading-[1.08] text-[#1d1d1f] sm:text-[52px]">
            Your business domain
            <span className="block">Live in minutes</span>
          </h2>
          <p className="mt-4 text-[17px] font-normal leading-[1.4] tracking-[-0.012em] text-[#6e6e73] sm:text-[21px]">
            <span className="font-medium text-[#1d1d1f]">Guided domain setup</span> connects your
            business domain automatically so founders and teams can start sending without technical headaches
          </p>
        </div>

        <div className="mt-16 grid items-start gap-8 lg:grid-cols-12">
          <nav aria-label="Domain setup steps" className="space-y-3.5 lg:col-span-5">
            {STEPS.map((item, idx) => {
              const active = activeStep === idx;
              const Icon = item.icon;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  aria-current={active ? 'step' : undefined}
                  className={`w-full p-6 text-left transition-[box-shadow,transform,opacity] duration-200 ease-out-expo active:scale-[0.99] ${MIST_CARD} ${item.tone} ${
                    active
                      ? 'lg:translate-x-2 !shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_10px_24px_-18px_rgba(45,60,90,0.22)]'
                      : 'opacity-60 !shadow-none [@media(hover:hover)_and_(pointer:fine)]:hover:opacity-90'
                  } focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#5a6e8c]`}
                >
                  <div className="flex items-center justify-between">
                    <Icon className={`h-7 w-7 stroke-[1.75] ${item.accent}`} aria-hidden="true" />
                    <span className="text-xs font-medium text-[#515154]">{item.subtitle}</span>
                  </div>
                  <p className="mt-3 text-[20px] font-bold tracking-[-0.02em] text-[#1d1d1f]">
                    {item.title}
                  </p>
                </button>
              );
            })}
          </nav>

          <div className="lg:col-span-7">
            {STEPS.map((item, idx) => {
              const isActive = activeStep === idx;
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  hidden={!isActive}
                  inert={!isActive}
                  className={`p-7 sm:p-10 ${MIST_CARD} ${item.tone}`}
                >
                  <Icon className={`h-9 w-9 stroke-[1.75] ${item.accent}`} aria-hidden="true" />
                  <h3 className="mt-4 text-2xl font-normal tracking-[-0.025em] text-[#1d1d1f] sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#424245] sm:text-base">
                    {item.description}
                  </p>

                  {/* Liquid Glass Inner Sheet + Visual Card */}
                  <div className="mt-8 grid items-stretch gap-4 sm:grid-cols-5">
                    <div className={`rounded-2xl p-5 sm:col-span-3 sm:p-6 ${MIST_SHEET}`}>
                      <p className="text-xs font-semibold text-[#515154]">{item.visualTitle}</p>
                      <div className="mt-4 divide-y divide-black/[0.06]">
                        {item.visualLines.map((line) => (
                          <div
                            key={line.label}
                            className="flex flex-wrap items-center justify-between gap-2 py-3.5 first:pt-1 last:pb-1"
                          >
                            <div>
                              <p className="text-xs text-[#515154]">{line.label}</p>
                              <p className="mt-0.5 text-sm font-semibold text-[#1d1d1f]">
                                {line.value}
                              </p>
                            </div>
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-white px-3 py-1 text-xs font-semibold text-[#1d1d1f]">
                              <Check className="h-3 w-3 text-[#0e8a92]" aria-hidden="true" />
                              {line.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <figure className="overflow-hidden rounded-2xl bg-[#ececef] sm:col-span-2">
                      <img
                        src="/visuals/domain-key-bridge.jpg"
                        alt="A frosted glass key resting on a white porcelain arch bridging two glass tiles, symbolizing a seamless domain transfer."
                        width={1600}
                        height={1194}
                        loading="lazy"
                        decoding="async"
                        className="h-full min-h-[160px] w-full object-cover"
                      />
                    </figure>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => setActiveStep((s) => Math.max(0, s - 1))}
                        className={`min-h-10 rounded-full px-4 text-xs font-medium disabled:opacity-35 ${APPLE_GLASS_PILL_BTN}`}
                      >
                        Previous
                      </button>
                      {idx < STEPS.length - 1 ? (
                        <button
                          type="button"
                          onClick={() => setActiveStep((s) => Math.min(STEPS.length - 1, s + 1))}
                          className={`min-h-10 rounded-full px-4 text-xs font-medium ${APPLE_GLASS_PILL_BTN}`}
                        >
                          Next Step
                        </button>
                      ) : null}
                    </div>

                    <button
                      type="button"
                      onClick={onStartTransfer}
                      className="inline-flex items-center gap-0.5 text-[15px] font-normal text-[#0066cc] [@media(hover:hover)_and_(pointer:fine)]:hover:underline"
                    >
                      Start guided domain transfer
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
