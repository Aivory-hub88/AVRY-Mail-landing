import {
  ArrowRight,
  ChevronRight,
  Fingerprint,
  Moon,
  Plus,
  Sparkles,
  Smartphone,
  Sun,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { AgentNodeIcon, AiSparkleIcon, MailGuardBadgeIcon, MailboxesIcon } from './AivoryMailIcons';

interface HeroSectionProps {
  onBuy: () => void;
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
      sub: 'Sign in with Touch ID, Face ID, or a hardware security key—zero password leaks.',
    },
  ];

const HIGHLIGHT_CARDS = [
  {
    id: 'bulk',
    icon: MailboxesIcon,
    accentText: 'text-[#4F8BFF]',
    before: 'Start with ',
    highlight: '15 business mailboxes',
    after: ' for $15 a year',
    detail:
      'Give everyone on your team an @aivorymail.com address from day one, or your own domain once you connect it ($1/mailbox/year). Add more anytime in simple annual blocks: +1 for $0.50, +5 for $2, or +10 for $5.',
  },
  {
    id: 'ai',
    icon: AiSparkleIcon,
    accentText: 'text-[#d96518]',
    before: 'Unlock ',
    highlight: '$5/month smart AI',
    after: ' for your entire company',
    detail:
      'No $20-per-person add-ons. One flat $5/month subscription gives every mailbox instant thread summaries, smart triage, and polite reply drafts.',
  },
  {
    id: 'byoa',
    icon: AgentNodeIcon,
    accentText: 'text-[#0e8a92]',
    before: 'Connect ',
    highlight: 'your own AI agent',
    after: ' whenever you’re ready',
    detail:
      'Prefer your own AI stack? Plug in your MCP server, OpenAI or Claude key, or private local model at $0 extra cost—with approval controls built in.',
  },
] as const;

