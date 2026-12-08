import { ChevronRight } from 'lucide-react';
import { DnsShieldIcon, MailGuardBadgeIcon, PasskeyIcon, VaultLayersIcon } from './AivoryMailIcons';

interface PrivacySecuritySectionProps {
  onOpenAuth: (mode: 'signin' | 'signup') => void;
}

const VALUE_CARDS = [
  {
    icon: DnsShieldIcon,
    title: 'Zero-access PGP encryption',
    body: 'New mail and attachments are sealed to your mailbox public key before hitting disk—never scanned for ads or outside AI training.',
    linkLabel: 'Explore encryption architecture',
    href: '#pricing',
  },
  {
    icon: PasskeyIcon,
    title: 'Modern passkey sign-in',
    body: 'Sign in across Mac, iPhone, and desktop with Touch ID, Face ID, or a security key. Passwordless protection that keeps every business account safe.',
    linkLabel: 'Sign in with a passkey',
    action: 'signin' as const,
  },
  {
    icon: VaultLayersIcon,
    title: 'Effortless for every team',
    body: 'Guided domain connection and instant account switching make it simple to run multiple brands, client domains, and departments in one place.',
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
            Protection that works quietly before you ever click.
          </h2>
        </div>

        {/* Hero Apple Product Tile: Real iPhone Mail Guard Render */}
        <article className="mt-10 grid items-center overflow-hidden rounded-[28px] bg-[#f5f5f7] md:grid-cols-12">
          <div className="flex flex-col justify-center p-8 sm:p-12 md:col-span-6">
            <h3 className="text-[28px] font-semibold leading-[1.12] tracking-[-0.025em] text-[#1d1d1f] sm:text-[36px]">
              No trackers. No phishing. No malware.
            </h3>
            <p className="mt-4 text-[16px] leading-relaxed text-[#6e6e73] sm:text-[17px]">
              Every incoming email is inspected in Rust for SPF, DKIM, and DMARC alignment,
              deceptive links, dangerous attachments, and hidden tracking pixels—before it ever
              reaches your screen.
            </p>
            <div className="mt-6">
              <a
                href="#pricing"
                className="inline-flex items-center gap-1 text-[16px] font-medium text-[#0071e3] hover:underline"
              >
                Get Mail Guard protection
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </a>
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
                className="flex flex-col justify-between rounded-[28px] bg-[#f5f5f7] p-8 sm:p-9"
              >
                <div>
                  <Icon className="h-10 w-10" aria-hidden="true" />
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
                      className="inline-flex items-center gap-0.5 text-[14px] font-medium text-[#0071e3] [@media(hover:hover)_and_(pointer:fine)]:hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0071e3]"
                    >
                      {card.linkLabel}
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  ) : (
                    <a
                      href={card.href}
                      className="inline-flex items-center gap-0.5 text-[14px] font-medium text-[#0071e3] [@media(hover:hover)_and_(pointer:fine)]:hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0071e3]"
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
        <div className="mt-6 overflow-hidden rounded-[28px] bg-[#000000] p-8 text-white sm:p-12">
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
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#pricing"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-[13px] font-medium text-[#111214] transition hover:bg-white/90"
                >
                  Get started — $15/yr
                  <ChevronRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => onOpenAuth('signin')}
                  className="inline-flex items-center rounded-full border border-white/25 px-5 py-2.5 text-[13px] font-medium text-white transition hover:bg-white/10"
                >
                  Open Webmail
                </button>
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
