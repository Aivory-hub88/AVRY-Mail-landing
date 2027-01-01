import { ChevronRight } from 'lucide-react';
import { DnsShieldIcon, MailGuardBadgeIcon, PasskeyIcon, VaultLayersIcon } from './AivoryMailIcons';
import { HideMyEmailTile } from './HideMyEmailTile';
import { LiquidGlassActionButton, LiquidGlassButton } from './LiquidGlassButton';

interface PrivacySecuritySectionProps {
  onOpenAuth: (mode: 'signin' | 'signup') => void;
}

const VALUE_CARDS = [
  {
    icon: DnsShieldIcon,
    title: 'Zero-Access Encryption',
    lead: 'Sealed on disk. Unreadable without your key.',
    body: (
      <>
        Turn on <strong>per-mailbox zero-access encryption</strong> so stored message text and
        attachments lock to your key. Never scanned for ads, never fed to model training.
      </>
    ),
    linkLabel: 'See encryption details',
    href: '#pricing',
  },
  {
    icon: PasskeyIcon,
    title: 'Passkey Sign-In',
    lead: 'No password to phish or leak.',
    body: (
      <>
        Unlock your inbox with <strong>Touch ID, Face ID, or a hardware security key</strong> across
        Mac, iPhone, and web. Faster than typing a password, resistant to phishing by design.
      </>
    ),
    linkLabel: 'Sign in with a passkey',
    action: 'signin' as const,
  },
  {
    icon: VaultLayersIcon,
    title: 'Built for Teams',
    lead: 'One flat plan. No per-seat tax.',
    body: (
      <>
        Create mailboxes for <strong>people, departments, and AI agents</strong> under one admin
        panel. Start on <strong>@aivorymail.com</strong> and move your own domain whenever ready.
      </>
    ),
    linkLabel: 'See guided domain setup',
    href: '#domain-transfer',
  },
];

