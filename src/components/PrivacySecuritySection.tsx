import { ChevronRight } from 'lucide-react';
import { DnsShieldIcon, MailGuardBadgeIcon, PasskeyIcon, VaultLayersIcon } from './AivoryMailIcons';
import { LiquidGlassActionButton, LiquidGlassButton } from './LiquidGlassButton';

interface PrivacySecuritySectionProps {
  onOpenAuth: (mode: 'signin' | 'signup') => void;
}

const VALUE_CARDS = [
  {
    icon: DnsShieldIcon,
    glow: 'bg-[radial-gradient(circle_at_15%_15%,rgba(16,185,129,0.18),transparent_60%),radial-gradient(circle_at_85%_85%,rgba(52,211,153,0.12),transparent_55%)]',
    title: 'Private Communication',
    body: 'Privacy-focused architecture with zero-access PGP encryption. New mail is sealed to your key before hitting disk, never scanned for ads or training.',
    linkLabel: 'Explore encryption architecture',
    href: '#pricing',
  },
  {
    icon: PasskeyIcon,
    glow: 'bg-[radial-gradient(circle_at_15%_15%,rgba(99,102,241,0.18),transparent_60%),radial-gradient(circle_at_85%_85%,rgba(129,140,248,0.14),transparent_55%)]',
    title: 'Passkey Authentication',
    body: 'A more secure and convenient way to access your account across Mac, iPhone, and desktop using Touch ID, Face ID, or a hardware security key.',
    linkLabel: 'Sign in with a passkey',
    action: 'signin' as const,
  },
  {
    icon: VaultLayersIcon,
    glow: 'bg-[radial-gradient(circle_at_15%_15%,rgba(59,130,246,0.18),transparent_60%),radial-gradient(circle_at_85%_85%,rgba(147,197,253,0.14),transparent_55%)]',
    title: 'Built for Teams',
    body: 'One team. Multiple inboxes. Create mailboxes for people, departments, and AI agents with centralized administration and zero per-seat tax.',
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

        {/* Hero Apple Product Tile: Real iPhone Mail Guard Render */}
        <article className="relative isolate mt-10 grid items-center overflow-hidden rounded-[32px] bg-[#eef2f7]/85 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.92),0_20px_50px_-24px_rgba(15,23,42,0.12)] md:grid-cols-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-12 -z-10 bg-[radial-gradient(circle_at_78%_42%,rgba(59,130,246,0.18),transparent_55%),radial-gradient(circle_at_18%_85%,rgba(16,185,129,0.12),transparent_55%)] blur-2xl"
          />
          <div className="flex flex-col justify-center p-8 sm:p-12 md:col-span-6">
            <h3 className="text-[28px] font-semibold leading-[1.12] tracking-[-0.025em] text-[#1d1d1f] sm:text-[36px]">
              Your business communication deserves more than a password.
            </h3>
            <p className="mt-4 text-[16px] leading-relaxed text-[#6e6e73] sm:text-[17px]">
              Every incoming email is inspected in Rust for SPF, DKIM, and DMARC authentication,
              suspicious links, tracking pixels, and potentially malicious attachments before it
              ever reaches your screen.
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
              className="max-h-[440px] w-auto object-contain drop-shadow-[0_24px_48px_rgba(15,23,42,0.16)]"
            />
          </figure>
        </article>

        {/* Value Cards */}
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {VALUE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.title}
                className="group relative isolate flex flex-col justify-between overflow-hidden rounded-[28px] bg-[#eef2f7]/80 p-8 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.92),0_12px_32px_-16px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#eef2f7] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.96),0_18px_36px_-16px_rgba(15,23,42,0.12)] sm:p-9"
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -inset-8 -z-10 opacity-90 transition-opacity duration-300 group-hover:opacity-100 ${card.glow}`}
                />
                <div>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_4px_12px_rgba(15,23,42,0.06)]">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-[21px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#1d1d1f] sm:text-[23px]">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.52] text-[#6e6e73] sm:text-[15px]">
                    {card.body}
                  </p>
                </div>

                <div className="mt-6">
                  {card.action ? (
                    <button
                      type="button"
                      onClick={() => onOpenAuth(card.action)}
                      className="inline-flex items-center gap-1 rounded-full bg-white/75 px-3.5 py-1.5 text-[13px] font-medium text-[#0071e3] backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_2px_8px_rgba(15,23,42,0.05)] transition-all duration-150 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0071e3]"
                    >
                      {card.linkLabel}
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  ) : (
                    <a
                      href={card.href}
                      className="inline-flex items-center gap-1 rounded-full bg-white/75 px-3.5 py-1.5 text-[13px] font-medium text-[#0071e3] backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_2px_8px_rgba(15,23,42,0.05)] transition-all duration-150 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0071e3]"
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
