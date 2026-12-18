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
      { label: 'Deep Analysis', href: 'https://aivory.uk/product', external: true },
      { label: 'AI Blueprint', href: 'https://aivory.uk/product', external: true },
      { label: 'AI Roadmap', href: 'https://aivory.uk/product', external: true },
      { label: 'Workflow Builder', href: 'https://aivory.uk/product', external: true },
      { label: 'AI Agents', href: 'https://aivory.uk/product', external: true },
      { label: 'Template Library', href: 'https://aivory.uk/product', external: true },
      { label: 'Bastion', href: 'https://aivory.uk/bastion', external: true },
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
];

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
      <div className="mx-auto flex max-w-6xl flex-col justify-between px-4 pb-10 pt-16 sm:px-6 sm:pb-12 sm:pt-20">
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
              <a
                href="mailto:hello@aivory.uk"
                className="mt-6 inline-block text-[14px] font-semibold text-[#f5f5f7] transition-colors duration-150 [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#38bdf8]"
              >
                hello@aivory.uk
              </a>
              <div className="mt-5">
                <a
                  href="https://aivory.uk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.04] px-3.5 py-1.5 text-[12.5px] text-[#d4d4d8] transition-colors hover:border-white/[0.2] hover:bg-white/[0.08] hover:text-white"
                >
                  <span className="font-bold">Powered by</span>
                  <img
                    src="/aivory-wordmark.svg"
                    alt="Aivory"
                    className="h-3 w-auto brightness-0 invert opacity-90"
                  />
                </a>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-5 text-[13px] text-[#a1a1aa]">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-150 [@media(hover:hover)_and_(pointer:fine)]:hover:text-white"
                >
                  {social.label}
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
        <div className="flex flex-col justify-between gap-4 border-t border-white/[0.08] pt-8 text-[13px] text-[#8e8e93] sm:flex-row sm:items-center">
          <p>Copyright © 2026 Aivory. All rights reserved.</p>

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
      </div>
    </footer>
  );
}
