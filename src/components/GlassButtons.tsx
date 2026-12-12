import { ArrowRight } from 'lucide-react';

/** The pair of buttons used on the dark panels. */
const BASE =
  'inline-flex h-[54px] items-center rounded-full border text-[15px] tracking-[-0.01em] text-white backdrop-blur-xl transition-[transform,box-shadow,background-color] duration-200 ease-out active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';

const PRIMARY =
  'border-white/25 bg-[linear-gradient(180deg,rgba(255,255,255,0.22),rgba(255,255,255,0.07)_55%,rgba(255,255,255,0.14))] shadow-[inset_0_1px_1px_rgba(255,255,255,0.65),inset_0_-1px_1px_rgba(255,255,255,0.25),inset_10px_0_18px_-10px_rgba(255,170,120,0.55),inset_-10px_0_18px_-10px_rgba(120,190,255,0.55),0_18px_40px_-18px_rgba(120,170,255,0.55)] hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.85),inset_0_-1px_1px_rgba(255,255,255,0.4),inset_14px_0_22px_-10px_rgba(255,170,120,0.75),inset_-14px_0_22px_-10px_rgba(120,190,255,0.75),0_22px_48px_-18px_rgba(120,170,255,0.75)]';

export function GlassBuyButton({ label, onClick, href }: { label: string; onClick?: () => void; href?: string }) {
  const className = `group gap-3 py-1.5 pl-6 pr-1.5 font-semibold ${BASE} ${PRIMARY}`;
  const content = (
    <>
      <span>{label}</span>
      <span className="font-medium text-white/60">$15/yr</span>
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#111214] shadow-[0_4px_12px_rgba(0,0,0,0.3)]">
        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
      </span>
    </>
  );
  return href ? (
    <a href={href} className={className}>{content}</a>
  ) : (
    <button type="button" onClick={onClick} className={className}>{content}</button>
  );
}

export function GlassSecondaryButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`border-white/15 bg-white/[0.06] px-6 font-medium shadow-[inset_0_1px_1px_rgba(255,255,255,0.35)] hover:bg-white/[0.12] ${BASE}`}
    >
      {label}
    </button>
  );
}
