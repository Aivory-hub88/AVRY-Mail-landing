import { ChevronRight, Download, Fingerprint, Plus, Sparkles, Smartphone, X } from 'lucide-react';
import { useState } from 'react';
import { AgentNodeIcon, AiSparkleIcon, MailGuardBadgeIcon, MailboxesIcon } from './AivoryMailIcons';
import { LiquidGlassActionButton, LiquidGlassButton } from './LiquidGlassButton';

interface HeroSectionProps {
  onBuy: (summary?: { baseProduct?: string }) => void;
  onOpenAuth: (mode: 'signin' | 'signup') => void;
}

type ShowcaseTab = 'desktop' | 'mobile' | 'guard' | 'passkey';

const SHOWCASE_TABS: {
  id: ShowcaseTab;
  label: string;
  caption: string;
  sub: string;
}[] = [
    {
      id: 'desktop',
      label: 'Desktop Inbox',
      caption: 'Calm, fast, Liquid Glass workspace',
      sub: 'Smart tabs, keyboard shortcuts, and instant search across all 15 company mailboxes.',
    },
    {
      id: 'mobile',
      label: 'iPhone App',
      caption: 'Native iOS speed in your pocket',
      sub: 'Triage, swipe, and reply on the go with Face ID unlock and real-time push alerts.',
    },
    {
      id: 'guard',
      label: 'Mail Guard',
      caption: 'Built-in anti-phishing & anti-malware',
      sub: 'Every message is verified with SPF, DKIM, DMARC, attachment scanning, and Rspamd.',
    },
    {
      id: 'passkey',
      label: 'Passkey Sign-In',
      caption: 'Passwordless security by default',
      sub: 'Sign in with Touch ID, Face ID, or a hardware security key, with zero password leaks.',
    },
  ];

const HIGHLIGHT_CARDS = [
  {
    id: 'bulk',
    icon: MailboxesIcon,
    accentText: 'text-[#0071e3]',
    accentDarkText: 'text-[#60a5fa]',
    glow: 'bg-[radial-gradient(circle_at_15%_15%,rgba(79,139,255,0.22),transparent_60%),radial-gradient(circle_at_85%_85%,rgba(147,197,253,0.18),transparent_55%)]',
    before: 'Start with ',
    highlight: '5, 10, or 15 mailboxes',
    after: (
      <>
        {' from '}
        <strong className="font-bold">$7</strong>
        {' a year'}
      </>
    ),
    detail: (
      <>
        Lock in Early Access pricing (<strong className="font-semibold">$7</strong>,{' '}
        <strong className="font-semibold">$11</strong>, or{' '}
        <strong className="font-semibold">$15/yr</strong> until Feb 2027) on @aivorymail.com or
        your own domain. Add extra seats any time: +1 for{' '}
        <strong className="font-semibold">$1</strong>, +5 for{' '}
        <strong className="font-semibold">$5</strong>, or +10 for{' '}
        <strong className="font-semibold">$9</strong>.
      </>
    ),
  },
  {
    id: 'ai',
    icon: AiSparkleIcon,
    accentText: 'text-[#d96518]',
    accentDarkText: 'text-[#fb923c]',
    glow: 'bg-[radial-gradient(circle_at_15%_15%,rgba(79,139,255,0.22),transparent_60%),radial-gradient(circle_at_85%_85%,rgba(147,197,253,0.18),transparent_55%)]',
    before: 'Unlock ',
    highlight: '$5/month smart AI',
    after: ' for your entire company',
    detail: (
      <>
        No $20-per-person add-ons. One flat <strong className="font-semibold">$5/month</strong>{' '}
        Early Access subscription (<strong className="font-semibold">$8/month</strong> from Feb
        2027) gives every mailbox instant thread summaries, smart triage, and reply drafts.
      </>
    ),
  },
  {
    id: 'byoa',
    icon: AgentNodeIcon,
    accentText: 'text-[#0e8a92]',
    accentDarkText: 'text-[#2dd4bf]',
    glow: 'bg-[radial-gradient(circle_at_15%_15%,rgba(79,139,255,0.22),transparent_60%),radial-gradient(circle_at_85%_85%,rgba(147,197,253,0.18),transparent_55%)]',
    before: 'Connect ',
    highlight: 'your own AI agent',
    after: ' whenever you’re ready',
    detail: (
      <>
        Prefer your own AI stack? Plug in your MCP server, OpenAI or Claude key, or private local
        model at <strong className="font-semibold">$0</strong> extra cost, with approval controls
        built in.
      </>
    ),
  },
] as const;

