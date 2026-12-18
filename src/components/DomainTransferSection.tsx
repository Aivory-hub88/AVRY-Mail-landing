import { DnsShieldIcon, DomainGlobeIcon, TeamPlusIcon } from './AivoryMailIcons';
import { LiquidGlassActionButton } from './LiquidGlassButton';

interface DomainTransferSectionProps {
  onStartTransfer: () => void;
}

export function DomainTransferSection({ onStartTransfer }: DomainTransferSectionProps) {
  return (
    <section id="domain-transfer" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center justify-center gap-2 text-[17px] font-semibold tracking-[-0.012em] text-[#1d1d1f] sm:text-[19px]">
            <DomainGlobeIcon className="h-6 w-6 shrink-0" />
            <span>Switch to Aivory Mail</span>
          </div>
          <h2 className="mt-2 text-[36px] font-semibold tracking-[-0.03em] leading-[1.08] text-[#1d1d1f] sm:text-[52px]">
            Move your domain in minutes.
          </h2>
          <p className="mt-4 text-[17px] font-normal leading-[1.45] tracking-[-0.012em] text-[#6e6e73] sm:text-[19px]">
            Start immediately on <strong className="font-semibold text-[#1d1d1f]">@aivorymail.com</strong>, then move your own domain from Settings in three clean steps.
          </p>
        </div>

        {/* Apple Bento 3-Column Product Showcase (Real Assets, Zero Fake UI) */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          <article className="group relative isolate flex flex-col justify-between overflow-hidden rounded-[28px] bg-[#eef2f7]/80 pt-8 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.92),0_16px_38px_-18px_rgba(15,23,42,0.1)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#eef2f7] sm:pt-9">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-8 -z-10 bg-[radial-gradient(circle_at_20%_15%,rgba(59,130,246,0.18),transparent_60%),radial-gradient(circle_at_85%_85%,rgba(147,197,253,0.16),transparent_55%)]"
            />
            <div className="px-7 sm:px-8">
              <div className="flex items-center justify-between">
                <DomainGlobeIcon className="h-10 w-10" aria-hidden="true" />
                <span className="rounded-full bg-white/75 px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.06em] text-[#6e6e73] shadow-[inset_0_1px_0_rgba(255,255,255,0.95)]">
                  01
                </span>
              </div>
              <h3 className="mt-5 text-[24px] font-semibold tracking-[-0.022em] text-[#1d1d1f]">
                Start on @aivorymail.com, then add your domain.
              </h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#6e6e73]">
                Your workspace launches with @aivorymail.com first. Once active, connect Cloudflare, Namecheap, GoDaddy, or Google Workspace from Settings.
              </p>
            </div>
            <div className="mt-8 px-6">
              <img
                src="/showcase/hero-sign-in.png"
                alt="Aivory Mail guided sign-in and workspace setup"
                loading="lazy"
                decoding="async"
                className="h-52 w-full rounded-t-2xl object-cover object-top ring-1 ring-white/80 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.18)]"
              />
            </div>
          </article>

          <article className="group relative isolate flex flex-col justify-between overflow-hidden rounded-[28px] bg-[#eef2f7]/80 pt-8 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.92),0_16px_38px_-18px_rgba(15,23,42,0.1)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#eef2f7] sm:pt-9">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-8 -z-10 bg-[radial-gradient(circle_at_20%_15%,rgba(59,130,246,0.18),transparent_60%),radial-gradient(circle_at_85%_85%,rgba(147,197,253,0.16),transparent_55%)]"
            />
            <div className="px-7 sm:px-8">
              <div className="flex items-center justify-between">
                <DnsShieldIcon className="h-10 w-10" aria-hidden="true" />
                <span className="rounded-full bg-white/75 px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.06em] text-[#6e6e73] shadow-[inset_0_1px_0_rgba(255,255,255,0.95)]">
                  02
                </span>
              </div>
              <h3 className="mt-5 text-[24px] font-semibold tracking-[-0.022em] text-[#1d1d1f]">
                Approve once.
              </h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#6e6e73]">
                MX routing, SPF, DKIM, DMARC, and TLS are configured for you with zero downtime.
              </p>
            </div>
            <div className="mt-4 flex h-52 items-end justify-center px-6 pb-5">
              <svg
                viewBox="0 -60 512 580"
                aria-hidden="true"
                className="h-44 w-44 overflow-visible"
              >
                <defs>
                  <linearGradient id="dtBandLeft" x1="12" y1="60" x2="175" y2="290" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FFE47A" />
                    <stop offset="100%" stopColor="#F5B638" />
                  </linearGradient>
                  <linearGradient id="dtBandMid" x1="175" y1="0" x2="338" y2="325" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FF9429" />
                    <stop offset="100%" stopColor="#FF5E00" />
                  </linearGradient>
                  <linearGradient id="dtBandRight" x1="338" y1="60" x2="500" y2="290" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#F23B29" />
                    <stop offset="100%" stopColor="#C80815" />
                  </linearGradient>
                  <linearGradient id="dtLeftFold" x1="12" y1="180" x2="496" y2="504" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#706B78" />
                    <stop offset="100%" stopColor="#363846" />
                  </linearGradient>
                  <linearGradient id="dtBodyGrad" x1="160" y1="184" x2="496" y2="508" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#272C40" />
                    <stop offset="55%" stopColor="#131622" />
                    <stop offset="100%" stopColor="#090B12" />
                  </linearGradient>
                  <linearGradient id="dtAvatarGrad" x1="40" y1="90" x2="470" y2="430" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="100%" stopColor="#DCE3F5" />
                  </linearGradient>
                  <clipPath id="dtBodyClip">
                    <rect x="12" y="130" width="488" height="376" rx="48" ry="48" />
                  </clipPath>
                  <clipPath id="dtInside">
                    <path d="M12 178 A48 48 0 0 1 60 130 H452 A48 48 0 0 1 500 178 V220 L256 336 L12 220Z" />
                  </clipPath>
                  <clipPath id="dtFlapOpen">
                    <path d="M12 178 C12 158 20.67 142.67 38 132 L232 16 Q256 2 280 16 L474 132 C491.33 142.67 500 158 500 178 Z" />
                  </clipPath>
                </defs>
                <g clipPath="url(#dtInside)">
                  <rect x="0" y="0" width="176" height="350" fill="url(#dtBandLeft)" />
                  <rect x="176" y="0" width="160" height="350" fill="url(#dtBandMid)" />
                  <rect x="336" y="0" width="176" height="350" fill="url(#dtBandRight)" />
                </g>
                <g clipPath="url(#dtFlapOpen)">
                  <rect x="0" y="0" width="176" height="350" fill="url(#dtBandLeft)" />
                  <rect x="176" y="0" width="160" height="350" fill="url(#dtBandMid)" />
                  <rect x="336" y="0" width="176" height="350" fill="url(#dtBandRight)" />
                </g>
                <g
                  className="animate-[dtLetterFloat_3.4s_ease-in-out_infinite]"
                  style={{ filter: 'drop-shadow(0 8px 16px rgba(15,23,42,0.14))' }}
                >
                  <rect x="76" y="56" width="360" height="236" rx="16" fill="#ffffff" />
                  <rect x="110" y="88" width="116" height="16" rx="8" fill="#FF6D0F" />
                  <rect x="110" y="124" width="292" height="10" rx="5" fill="#D7D8DE" />
                  <rect x="110" y="150" width="262" height="10" rx="5" fill="#D7D8DE" />
                  <rect x="110" y="176" width="280" height="10" rx="5" fill="#D7D8DE" />
                </g>
                <g clipPath="url(#dtBodyClip)">
                  <path d="M 12 178 L 256 326 L 500 474 L 500 512 L 12 512 Z" fill="url(#dtLeftFold)" />
                  <path d="M 500 178 L 256 326 L 12 474 L 12 512 L 500 512 Z" fill="url(#dtBodyGrad)" />
                </g>
                <g transform="translate(274, 342) scale(4.25)">
                  <path d="M6.92904e-07 29.5566L12.8992 8.08315C16.818 1.63296 19.3488 0.0816498 29.309 0.0816498H40.7387V29.5566H34.8606V5.22547C23.9207 5.22547 21.798 4.00075 16.573 12.4921L6.53125 29.5566H0.0816416H6.92904e-07Z" fill="url(#dtAvatarGrad)" />
                  <path d="M15.8383 22.3715C12.6543 23.5146 10.3684 24.3311 6.36797 29.6382H6.92904e-07C4.00039 23.1064 6.04141 18.0442 17.1445 17.5543L34.8606 17.3094L15.8383 22.4532V22.3715Z" fill="url(#dtAvatarGrad)" />
                </g>
              </svg>
              <style>{`@keyframes dtLetterFloat { 0%, 100% { transform: translateY(18px); } 50% { transform: translateY(-6px); } }`}</style>
            </div>
          </article>

          <article className="group relative isolate flex flex-col justify-between overflow-hidden rounded-[28px] bg-[#eef2f7]/80 pt-8 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.92),0_16px_38px_-18px_rgba(15,23,42,0.1)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#eef2f7] sm:pt-9">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-8 -z-10 bg-[radial-gradient(circle_at_20%_15%,rgba(59,130,246,0.18),transparent_60%),radial-gradient(circle_at_85%_85%,rgba(147,197,253,0.16),transparent_55%)]"
            />
            <div className="px-7 sm:px-8">
              <div className="flex items-center justify-between">
                <TeamPlusIcon className="h-10 w-10" aria-hidden="true" />
                <span className="rounded-full bg-white/75 px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.06em] text-[#6e6e73] shadow-[inset_0_1px_0_rgba(255,255,255,0.95)]">
                  03
                </span>
              </div>
              <h3 className="mt-5 text-[24px] font-semibold tracking-[-0.022em] text-[#1d1d1f]">
                Open your inbox.
              </h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#6e6e73]">
                Your business mailboxes go live immediately with Mail Guard and passkey sign-in.
              </p>
            </div>
            <div className="mt-8 pl-6">
              <img
                src="/showcase/mac-inbox.png"
                alt="Aivory Mail desktop inbox ready for your team"
                loading="lazy"
                decoding="async"
                className="h-52 w-full rounded-tl-2xl object-cover object-left-top ring-1 ring-white/80 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.18)]"
              />
            </div>
          </article>
        </div>

        <div className="mt-10 flex justify-center">
          <LiquidGlassActionButton
            type="button"
            material="tinted"
            onClick={onStartTransfer}
            className="min-h-[46px] text-[15px]"
          >
            Switch to Aivory Mail
          </LiquidGlassActionButton>
        </div>
      </div>
    </section>
  );
}
