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
            No raw DNS tables. No lost messages. Connect your domain and team mailboxes in three clean steps.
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
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_4px_12px_rgba(15,23,42,0.06)]">
                  <DomainGlobeIcon className="h-6 w-6" aria-hidden="true" />
                </div>
                <span className="rounded-full bg-white/75 px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.06em] text-[#6e6e73] shadow-[inset_0_1px_0_rgba(255,255,255,0.95)]">
                  01
                </span>
              </div>
              <h3 className="mt-5 text-[24px] font-semibold tracking-[-0.022em] text-[#1d1d1f]">
                Connect your domain.
              </h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#6e6e73]">
                We detect Cloudflare, Namecheap, GoDaddy, or Google Workspace automatically.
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
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_4px_12px_rgba(15,23,42,0.06)]">
                  <DnsShieldIcon className="h-6 w-6" aria-hidden="true" />
                </div>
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
            <div className="mt-8 px-6">
              <video
                src="/showcase/amplop.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="h-52 w-full rounded-t-2xl object-cover ring-1 ring-white/80 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.18)]"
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
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_4px_12px_rgba(15,23,42,0.06)]">
                  <TeamPlusIcon className="h-6 w-6" aria-hidden="true" />
                </div>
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