export function PrivacySecuritySection({ onOpenAuth }: PrivacySecuritySectionProps) {
  return (
    <section id="privacy" className="bg-white pb-20 pt-10 sm:pb-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-[17px] font-semibold tracking-[-0.012em] text-[#1d1d1f] sm:text-[19px]">
            <MailGuardBadgeIcon className="h-6 w-6 shrink-0" />
            <span>Aivory Mail Guard</span>
          </div>
          <h2 className="mt-2 text-[36px] font-semibold tracking-[-0.03em] leading-[1.08] text-[#1d1d1f] sm:text-[50px]">
            Your inbox. Your data. Your control.
          </h2>
        </div>

        {/* Hero Mail Guard Tile: Real iPhone Mail Guard Render */}
        <article className="mt-10 grid items-center overflow-hidden rounded-[28px] bg-[#f8fafc] md:grid-cols-12">
          <div className="flex flex-col justify-center p-8 sm:p-12 md:col-span-6">
            <h3 className="text-[28px] font-semibold leading-[1.12] tracking-[-0.025em] text-[#0f172a] sm:text-[36px]">
              Threats stopped before they reach your inbox.
            </h3>
            <p className="mt-4 text-[15.5px] leading-[1.65] text-[#475569] sm:text-[16.5px]">
              Every incoming message is inspected in <strong className="font-semibold text-[#0f172a]">Rust</strong> for{' '}
              <strong className="font-semibold text-[#0f172a]">SPF, DKIM, and DMARC</strong> alignment,{' '}
              <strong className="font-semibold text-[#0f172a]">phishing links</strong>, and hidden{' '}
              <strong className="font-semibold text-[#0f172a]">spy trackers</strong>. Dangerous attachments go straight into{' '}
              <strong className="font-semibold text-[#0f172a]">malware quarantine</strong> before anyone can click them.
            </p>
            <div className="mt-7">
              <LiquidGlassButton
                material="clear"
                onClick={() =>
                  document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                <span>Get Mail Guard protection</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </LiquidGlassButton>
            </div>
          </div>
          <figure className="flex items-center justify-center px-6 pt-8 sm:px-10 sm:pt-10 md:col-span-6">
            <img
              src="/showcase/ios-baca-email.png"
              alt="Aivory Mail on iPhone showing the Mail Guard verification badge on an open message."
              loading="lazy"
              decoding="async"
              className="max-h-[440px] w-auto object-contain drop-shadow-[0_24px_48px_rgba(15,23,42,0.14)]"
            />
          </figure>
        </article>

        <HideMyEmailTile />

        {/* Value Cards */}
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {VALUE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.title}
                className="flex flex-col justify-between rounded-[24px] bg-[#f8fafc] p-7 transition-colors duration-200 hover:bg-[#f1f5f9] sm:p-8"
              >
                <div>
                  <Icon className="h-10 w-10" aria-hidden="true" />
                  <h3 className="mt-5 text-[20px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#0f172a]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] font-semibold leading-[1.4] text-[#0f172a]">
                    {card.lead}
                  </p>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#475569] [&_strong]:font-semibold [&_strong]:text-[#0f172a]">
                    {card.body}
                  </p>
                </div>

                <div className="mt-6">
                  {card.action ? (
                    <button
                      type="button"
                      onClick={() => onOpenAuth(card.action)}
                      className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#0071e3] transition-opacity hover:opacity-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0071e3]"
                    >
                      {card.linkLabel}
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  ) : (
                    <a
                      href={card.href}
                      className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#0071e3] transition-opacity hover:opacity-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0071e3]"
                    >
                      {card.linkLabel}
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Cross-Device Dark Apple Band: Mac, iPhone, and Web */}
        <div className="relative isolate mt-6 overflow-hidden rounded-[32px] bg-[#111214] p-8 text-white shadow-[0_24px_60px_-20px_rgba(17,18,20,0.45)] sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-16 -z-10 bg-[radial-gradient(circle_at_75%_30%,rgba(59,130,246,0.22),transparent_55%),radial-gradient(circle_at_20%_80%,rgba(168,85,247,0.14),transparent_55%)] blur-2xl"
          />
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <img
                  src="/showcase/ikon-mac.svg"
                  alt="Aivory Mail for Mac"
                  width={44}
                  height={44}
                  className="h-11 w-11 rounded-xl shadow-md"
                />
                <img
                  src="/showcase/ikon-ios.svg"
                  alt="Aivory Mail for iPhone"
                  width={44}
                  height={44}
                  className="h-11 w-11 rounded-xl shadow-md"
                />
              </div>
              <h3 className="mt-5 text-[28px] font-semibold leading-[1.14] tracking-[-0.025em] sm:text-[34px]">
                Seamless on Mac, iPhone, and the web.
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-white/70">
                Switch between Porcelain Light and Obsidian Dark effortlessly. Your shortcuts,
                signatures, Mail Guard protection, and AI assistant stay in sync across every
                device.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <LiquidGlassActionButton
                  material="tinted"
                  onClick={() =>
                    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })
                  }
                >
                  Get started
                </LiquidGlassActionButton>
                <LiquidGlassButton
                  onClick={() => onOpenAuth('signin')}
                  material="dark"
                  className="!bg-white/[0.10] !border-white/25 hover:!bg-white/[0.18]"
                >
                  Open Webmail
                </LiquidGlassButton>
              </div>
            </div>

            <div className="grid items-end gap-4 sm:grid-cols-12 lg:col-span-7">
              <img
                src="/showcase/mac-inbox-gelap.png"
                alt="Aivory Mail Obsidian Dark on Mac"
                loading="lazy"
                className="w-full rounded-xl object-contain shadow-2xl sm:col-span-8"
              />
              <img
                src="/showcase/ios-inbox-gelap.png"
                alt="Aivory Mail Obsidian Dark on iPhone"
                loading="lazy"
                className="mx-auto max-h-[260px] w-auto object-contain shadow-2xl sm:col-span-4"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
