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
          className="text-left text-[14px] text-[#6e6e73] transition-colors duration-150 [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#1d1d1f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0066cc]"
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
        className="text-[14px] text-[#6e6e73] transition-colors duration-150 [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#1d1d1f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0066cc]"
      >
        {item.label}
      </a>
    );
  };

  return (
    <footer aria-label="Site footer" className="border-t border-black/[0.08] bg-[#f5f5f7]">
      <div className="mx-auto flex min-h-[540px] max-w-6xl flex-col justify-between px-4 pb-12 pt-24 sm:px-6 sm:pb-16 sm:pt-28">
        {/* Spacious Top Directory */}
        <div className="grid gap-14 pb-20 sm:pb-28 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-between lg:col-span-4">
            <div>
              <a
                href="#"
                aria-label="Aivory Mail Home"
                className="inline-flex items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0066cc]"
              >
                <AivoryMailLogo size="md" />
              </a>
              <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-[#6e6e73]">
                Smart, private business email on @aivorymail.com or your own domain, built for modern companies and
                effortless teamwork.
              </p>
              <a
                href="mailto:hello@aivory.uk"
                className="mt-6 inline-block text-[14px] font-semibold text-[#1d1d1f] transition-colors duration-150 [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#0066cc]"
              >
                hello@aivory.uk
              </a>
              <div className="mt-5">
                <a
                  href="https://aivory.uk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[13px] text-[#6e6e73] transition-colors hover:text-[#1d1d1f]"
                >
                  <span className="font-bold">Powered by</span>
                  <img
                    src="/aivory-wordmark.svg"
                    alt="Aivory"
                    className="h-3.5 w-auto brightness-0 opacity-85"
                  />
                </a>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-5 text-[13px] text-[#6e6e73]">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-150 [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#1d1d1f]"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-8">
            {FOOTER_GROUPS.map((group) => (
              <div key={group.title}>
                <h3 className="text-[13px] font-semibold tracking-[-0.01em] text-[#1d1d1f]">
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

        {/* Spacious Bottom Legal Bar */}
        <div className="flex flex-col justify-between gap-4 border-t border-black/[0.08] pt-8 text-[13px] text-[#6e6e73] sm:flex-row sm:items-center">
          <p>Copyright © 2026 Aivory. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-7">
            <a
              href={PRIVACY_URL}
              className="transition-colors duration-150 [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#1d1d1f]"
            >
              Privacy Policy
            </a>
            <a
              href="https://aivory.uk/terms"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-150 [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#1d1d1f]"
            >
              Terms of Service
            </a>
            <a
              href="https://aivory.uk/cookie-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-150 [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#1d1d1f]"
            >
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
