import { type SVGProps, useId } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

/**
 * Soft, rounded-organic, multi-stop gradient SVG icons matching Aivory's
 * visual language (inspired by modern Workspace/Apple soft-gradient glyphs).
 */

export function MailboxesIcon({ className = 'h-9 w-9', ...props }: IconProps) {
  const id = useId();
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true" {...props}>
      <defs>
        <linearGradient id={`${id}-back`} x1="10" y1="4" x2="30" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D4EBFF" />
          <stop offset="100%" stopColor="#99BAFF" />
        </linearGradient>
        <linearGradient id={`${id}-main`} x1="5" y1="8" x2="35" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9B8CFF" />
          <stop offset="52%" stopColor="#4F8BFF" />
          <stop offset="100%" stopColor="#286CFF" />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="0.25" cy="0.2" r="0.75">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="9" y="5" width="22" height="10" rx="4.5" fill={`url(#${id}-back)`} />
      <rect x="4" y="9" width="32" height="26" rx="8.5" fill={`url(#${id}-main)`} />
      <rect x="4" y="9" width="32" height="26" rx="8.5" fill={`url(#${id}-glow)`} />
      <path
        d="M9.5 15.5L18.4 21.8C19.36 22.48 20.64 22.48 21.6 21.8L30.5 15.5"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.95"
      />
    </svg>
  );
}

export function AiSparkleIcon({ className = 'h-10 w-10' }: { className?: string }) {
  return (
    <img
      src="/visuals/aivory-app-icon.png"
      alt=""
      aria-hidden="true"
      className={`${className} rounded-[22%] object-contain`}
    />
  );
}

export function AgentNodeIcon({ className = 'h-9 w-9', ...props }: IconProps) {
  const id = useId();
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true" {...props}>
      <defs>
        <linearGradient id={`${id}-base`} x1="5" y1="6" x2="35" y2="35" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5BE2C9" />
          <stop offset="50%" stopColor="#14B8A6" />
          <stop offset="100%" stopColor="#0E7C94" />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="0.28" cy="0.22" r="0.65">
          <stop offset="0%" stopColor="#D6FFF6" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#D6FFF6" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="5" y="5" width="30" height="30" rx="9" fill={`url(#${id}-base)`} />
      <rect x="5" y="5" width="30" height="30" rx="9" fill={`url(#${id}-glow)`} />
      <circle cx="14.5" cy="14.5" r="2.6" fill="#FFFFFF" fillOpacity="0.95" />
      <circle cx="25.5" cy="14.5" r="2.6" fill="#FFFFFF" fillOpacity="0.72" />
      <circle cx="20" cy="25.5" r="3" fill="#FFFFFF" fillOpacity="0.95" />
      <path
        d="M15.8 16.5L18.9 23.2M24.2 16.5L21.1 23.2"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeOpacity="0.82"
      />
    </svg>
  );
}

export function DomainGlobeIcon({ className = 'h-9 w-9', ...props }: IconProps) {
  const id = useId();
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true" {...props}>
      <defs>
        <linearGradient id={`${id}-orb`} x1="6" y1="5" x2="34" y2="35" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#94A8FF" />
          <stop offset="55%" stopColor="#5B7BFF" />
          <stop offset="100%" stopColor="#3B56E8" />
        </linearGradient>
        <radialGradient id={`${id}-shine`} cx="0.3" cy="0.25" r="0.65">
          <stop offset="0%" stopColor="#E6EEFF" stopOpacity="0.58" />
          <stop offset="100%" stopColor="#E6EEFF" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="20" cy="20" r="15.5" fill={`url(#${id}-orb)`} />
      <circle cx="20" cy="20" r="15.5" fill={`url(#${id}-shine)`} />
      <ellipse cx="20" cy="20" rx="7.2" ry="15" stroke="#FFFFFF" strokeWidth="1.9" strokeOpacity="0.82" />
      <path d="M5.5 20H34.5" stroke="#FFFFFF" strokeWidth="1.9" strokeOpacity="0.82" />
      <path d="M8.5 13.5H31.5M8.5 26.5H31.5" stroke="#FFFFFF" strokeWidth="1.5" strokeOpacity="0.55" />
    </svg>
  );
}