export function HeroSection({ onBuy, onOpenAuth }: HeroSectionProps) {
  const [showcaseTab, setShowcaseTab] = useState<ShowcaseTab>('desktop');
  const [expandedCard, setExpandedCard] = useState<string | null>(null);
  const [macDownloadOpen, setMacDownloadOpen] = useState(false);

  const activeShowcase = SHOWCASE_TABS.find((t) => t.id === showcaseTab) || SHOWCASE_TABS[0];

  return (
    <>
      {/* Proton-inspired Editorial Hero + Real Mac & iPhone Product Stage */}
      <section
        className="relative overflow-hidden pb-12 pt-28 sm:pb-20 sm:pt-32"
        style={{
          background:
            "linear-gradient(180deg, rgba(255, 255, 255, 0.28) 0%, rgba(255, 255, 255, 0.08) 38%, rgba(255, 255, 255, 0.65) 72%, #ffffff 100%), url('/visuals/hero-mail-bg.jpeg') center 45% / cover no-repeat, #ffffff",
        }}
      >
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
          <div className="flex justify-center">
            <img
              src="/showcase/amplop-transparan.gif"
              alt="Aivory Mail"
              width={162}
              height={162}
              className="h-[136px] w-[136px] object-contain sm:h-[162px] sm:w-[162px]"
            />
          </div>

          <h1
            id="hero-heading"
            className="mt-5 text-[28px] font-normal tracking-[-0.03em] leading-[1.1] text-[#111214] sm:text-[42px] lg:whitespace-nowrap lg:text-[48px]"
          >
            Private, intelligent email{' '}
            <span className="font-light text-[#111214]/75">for the agentic era</span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-[16px] font-normal leading-[1.5] tracking-[-0.012em] text-[#6e6e73] sm:mt-5 sm:text-[19px]">
            A private business email experience designed for people and{' '}
            <span className="font-medium text-[#111214]">AI agents</span>. Built with{' '}
            <span className="font-medium text-[#111214]">Mail Guard</span> security, seamless
            collaboration, and control at its core.
          </p>

          {/* Clean Modern CTA Row (Liquid Glass Action Button) */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <LiquidGlassActionButton
              type="button"
              material="dark"
              onClick={() => onBuy({ baseProduct: 'mail_annual_5' })}
              className="min-h-[44px] text-[13.5px]"
            >
              Get Aivory Mail · from $7/yr
            </LiquidGlassActionButton>

            <LiquidGlassButton
              type="button"
              material="clear"
              onClick={() => onOpenAuth('signin')}
              className="min-h-[44px] px-5 py-2.5 text-[13.5px]"
            >
              <Fingerprint className="h-3.5 w-3.5 text-[#6e6e73]" aria-hidden="true" />
              Sign in with passkey
            </LiquidGlassButton>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            <div
              onMouseLeave={() => setMacDownloadOpen(false)}
              className="group inline-flex items-center rounded-full border border-black/[0.08] bg-white/75 p-1.5 shadow-[0_6px_24px_rgba(15,23,42,0.06),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            >
              <button
                type="button"
                aria-expanded={macDownloadOpen}
                onClick={() => setMacDownloadOpen((v) => !v)}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-[12.5px] font-semibold text-[#111214] transition-colors hover:text-[#0066cc] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0066cc]"
              >
                <svg viewBox="0 0 170 170" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
                  <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.13-1.9-14.34-6.08-3.69-3.03-7.61-7.82-11.77-14.37-5.04-7.93-9.18-17.11-12.41-27.53-3.23-10.42-4.85-20.38-4.85-29.88 0-11.1 2.75-20.39 8.26-27.85 5.51-7.47 12.69-11.35 21.54-11.63 4.24 0 9.19 1.37 14.87 4.1 5.67 2.74 9.33 4.15 10.97 4.24 1.39 0 5.45-1.56 12.18-4.68 6.73-3.11 12.4-4.42 17-3.93 12.56 1.01 21.99 5.96 28.29 14.85-11.22 6.8-16.75 16.32-16.58 28.56.17 9.53 3.7 17.46 10.6 23.79 4.78 4.44 10.49 7.21 17.13 8.31-1.36 4.02-2.85 7.91-4.48 11.69zM119.22 31.01c0 7.46-2.73 14.43-8.18 20.91-6.58 7.7-14.53 12.14-23.13 11.44-.11-.89-.17-1.83-.17-2.83 0-7.16 3.12-14.82 8.71-21.14 2.77-3.17 6.29-5.8 10.56-7.9 4.26-2.09 8.31-3.25 12.14-3.47.05.99.07 1.99.07 2.99z" />
                </svg>
                <span>Download for Mac</span>
              </button>
              <div
                className={`flex items-center gap-1 overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  macDownloadOpen
                    ? 'max-w-[260px] pl-1 opacity-100'
                    : 'max-w-0 opacity-0 group-hover:max-w-[260px] group-hover:pl-1 group-hover:opacity-100 group-focus-within:max-w-[260px] group-focus-within:pl-1 group-focus-within:opacity-100'
                }`}
              >
                <a
                  href="https://aivorymail.com/downloads/Aivory-Mail-0.1.5-arm64.dmg"
                  download
                  className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#111214] px-3.5 py-1.5 text-[12px] font-semibold text-white shadow-sm transition-colors hover:bg-[#27272a]"
                >
                  <Download className="h-3 w-3" aria-hidden="true" />
                  Apple Silicon
                </a>
                <a
                  href="https://aivorymail.com/downloads/Aivory-Mail-0.1.5-x64.dmg"
                  download
                  className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-black/[0.08] bg-white px-3.5 py-1.5 text-[12px] font-semibold text-[#111214] shadow-sm transition-colors hover:bg-[#f5f5f7]"
                >
                  <Download className="h-3 w-3 text-[#6e6e73]" aria-hidden="true" />
                  Intel
                </a>
              </div>
            </div>
            <div className="inline-flex items-center rounded-full border border-black/[0.08] bg-white/75 p-1.5 shadow-[0_6px_24px_rgba(15,23,42,0.06),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-md">
              <a
                href="https://aivorymail.com/downloads/Aivory-Mail-0.1.5-x64-setup.exe"
                download
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-[12.5px] font-semibold text-[#111214] transition-colors hover:text-[#0066cc] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0066cc]"
              >
                <svg viewBox="0 0 88 88" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
                  <path d="M0 12.4 35.7 7.6v34.1H0zM40 7l48-7v41.7H40zM0 46.3h35.7v34.1L0 75.6zM40 46.3h48V88l-48-6.8z" />
                </svg>
                <span>Download for Windows</span>
              </a>
            </div>
          </div>
          <p className="mt-2.5 text-[11.5px] text-[#6e6e73]">
            Windows preview: if SmartScreen appears, click{' '}
            <span className="font-medium text-[#111214]">More info</span> &rarr;{' '}
            <span className="font-medium text-[#111214]">Run anyway</span>.
          </p>
        </div>

        {/* Real Mac + iPhone Product Hero Stage (Obsidian Dark) */}
        <div className="mx-auto mt-3 max-w-6xl px-4 sm:mt-4 sm:px-6">
          <div className="relative mx-auto max-w-5xl">
            <img
              src="/showcase/hero-gelap.png"
              alt="Aivory Mail running on Mac and iPhone showing Liquid Glass inbox, Mail Guard protection, and AI assistant."
              width={2560}
              height={1680}
              fetchPriority="high"
              decoding="async"
              className="mx-auto h-auto w-full select-none drop-shadow-[0_28px_70px_rgba(15,23,42,0.16)]"
            />
          </div>
        </div>
      </section>

      {/* Proton-Style Interactive Product Showcase + 3 Value Cards */}
      <section className="bg-white pb-20 pt-8 sm:pb-24 sm:pt-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-baseline">
            <h2 className="text-[32px] font-normal tracking-[-0.028em] leading-[1.08] text-[#1d1d1f] sm:text-[44px]">
              Modern business email, at a glance
            </h2>
            <a
              href="#pricing"
              className="inline-flex items-center gap-1 text-sm font-normal text-[#0066cc] [@media(hover:hover)_and_(pointer:fine)]:hover:underline"
            >
              Compare full annual savings
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Interactive Feature Switcher (Borderless Liquid Glass Stage) */}
          <div className="relative isolate mt-8 overflow-hidden rounded-[32px] bg-[#eef2f7] p-5 sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-16 -z-10 bg-[radial-gradient(circle_at_18%_22%,rgba(120,175,255,0.28),transparent_52%),radial-gradient(circle_at_84%_78%,rgba(255,190,130,0.24),transparent_52%)] blur-2xl"
            />
            <div className="flex flex-col gap-6 lg:grid lg:grid-cols-12 lg:items-center">
              <div className="space-y-2 lg:col-span-4">
                {SHOWCASE_TABS.map((tab) => {
                  const active = showcaseTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setShowcaseTab(tab.id)}
                      className={`w-full rounded-[22px] p-4 text-left transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        active
                          ? 'bg-[#111214] text-white shadow-[0_18px_36px_-16px_rgba(15,23,42,0.45),inset_0_1px_0_rgba(255,255,255,0.16)]'
                          : 'text-[#1d1d1f] hover:bg-white/65'
                      }`}
                    >
                      <div className={`flex items-center gap-2 text-sm font-semibold ${active ? 'text-white' : 'text-[#1d1d1f]'}`}>
                        {tab.id === 'desktop' && <Sparkles className={`h-4 w-4 ${active ? 'text-[#5aa9ff]' : 'text-[#2563eb]'}`} />}
                        {tab.id === 'mobile' && <Smartphone className={`h-4 w-4 ${active ? 'text-[#5aa9ff]' : 'text-[#2563eb]'}`} />}
                        {tab.id === 'guard' && <MailGuardBadgeIcon className="h-5 w-5 shrink-0" />}
                        {tab.id === 'passkey' && <Fingerprint className={`h-4 w-4 ${active ? 'text-[#2dd4bf]' : 'text-[#0e8a92]'}`} />}
                        <span>{tab.label}</span>
                      </div>
                      <p className={`mt-1 text-xs font-medium ${active ? 'text-white/80' : 'text-[#424245]'}`}>
                        {tab.caption}
                      </p>
                      {active && (
                        <p className="mt-1.5 text-xs leading-relaxed text-white/65">{tab.sub}</p>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-8">
                <div className="flex min-h-[320px] items-center justify-center overflow-hidden rounded-[24px] border border-white/85 bg-white/75 p-3 backdrop-blur-2xl shadow-[0_20px_50px_-20px_rgba(15,23,42,0.14),inset_0_1px_0_rgba(255,255,255,0.95)] sm:min-h-[420px]">
                  {showcaseTab === 'desktop' && (
                    <video
                      key="mac-inbox-vid"
                      src="/showcase/mac-inbox.mp4"
                      poster="/showcase/mac-inbox.png"
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="max-h-[440px] w-full rounded-xl object-contain"
                    />
                  )}
                  {showcaseTab === 'mobile' && (
                    <video
                      key="iphone-inbox-vid"
                      src="/showcase/iphone-inbox.mp4"
                      poster="/showcase/ios-inbox.png"
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="max-h-[440px] w-auto rounded-2xl object-contain"
                    />
                  )}
                  {showcaseTab === 'guard' && (
                    <div className="grid w-full items-center gap-4 sm:grid-cols-12">
                      <img
                        src="/showcase/mac-baca-email.png"
                        alt="Reading an email protected by Aivory Mail Guard on Mac"
                        className="w-full rounded-xl object-contain sm:col-span-8"
                        loading="lazy"
                      />
                      <img
                        src="/showcase/ios-baca-email.png"
                        alt="Aivory Mail Guard shield badge on iPhone"
                        className="mx-auto max-h-[340px] w-auto object-contain sm:col-span-4"
                        loading="lazy"
                      />
                    </div>
                  )}
                  {showcaseTab === 'passkey' && (
                    <video
                      key="mac-signin-vid"
                      src="/showcase/mac-sign-in.mp4"
                      poster="/showcase/hero-sign-in.png"
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="max-h-[440px] w-full rounded-xl object-contain"
                    />
                  )}
                </div>
                <p className="mt-2 text-center text-[11px] text-[#6e6e73]">
                  {activeShowcase.caption}
                </p>
              </div>
            </div>
          </div>

          {/* 3 Highlight Cards */}
          <div className="mt-6 grid gap-5 lg:grid-cols-12">
            {HIGHLIGHT_CARDS.map((card) => {
              const Icon = card.icon;
              const isExpanded = expandedCard === card.id;
              return (
                <article
                  key={card.id}
                  className={`group relative isolate flex min-h-[236px] flex-col justify-between overflow-hidden rounded-[28px] p-7 transition-all duration-300 sm:p-8 lg:col-span-4 ${
                    isExpanded
                      ? 'bg-[#111214] text-white shadow-[0_24px_48px_-16px_rgba(17,18,20,0.38)]'
                      : 'bg-[#eef2f7]/80 text-[#1d1d1f] backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.92),0_12px_32px_-16px_rgba(15,23,42,0.08)] hover:-translate-y-0.5 hover:bg-[#eef2f7] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.96),0_18px_36px_-16px_rgba(15,23,42,0.12)]'
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -inset-8 -z-10 transition-opacity duration-300 ${card.glow} ${
                      isExpanded ? 'opacity-45' : 'opacity-90'
                    }`}
                  />
                  <div>
                    <Icon className="h-11 w-11" aria-hidden="true" />
                    <h3
                      className={`mt-5 pr-4 text-[21px] font-normal leading-[1.26] tracking-[-0.02em] sm:text-[22px] ${
                        isExpanded ? 'text-white' : 'text-[#1d1d1f]'
                      }`}
                    >
                      {card.before}
                      <span
                        className={`font-semibold ${
                          isExpanded ? card.accentDarkText : card.accentText
                        }`}
                      >
                        {card.highlight}
                      </span>
                      {card.after}
                    </h3>

                    {isExpanded && (
                      <p className="mt-3.5 pr-6 text-[13.5px] leading-relaxed text-[#a1a1aa]">
                        {card.detail}
                      </p>
                    )}
                  </div>

                  <div className="mt-6 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setExpandedCard(isExpanded ? null : card.id)}
                      aria-expanded={isExpanded}
                      aria-label={
                        isExpanded ? `Collapse ${card.highlight}` : `More about ${card.highlight}`
                      }
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition-all duration-200 hover:scale-105 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0066cc] ${
                        isExpanded
                          ? 'bg-white/[0.14] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] hover:bg-white/[0.22]'
                          : 'bg-white/80 text-[#1d1d1f] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_4px_12px_rgba(15,23,42,0.08)] hover:bg-white'
                      }`}
                    >
                      {isExpanded ? (
                        <X className="h-4 w-4 stroke-[2.2]" />
                      ) : (
                        <Plus className="h-4 w-4 stroke-[2.2]" />
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
