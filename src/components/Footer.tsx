import { PRIVACY_URL, SUPPORT_URL } from '../lib/hosts';
import { AivoryMailLogo } from './AivoryMailLogo';

interface FooterProps {
  onOpenAuth: (mode: 'signin' | 'signup') => void;
}

interface FooterLinkItem {
  label: string;
  href?: string;
  external?: boolean;
  authMode?: 'signin' | 'signup';
}

const FOOTER_GROUPS: Array<{ title: string; items: FooterLinkItem[] }> = [
  {
    title: 'Mail',
    items: [
      { label: 'Overview', href: '#' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Guided Domain Setup', href: '#domain-transfer' },
      { label: 'Shared AI', href: '#ai-agents' },
      { label: 'BYOA Protocol', href: '#ai-agents' },
      { label: 'BYO SMTP Relay', href: '#ai-agents' },
      { label: 'Mac App (Apple Silicon)', href: 'https://aivorymail.com/downloads/Aivory-Mail-0.1.5-arm64.dmg' },
      { label: 'Mac App (Intel)', href: 'https://aivorymail.com/downloads/Aivory-Mail-0.1.5-x64.dmg' },
      { label: 'Windows App', href: 'https://aivorymail.com/downloads/Aivory-Mail-0.1.5-x64-setup.exe' },
      { label: 'Privacy', href: PRIVACY_URL },
      { label: 'Support', href: SUPPORT_URL },
    ],
  },
  {
    title: 'Account',
    items: [
      { label: 'Sign In', authMode: 'signin' },
      { label: 'Create Workspace', authMode: 'signup' },
      { label: 'Passkey Sign-In', authMode: 'signin' },
      { label: 'Activate Domain Invite', authMode: 'signup' },
      { label: 'Saved Profiles', authMode: 'signin' },
    ],
  },
  {
    title: 'Ecosystem',
    items: [
      { label: 'Aivory Platform', href: 'https://aivory.uk/product', external: true },
      { label: 'Workflow & AI Agents', href: 'https://aivory.uk/product#agents', external: true },
      { label: 'Bastion Security', href: 'https://aivory.uk/bastion', external: true },
      { label: 'Aivory Mail', href: '#' },
    ],
  },
  {
    title: 'Company',
    items: [
      { label: 'About', href: 'https://aivory.uk/about', external: true },
      { label: 'Company', href: 'https://aivory.uk/company', external: true },
      { label: 'Blog', href: 'https://aivory.uk/blog', external: true },
      { label: 'Glossary', href: 'https://aivory.uk/glossary', external: true },
      { label: 'Careers', href: 'https://aivory.uk/careers', external: true },
      { label: 'Investor Relations', href: 'https://aivory.uk/investor-relations', external: true },
      { label: 'Contact', href: 'https://aivory.uk/contact', external: true },
    ],
  },
];

const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/aivoryai/' },
  { label: 'X', href: 'https://x.com/aivoryai' },
  { label: 'Instagram', href: 'https://www.instagram.com/its.aivory' },
  { label: 'YouTube', href: 'https://www.youtube.com/@itsAivory' },
  { label: 'Threads', href: 'https://www.threads.com/@its.aivory' },
] as const;

function SocialIcon({ label }: { label: (typeof SOCIAL_LINKS)[number]['label'] }) {
  switch (label) {
    case 'LinkedIn':
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
        </svg>
      );
    case 'X':
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
          <path d="M18.244 2.25H21.552L14.325 10.51L22.827 21.75H16.17L10.956 14.933L4.99 21.75H1.68L9.41 12.915L1.254 2.25H8.08L12.793 8.481L18.244 2.25ZM17.083 19.77H18.916L7.084 4.126H5.117L17.083 19.77Z" />
        </svg>
      );
    case 'Instagram':
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-none stroke-current stroke-[1.8]" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.9" className="fill-current stroke-none" />
        </svg>
      );
    case 'YouTube':
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
          <path d="M21.58 7.19C21.35 6.33 20.67 5.65 19.81 5.42C18.25 5 12 5 12 5C12 5 5.75 5 4.19 5.42C3.33 5.65 2.65 6.33 2.42 7.19C2 8.75 2 12 2 12C2 12 2 15.25 2.42 16.81C2.65 17.67 3.33 18.35 4.19 18.58C5.75 19 12 19 12 19C12 19 18.25 19 19.81 18.58C20.67 18.35 21.35 17.67 21.58 16.81C22 15.25 22 12 22 12C22 12 22 8.75 21.58 7.19ZM10 15V9L15.2 12L10 15Z" />
        </svg>
      );
    case 'Threads':
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
          <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221Z" />
        </svg>
      );
  }
}

