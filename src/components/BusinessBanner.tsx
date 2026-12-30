import { Lock, Paperclip, Users } from 'lucide-react';
import { AivoryMailLogo } from './AivoryMailLogo';
import { LiquidGlassActionButton } from './LiquidGlassButton';

/** Clear glass over a photo: thin veil, strong blur, bright rim and a top sheen. */
const GLASS =
  'border border-white/60 bg-[linear-gradient(150deg,rgba(255,255,255,0.55),rgba(255,255,255,0.20)_55%,rgba(255,255,255,0.38))] backdrop-blur-[18px] backdrop-saturate-[190%] ' +
  'shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),inset_0_-1px_1px_rgba(255,255,255,0.45),inset_0_0_18px_rgba(255,255,255,0.28),0_22px_48px_-18px_rgba(15,35,60,0.45)]';

/** Closing call to buy, just above the footer. Every claim here must hold:
 *  mail is stored in Singapore, encryption is turned on per mailbox. */
export function BusinessBanner({ onBuy }: { onBuy: () => void }) {
  return (
    <section aria-labelledby="business-banner-title" className="bg-white pb-20 sm:pb-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative isolate grid items-center gap-10 overflow-hidden rounded-[32px] bg-[#111214] p-6 text-white shadow-[0_24px_60px_-20px_rgba(17,18,20,0.45)] sm:p-10 lg:grid-cols-2 lg:gap-14 lg:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-16 -z-10 bg-[radial-gradient(circle_at_75%_30%,rgba(59,130,246,0.22),transparent_55%),radial-gradient(circle_at_20%_80%,rgba(168,85,247,0.14),transparent_55%)] blur-2xl"
          />
          <div aria-hidden="true" className="relative mx-auto w-full max-w-md">
            <div className="aspect-[4/3.4] overflow-hidden rounded-[22px] bg-[url('/visuals/mail-mist.jpg')] bg-cover bg-center" />

            <div className={`absolute left-4 right-10 top-[18%] rounded-[24px] p-4 text-[#1d1d1f] sm:right-20 ${GLASS}`}>
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/70 bg-white/55 text-[13px] font-semibold text-[#0062c4] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">EC</span>
                <div className="min-w-0">
                  <div className="truncate text-[13px] font-semibold">Emma Carter</div>
                  <div className="truncate text-[12px] text-[#1d1d1f]/60">emma@yourcompany.com</div>
                </div>
              </div>
              <p className="mt-3 text-[13px] leading-relaxed">Here is the quarterly report. Let me know what you think.</p>
              <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-white/60 bg-white/45 px-3 py-1 text-[12px] shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]">
                <Paperclip className="h-3.5 w-3.5" /> Q1-report.pdf
              </div>
            </div>

            <div className={`absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full py-2 pl-2 pr-4 text-[13px] font-medium text-[#1d1d1f] ${GLASS}`}>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0071e3]/90 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.45)]">
                <Lock className="h-3.5 w-3.5" />
              </span>
              Encryption on
            </div>
          </div>

          <div>
            <AivoryMailLogo size="md" className="[&_img:last-child]:brightness-0 [&_img:last-child]:invert" />
            <h2 id="business-banner-title" className="mt-5 text-[34px] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[42px]">
              The future of business communication starts here.
            </h2>
            <p className="mt-4 max-w-md text-[16px] leading-relaxed text-white/70 sm:text-[17px]">
              Private communication. Intelligent capabilities. AI-ready infrastructure. Make your
              inbox ready for what&apos;s next.
            </p>
            <div className="mt-7">
              <LiquidGlassActionButton material="tinted" onClick={onBuy} className="min-h-[44px] text-[14px]">
                Get Aivory Mail
              </LiquidGlassActionButton>
            </div>
            <ul className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-[14px] text-white/70">
              <li className="inline-flex items-center gap-2"><Users className="h-4 w-4" aria-hidden="true" /> 5, 10, or 15 addresses · Early Access from $15/yr</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