export function HeroSection({ onBuy, onOpenAuth }: HeroSectionProps) {
  const [heroTheme, setHeroTheme] = useState<'light' | 'dark'>('dark');
  const [showcaseTab, setShowcaseTab] = useState<ShowcaseTab>('desktop');
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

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
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <div className="flex justify-center">
            <img
              src="/aivory-mail.svg"
              alt="Aivory Mail"
              width={80}
              height={80}
              className="h-[68px] w-[68px] object-contain drop-shadow-[0_12px_28px_rgba(15,23,42,0.12)] sm:h-[80px] sm:w-[80px]"
            />
          </div>

          <h1
            id="hero-heading"
            className="mt-4 text-[34px] font-normal tracking-[-0.03em] leading-[1.06] text-[#111214] sm:text-[58px] lg:text-[66px]"
          >
            Smart business email
            <span className="block font-light text-[#111214]/80">Without the per-seat tax</span>
          </h1>

          <p className="mx-auto mt-4 max-w-3xl text-[16px] font-normal leading-[1.45] tracking-[-0.012em] text-[#6e6e73] sm:mt-5 sm:whitespace-nowrap sm:text-[19px]">
            <span className="font-medium text-[#111214]">15 private mailboxes for $15/year</span>{' '}
            — with built-in{' '}
            <span className="font-medium text-[#111214]">Mail Guard</span> &amp;{' '}
            <span className="font-medium text-[#111214]">$5/mo team AI</span>
          </p>

          {/* Clean Modern CTA Row */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onBuy}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#111214] px-7 py-3 text-[15px] font-medium text-white shadow-[0_12px_28px_-12px_rgba(17,18,20,0.45)] transition-all duration-150 hover:bg-[#1f2126] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111214]"
            >
              Get Aivory Mail — $15/yr
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onOpenAuth('signin')}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-black/[0.12] bg-white px-6 py-3 text-[15px] font-medium text-[#1d1d1f] transition-colors duration-150 hover:border-black/[0.24] hover:bg-[#f5f5f7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111214]"
            >
              <Fingerprint className="h-4 w-4 text-[#6e6e73]" aria-hidden="true" />
              Sign in with passkey
            </button>
          </div>
        </div>

        {/* Real Mac + iPhone Product Hero Stage */}
        <div className="mx-auto mt-10 max-w-6xl px-4 sm:mt-14 sm:px-6">
          <div className="mb-4 flex items-center justify-center">
            <div
              role="group"
              aria-label="Preview appearance"
              className="inline-flex items-center gap-1 rounded-full border border-black/[0.08] bg-white/80 p-1 shadow-sm backdrop-blur-xl"
            >
              <button
                type="button"
                onClick={() => setHeroTheme('light')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${heroTheme === 'light'
                    ? 'bg-[#1d1d1f] text-white'
                    : 'text-[#424245] hover:text-[#1d1d1f]'
                  }`}
              >
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                Porcelain Light
              </button>
              <button
                type="button"
                onClick={() => setHeroTheme('dark')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${heroTheme === 'dark'
                    ? 'bg-[#1d1d1f] text-white'
                    : 'text-[#424245] hover:text-[#1d1d1f]'
                  }`}
              >
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                Obsidian Dark
              </button>
            </div>
          </div>

          <div className="relative mx-auto max-w-5xl">
            <img
              src={heroTheme === 'light' ? '/showcase/hero-terang.png' : '/showcase/hero-gelap.png'}
              alt="Aivory Mail running on Mac and iPhone showing Liquid Glass inbox, Mail Guard protection, and AI assistant."
              width={2560}
              height={1680}
              fetchPriority="high"
              decoding="async"
              className="mx-auto h-auto w-full select-none drop-shadow-[0_28px_70px_rgba(15,23,42,0.16)] transition-opacity duration-200"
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

          {/* Interactive Feature Switcher */}
          <div className="mt-8 overflow-hidden rounded-[28px] border border-black/[0.06] bg-[#f5f5f7] p-5 sm:p-8">
            <div className="flex flex-col gap-6 lg:grid lg:grid-cols-12 lg:items-center">
              <div className="space-y-2 lg:col-span-4">
                {SHOWCASE_TABS.map((tab) => {
                  const active = showcaseTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setShowcaseTab(tab.id)}
                      className={`w-full rounded-2xl p-4 text-left transition-all ${active
                          ? 'bg-white shadow-[0_8px_24px_-8px_rgba(15,23,42,0.12)] ring-1 ring-black/[0.06]'
                          : 'hover:bg-white/60'
                        }`}
                    >
                      <div className="flex items-center gap-2 text-sm font-semibold text-[#1d1d1f]">
                        {tab.id === 'desktop' && <Sparkles className="h-4 w-4 text-[#2563eb]" />}
                        {tab.id === 'mobile' && <Smartphone className="h-4 w-4 text-[#2563eb]" />}
                        {tab.id === 'guard' && <MailGuardBadgeIcon className="h-5 w-5 shrink-0" />}
                        {tab.id === 'passkey' && <Fingerprint className="h-4 w-4 text-[#0e8a92]" />}
                        <span>{tab.label}</span>
                      </div>
                      <p className="mt-1 text-xs font-medium text-[#424245]">{tab.caption}</p>
                      {active && (
                        <p className="mt-1.5 text-xs leading-relaxed text-[#6e6e73]">{tab.sub}</p>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-8">
                <div className="flex min-h-[320px] items-center justify-center overflow-hidden rounded-2xl bg-[#f5f5f7] p-2 sm:min-h-[420px]">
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
                  className="relative flex min-h-[230px] flex-col justify-between rounded-[28px] bg-[#f5f5f7] p-7 sm:p-8 lg:col-span-4"
                >
                  <div>
                    <Icon className="h-10 w-10" aria-hidden="true" />
                    <h3 className="mt-5 pr-6 text-[21px] font-normal leading-[1.24] tracking-[-0.02em] text-[#1d1d1f] sm:text-[23px]">
                      {card.before}
                      <span className={card.accentText}>{card.highlight}</span>
                      {card.after}
                    </h3>

                    {isExpanded && (
                      <p className="mt-3.5 pr-8 text-sm leading-relaxed text-[#6e6e73]">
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
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#e8e8ed] text-[#1d1d1f]/80 transition-[transform,background-color,color] duration-150 ease-out-expo active:scale-95 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#d2d2d7] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#1d1d1f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0066cc]"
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