export function DnsShieldIcon({ className = 'h-9 w-9', ...props }: IconProps) {
  const id = useId();
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true" {...props}>
      <defs>
        <linearGradient id={`${id}-sh`} x1="7" y1="4" x2="33" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4CE08A" />
          <stop offset="52%" stopColor="#1DB974" />
          <stop offset="100%" stopColor="#0E8F6B" />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="0.28" cy="0.22" r="0.7">
          <stop offset="0%" stopColor="#E1FFEF" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#E1FFEF" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path
        d="M20 4.2L32.8 8.9C33.5 9.16 34 9.83 34 10.6V19.6C34 27.6 28.4 33.4 20.6 35.8C20.21 35.92 19.79 35.92 19.4 35.8C11.6 33.4 6 27.6 6 19.6V10.6C6 9.83 6.5 9.16 7.2 8.9L20 4.2Z"
        fill={`url(#${id}-sh)`}
      />
      <path
        d="M20 4.2L32.8 8.9C33.5 9.16 34 9.83 34 10.6V19.6C34 27.6 28.4 33.4 20.6 35.8C20.21 35.92 19.79 35.92 19.4 35.8C11.6 33.4 6 27.6 6 19.6V10.6C6 9.83 6.5 9.16 7.2 8.9L20 4.2Z"
        fill={`url(#${id}-glow)`}
      />
      <path
        d="M14.2 20.4L18.2 24.4L26.2 16.2"
        stroke="#FFFFFF"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TeamPlusIcon({ className = 'h-9 w-9', ...props }: IconProps) {
  const id = useId();
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true" {...props}>
      <defs>
        <linearGradient id={`${id}-warm`} x1="5" y1="6" x2="35" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFE14D" />
          <stop offset="55%" stopColor="#FFB02E" />
          <stop offset="100%" stopColor="#F5801D" />
        </linearGradient>
        <radialGradient id={`${id}-peach`} cx="0.72" cy="0.62" r="0.52">
          <stop offset="0%" stopColor="#FFD2E2" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#FFD2E2" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="5" y="7" width="30" height="26" rx="8.5" fill={`url(#${id}-warm)`} />
      <rect x="5" y="7" width="30" height="26" rx="8.5" fill={`url(#${id}-peach)`} />
      <path
        d="M20 14.5V25.5M14.5 20H25.5"
        stroke="#FFFFFF"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PasskeyIcon({ className = 'h-9 w-9', ...props }: IconProps) {
  const id = useId();
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true" {...props}>
      <defs>
        <linearGradient id={`${id}-pk`} x1="5" y1="5" x2="35" y2="35" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#869BFF" />
          <stop offset="52%" stopColor="#5865F2" />
          <stop offset="100%" stopColor="#3B42D6" />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="0.28" cy="0.22" r="0.65">
          <stop offset="0%" stopColor="#ECEEFF" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#ECEEFF" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="5" y="5" width="30" height="30" rx="9" fill={`url(#${id}-pk)`} />
      <rect x="5" y="5" width="30" height="30" rx="9" fill={`url(#${id}-glow)`} />
      <circle cx="20" cy="17.2" r="4.2" stroke="#FFFFFF" strokeWidth="2.3" />
      <path
        d="M12.5 28.2C13.6 24.8 16.5 23 20 23C23.5 23 26.4 24.8 27.5 28.2"
        stroke="#FFFFFF"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function VaultLayersIcon({ className = 'h-9 w-9', ...props }: IconProps) {
  const id = useId();
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true" {...props}>
      <defs>
        <linearGradient id={`${id}-doc`} x1="8" y1="4" x2="32" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4299FF" />
          <stop offset="65%" stopColor="#5C7BFF" />
          <stop offset="100%" stopColor="#8E8BFF" />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="0.55" cy="0.85" r="0.6">
          <stop offset="0%" stopColor="#D7C8FF" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#D7C8FF" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path
        d="M11 4.5H23.5L32 13V31.5C32 33.7 30.2 35.5 28 35.5H11C8.8 35.5 7 33.7 7 31.5V8.5C7 6.3 8.8 4.5 11 4.5Z"
        fill={`url(#${id}-doc)`}
      />
      <path
        d="M11 4.5H23.5L32 13V31.5C32 33.7 30.2 35.5 28 35.5H11C8.8 35.5 7 33.7 7 31.5V8.5C7 6.3 8.8 4.5 11 4.5Z"
        fill={`url(#${id}-glow)`}
      />
      <path d="M23.5 4.5V10.5C23.5 11.88 24.62 13 26 13H32L23.5 4.5Z" fill="#B6DCFF" fillOpacity="0.9" />
      <path d="M13 22H26M13 27H21" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" />
    </svg>
  );
}

export function MailGuardBadgeIcon({ className = 'h-5 w-5', ...props }: IconProps) {
  const id = useId();
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true" {...props}>
      <defs>
        <linearGradient id={`${id}-shield`} x1="8" y1="4" x2="32" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="55%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="0.3" cy="0.2" r="0.7">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path
        d="M20 4.5L32.5 9.2V18.8C32.5 26.8 27.1 32.9 20 35.5C12.9 32.9 7.5 26.8 7.5 18.8V9.2L20 4.5Z"
        fill={`url(#${id}-shield)`}
      />
      <path
        d="M20 4.5L32.5 9.2V18.8C32.5 26.8 27.1 32.9 20 35.5C12.9 32.9 7.5 26.8 7.5 18.8V9.2L20 4.5Z"
        fill={`url(#${id}-glow)`}
      />
      <path
        d="M14.5 20.2L18.2 23.8L25.8 16.2"
        stroke="#FFFFFF"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** The Hide My Email shield, the same drawing as in the webmail composer. Grey while it is off. */
export function ShieldMaskIcon({ active = true, className = 'h-9 w-9', ...props }: IconProps & { active?: boolean }) {
  const id = useId();
  const [top, middle, bottom] = active ? ['#8CA4FF', '#4F8BFF', '#1D4ED8'] : ['#CBD5E1', '#94A3B8', '#475569'];
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <defs>
        <linearGradient id={`${id}-body`} x1="4" y1="2.5" x2="20" y2="21.5" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={top} />
          <stop offset={active ? '50%' : '55%'} stopColor={middle} />
          <stop offset="100%" stopColor={bottom} />
        </linearGradient>
        <linearGradient id={`${id}-shade`} x1="12" y1="2.5" x2="20" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0.28" />
        </linearGradient>
        <linearGradient id={`${id}-rim`} x1="12" y1="2.5" x2="12" y2="12" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M12 2.4L4.6 5.5C4.2 5.7 4 6.1 4 6.5V11.8C4 16.5 7.4 20.3 11.7 21.5C11.9 21.6 12.1 21.6 12.3 21.5C16.6 20.3 20 16.5 20 11.8V6.5C20 6.1 19.8 5.7 19.4 5.5L12 2.4Z"
        fill={`url(#${id}-body)`}
      />
      <path
        d="M12 2.4V21.58C12.1 21.57 12.2 21.55 12.3 21.5C16.6 20.3 20 16.5 20 11.8V6.5C20 6.1 19.8 5.7 19.4 5.5L12 2.4Z"
        fill={`url(#${id}-shade)`}
      />
      <path
        d="M12 3.1L5.2 5.95C4.9 6.08 4.7 6.38 4.7 6.7V10.6C7 9.4 9.5 8.8 12 8.8C14.5 8.8 17 9.4 19.3 10.6V6.7C19.3 6.38 19.1 6.08 18.8 5.95L12 3.1Z"
        fill={`url(#${id}-rim)`}
      />
      {active && (
        <path
          d="M8.8 12.2L10.9 14.3L15.4 9.8"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}
