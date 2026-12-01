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

export function AiSparkleIcon({ className = 'h-9 w-9', ...props }: IconProps) {
  const id = useId();
  return (
    <svg viewBox="0 0 44 34" fill="none" className={className} aria-hidden="true" {...props}>
      <defs>
        <linearGradient id={`${id}-g1`} x1="2" y1="2" x2="42" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F45D5D" />
          <stop offset="32%" stopColor="#F9B738" />
          <stop offset="65%" stopColor="#35C37D" />
          <stop offset="100%" stopColor="#3284FF" />
        </linearGradient>
        <radialGradient id={`${id}-g2`} cx="0.72" cy="0.45" r="0.65">
          <stop offset="0%" stopColor="#3284FF" stopOpacity="0.92" />
          <stop offset="55%" stopColor="#4F97FF" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#3284FF" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g transform="translate(1.5, 2)">
        <path
          d="M6.92904e-07 29.5566L12.8992 8.08315C16.818 1.63296 19.3488 0.0816498 29.309 0.0816498H40.7387V29.5566H34.8606V5.22547C23.9207 5.22547 21.798 4.00075 16.573 12.4921L6.53125 29.5566H0.0816416H6.92904e-07Z"
          fill={`url(#${id}-g1)`}
        />
        <path
          d="M15.8383 22.3715C12.6543 23.5146 10.3684 24.3311 6.36797 29.6382H6.92904e-07C4.00039 23.1064 6.04141 18.0442 17.1445 17.5543L34.8606 17.3094L15.8383 22.4532V22.3715Z"
          fill={`url(#${id}-g1)`}
        />
        <path
          d="M6.92904e-07 29.5566L12.8992 8.08315C16.818 1.63296 19.3488 0.0816498 29.309 0.0816498H40.7387V29.5566H34.8606V5.22547C23.9207 5.22547 21.798 4.00075 16.573 12.4921L6.53125 29.5566H0.0816416H6.92904e-07Z"
          fill={`url(#${id}-g2)`}
        />
        <path
          d="M15.8383 22.3715C12.6543 23.5146 10.3684 24.3311 6.36797 29.6382H6.92904e-07C4.00039 23.1064 6.04141 18.0442 17.1445 17.5543L34.8606 17.3094L15.8383 22.4532V22.3715Z"
          fill={`url(#${id}-g2)`}
        />
      </g>
    </svg>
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
