/**
 * Apple.com & macOS Sequoia Light Frosted Liquid Glass presets using pure
 * Tailwind utility classes (zero vanilla CSS, restrained monochrome palette).
 */

export const APPLE_NAV_GLASS =
  'bg-white/80 backdrop-blur-2xl backdrop-saturate-[180%]';

export const LIQUID_GLASS_WINDOW =
  'bg-white/65 backdrop-blur-2xl backdrop-saturate-[190%] border border-white/85 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.14),inset_0_1px_0_0_rgba(255,255,255,0.95)]';

export const LIQUID_GLASS_CARD =
  'bg-white/80 backdrop-blur-2xl backdrop-saturate-[180%] border border-black/[0.06] shadow-[0_12px_36px_-12px_rgba(0,0,0,0.05),inset_0_1px_0_0_rgba(255,255,255,0.9)]';

export const LIQUID_GLASS_SUBTLE =
  'bg-white/60 backdrop-blur-xl backdrop-saturate-150 border border-white/80 shadow-[0_4px_16px_rgba(0,0,0,0.03),inset_0_1px_0_rgba(255,255,255,0.85)]';

export const APPLE_DARK_PILL_BTN =
  'border border-white/20 bg-[#1d1d1f]/90 text-white backdrop-blur-2xl backdrop-saturate-[180%] shadow-[0_12px_28px_-10px_rgba(17,18,20,0.45),inset_0_1px_0_rgba(255,255,255,0.26)] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02] active:scale-[0.97] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-black';

export const APPLE_GLASS_PILL_BTN =
  'bg-white/65 backdrop-blur-2xl backdrop-saturate-[200%] border border-white/85 text-[#1d1d1f] shadow-[0_8px_24px_-10px_rgba(15,23,42,0.14),inset_0_1px_0_rgba(255,255,255,0.95)] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02] active:scale-[0.97] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-white/85 [@media(hover:hover)_and_(pointer:fine)]:hover:border-white';

/**
 * Frosted "mist" card, same recipe as the Aether cards on aivory.uk: a heavily
 * blurred landscape (::before) under a white veil (::after). Pick a MIST_TONE
 * per card so neighbours sample different parts of the photo.
 */
export const MIST_CARD =
  'relative isolate overflow-clip rounded-[30px] border border-white/65 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_20px_44px_-24px_rgba(15,23,42,0.18)] ' +
  "before:pointer-events-none before:absolute before:-inset-24 before:-z-[2] before:bg-[url('/visuals/mail-mist-snow.jpg')] before:bg-cover before:bg-no-repeat before:blur-[48px] before:brightness-[1.04] before:saturate-[1.45] before:content-[''] " +
  "after:pointer-events-none after:absolute after:inset-0 after:-z-[1] after:rounded-[inherit] after:bg-[linear-gradient(160deg,rgba(255,255,255,0.54),rgba(255,255,255,0.34))] after:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.72)] after:content-['']";

export const MIST_TONE = {
  teal: 'before:bg-[position:14%_52%]',
  peach: 'before:bg-[position:44%_58%]',
  indigo: 'before:bg-[position:72%_50%]',
  sky: 'before:bg-[position:30%_44%]',
} as const;

/** Frosted white sheet that sits on top of a MIST_CARD. */
export const MIST_SHEET =
  'border border-white/70 bg-[linear-gradient(160deg,rgba(255,255,255,0.55),rgba(255,255,255,0.32))] backdrop-blur-[40px] backdrop-saturate-[175%] shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_16px_40px_-18px_rgba(20,30,60,0.16)]';