export function Footer({ onOpenAuth }: FooterProps) {
  const renderLink = (item: FooterLinkItem) => {
    if (item.authMode) {
      const mode = item.authMode;
      return (
        <button
          type="button"
          onClick={() => onOpenAuth(mode)}
          className="text-left text-[14px] text-[#a1a1aa] transition-colors duration-150 [@media(hover:hover)_and_(pointer:fine)]:hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#38bdf8]"
        >
          {item.label}
        </button>
      );
    }

    return (
      <a
        href={item.href}
        target={item.external ? '_blank' : undefined}
        rel={item.external ? 'noopener noreferrer' : undefined}
        className="text-[14px] text-[#a1a1aa] transition-colors duration-150 [@media(hover:hover)_and_(pointer:fine)]:hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#38bdf8]"
      >
        {item.label}
      </a>
    );
  };

  return (
    <footer
      aria-label="Site footer"
      className="relative overflow-hidden border-t border-white/[0.08] bg-gradient-to-b from-[#12141a] to-[#090a0d] text-[#f5f5f7]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
      />
      <div className="mx-auto flex max-w-6xl flex-col justify-between px-4 pb-0 pt-16 sm:px-6 sm:pt-20">
        {/* Spacious Top Directory */}
        <div className="grid gap-12 pb-14 sm:pb-16 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-between lg:col-span-4">
            <div>
              <a
                href="#"
                aria-label="Aivory Mail Home"
                className="inline-flex items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38bdf8]"
              >
                <AivoryMailLogo size="md" tone="light" />
              </a>
              <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-[#a1a1aa]">
                Smart, private business email on @aivorymail.com or your own domain, built for modern companies and
                effortless teamwork.
              </p>
              <p className="mt-3 text-[12px] tracking-[0.01em] text-[#71717a]">
                Hardware passkeys · Zero ad tracking · Custom domain ready
              </p>
              <a
                href="mailto:hello@aivory.uk"
                className="mt-5 inline-block text-[14px] font-semibold text-[#f5f5f7] transition-colors duration-150 [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#38bdf8]"
              >
                hello@aivory.uk
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-2 text-[12.5px] text-[#a1a1aa]">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 transition-colors duration-150 [@media(hover:hover)_and_(pointer:fine)]:hover:border-white/[0.18] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-white/[0.07] [@media(hover:hover)_and_(pointer:fine)]:hover:text-white"
                >
                  <SocialIcon label={social.label} />
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-8">
            {FOOTER_GROUPS.map((group) => (
              <div key={group.title}>
                <h3 className="text-[13px] font-semibold tracking-[-0.01em] text-[#f5f5f7]">
                  {group.title}
                </h3>
                <ul className="mt-5 space-y-3.5">
                  {group.items.map((item) => (
                    <li key={item.label}>{renderLink(item)}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="flex flex-col justify-between gap-4 pb-8 text-[13px] text-[#8e8e93] sm:flex-row sm:items-center sm:pb-10">
          <div className="flex flex-wrap items-center gap-4">
            <p>Copyright © 2026 Aivory. All rights reserved.</p>
            <a
              href="https://aivory.uk"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.04] px-3 py-1 text-[12px] text-[#d4d4d8] transition-colors hover:border-white/[0.2] hover:bg-white/[0.08] hover:text-white"
            >
              <span className="font-bold">Powered by</span>
              <img
                src="/aivory-wordmark.svg"
                alt="Aivory"
                className="h-2.5 w-auto brightness-0 invert opacity-90"
              />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-7">
            <a
              href={PRIVACY_URL}
              className="transition-colors duration-150 [@media(hover:hover)_and_(pointer:fine)]:hover:text-white"
            >
              Privacy Policy
            </a>
            <a
              href="https://aivory.uk/terms"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-150 [@media(hover:hover)_and_(pointer:fine)]:hover:text-white"
            >
              Terms of Service
            </a>
            <a
              href="https://aivory.uk/cookie-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-150 [@media(hover:hover)_and_(pointer:fine)]:hover:text-white"
            >
              Cookie Policy
            </a>
          </div>
        </div>

        {/* Subtle Oversized Wordmark Signature (flush to bottom edge, top 3/4 peek) */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none flex h-[48px] w-full justify-center overflow-hidden sm:h-[68px]"
        >
          <img
            src="/aivory-mail-wordmark.svg?v=2"
            alt=""
            width={310}
            height={30}
            className="h-auto w-full max-w-[920px] shrink-0 self-start brightness-0 invert opacity-[0.07]"
          />
        </div>
      </div>
    </footer>
  );
}
