import { ArrowRight } from 'lucide-react';
import { DnsShieldIcon, DomainGlobeIcon, TeamPlusIcon } from './AivoryMailIcons';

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
          <article className="flex flex-col justify-between overflow-hidden rounded-[28px] bg-[#f5f5f7] pt-8 sm:pt-9">
            <div className="px-7 sm:px-8">
              <div className="flex items-center justify-between">
                <DomainGlobeIcon className="h-9 w-9" aria-hidden="true" />
                <span className="text-[12px] font-semibold tracking-[0.04em] text-[#6e6e73]">01</span>
              </div>
              <h3 className="mt-4 text-[24px] font-semibold tracking-[-0.022em] text-[#1d1d1f]">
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
                className="h-52 w-full rounded-t-2xl object-cover object-top shadow-[0_12px_32px_-12px_rgba(0,0,0,0.16)]"
              />
            </div>
          </article>

          <article className="flex flex-col justify-between overflow-hidden rounded-[28px] bg-[#f5f5f7] pt-8 sm:pt-9">
            <div className="px-7 sm:px-8">
              <div className="flex items-center justify-between">
                <DnsShieldIcon className="h-9 w-9" aria-hidden="true" />
                <span className="text-[12px] font-semibold tracking-[0.04em] text-[#6e6e73]">02</span>
              </div>
              <h3 className="mt-4 text-[24px] font-semibold tracking-[-0.022em] text-[#1d1d1f]">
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
                className="h-52 w-full rounded-t-2xl object-cover shadow-[0_12px_32px_-12px_rgba(0,0,0,0.16)]"
              />
            </div>
          </article>

          <article className="flex flex-col justify-between overflow-hidden rounded-[28px] bg-[#f5f5f7] pt-8 sm:pt-9">
            <div className="px-7 sm:px-8">
              <div className="flex items-center justify-between">
                <TeamPlusIcon className="h-9 w-9" aria-hidden="true" />
                <span className="text-[12px] font-semibold tracking-[0.04em] text-[#6e6e73]">03</span>
              </div>
              <h3 className="mt-4 text-[24px] font-semibold tracking-[-0.022em] text-[#1d1d1f]">
                Open your inbox.
              </h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#6e6e73]">
                15 business mailboxes go live immediately with Mail Guard and passkey sign-in.
              </p>
            </div>
            <div className="mt-8 pl-6">
              <img
                src="/showcase/mac-inbox.png"
                alt="Aivory Mail desktop inbox ready for your team"
                loading="lazy"
                decoding="async"
                className="h-52 w-full rounded-tl-2xl object-cover object-left-top shadow-[0_12px_32px_-12px_rgba(0,0,0,0.16)]"
              />
            </div>
          </article>
        </div>

        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={onStartTransfer}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#0071e3] px-7 py-3 text-[15px] font-medium text-white transition-all duration-150 hover:bg-[#0077ed] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071e3]"
          >
            Switch to Aivory Mail
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
