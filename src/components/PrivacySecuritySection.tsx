import { ChevronRight, Fingerprint, Layers, Shield } from 'lucide-react';
import { MIST_CARD, MIST_TONE } from '../lib/liquidGlass';

interface PrivacySecuritySectionProps {
  onOpenAuth: (mode: 'signin' | 'signup') => void;
}

const VALUE_CARDS = [
  {
    icon: Shield,
    title: 'Private by choice',
    tone: MIST_TONE.teal,
    body: 'Business mail on your own domain, never scanned for ads. The AI assistant reads a mailbox only after its owner allows it.',
    linkLabel: 'See pricing',
    href: '#pricing',
  },
  {
    icon: Fingerprint,
    title: 'Modern passkey sign-in',
    tone: MIST_TONE.peach,
    body: 'Sign in across Mac, iPhone, and desktop with Touch ID, Face ID, or a security key. Passwordless protection that keeps every business account safe.',
    linkLabel: 'Sign in with a passkey',
    action: 'signin' as const,
  },
  {
    icon: Layers,
    title: 'Effortless for every team',
    tone: MIST_TONE.indigo,
    body: 'Guided domain connection and instant account switching make it simple to run multiple brands, client domains, and departments in one place.',
    linkLabel: 'See guided domain setup',
    href: '#domain-transfer',
  },
];

export function PrivacySecuritySection({ onOpenAuth }: PrivacySecuritySectionProps) {
  return (
    <section id="privacy" className="bg-white pb-20 pt-10 sm:pb-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-[34px] font-semibold tracking-[-0.028em] leading-[1.08] text-[#1d1d1f] sm:text-[44px]">
          Privacy that works quietly for your business
        </h2>

        {/* Spotlight Tile: Spy-Pixel Shield (Image Generated with Google Flow) */}
        <article className={`mt-10 grid md:grid-cols-2 ${MIST_CARD} ${MIST_TONE.sky}`}>
          <div className="flex flex-col justify-center p-8 sm:p-12">
            <Shield className="h-9 w-9 stroke-[1.75] text-[#0e8a92]" aria-hidden="true" />
            <h3 className="mt-5 text-[24px] font-semibold leading-[1.16] tracking-[-0.024em] text-[#1d1d1f] sm:text-[30px]">
              Trackers stop at the door{' '}
              <span className="text-[#0e8a92]">Client trust stays intact</span>
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-[#424245] sm:text-[17px]">
              Hidden spy pixels, read receipts, and tracking links are blocked before an email ever
              opens—so your business conversations stay private and protected.
            </p>
          </div>
          <figure className="bg-[#ececef]">
            <img
              src="/visuals/privacy-glass-shield.jpg"
              alt="A curved frosted glass shield protecting a glowing envelope, with small dark tracker spheres stopped in front of it."
              width={1600}
              height={1194}
              loading="lazy"
              decoding="async"
              className="h-full min-h-[280px] w-full object-cover"
            />
          </figure>
        </article>

        {/* Exact Apple Editorial Value Cards ("Nilai-nilai kami memimpin perubahan.") */}
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {VALUE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.title}
                className={`flex flex-col justify-between p-8 sm:p-9 ${MIST_CARD} ${card.tone}`}
              >
                <div>
                  <Icon className="h-9 w-9 stroke-[1.75] text-[#1d1d1f]" aria-hidden="true" />
                  <h3 className="mt-5 text-[21px] font-bold leading-[1.2] tracking-[-0.02em] text-[#1d1d1f] sm:text-[23px]">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.52] text-[#424245] sm:text-[15px]">
                    {card.body}
                  </p>
                </div>

                <div className="mt-6">
                  {card.action ? (
                    <button
                      type="button"
                      onClick={() => onOpenAuth(card.action)}
                      className="inline-flex items-center gap-0.5 text-[14px] font-normal text-[#0066cc] [@media(hover:hover)_and_(pointer:fine)]:hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0066cc]"
                    >
                      {card.linkLabel}
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  ) : (
                    <a
                      href={card.href}
                      className="inline-flex items-center gap-0.5 text-[14px] font-normal text-[#0066cc] [@media(hover:hover)_and_(pointer:fine)]:hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0066cc]"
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
      </div>
    </section>
  );
}
