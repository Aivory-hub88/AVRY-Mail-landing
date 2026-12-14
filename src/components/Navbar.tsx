import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  APPLE_DARK_PILL_BTN,
  APPLE_GLASS_PILL_BTN,
  LIQUID_GLASS_WINDOW,
} from '../lib/liquidGlass';
import { PRIVACY_URL } from '../lib/hosts';
import { AivoryMailLogo } from './AivoryMailLogo';

interface NavbarProps {
  onOpenAuth: (mode: 'signin' | 'signup') => void;
}

const LINKS = [
  ['#pricing', 'Pricing'],
  ['#domain-transfer', 'Domain Setup'],
  ['#ai-agents', 'Intelligence & BYOA'],
  [PRIVACY_URL, 'Privacy'],
  ['#faq', 'FAQ'],
];

export function Navbar({ onOpenAuth }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 8);
    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-16 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ease-out ${
          isScrolled ? 'border-black/[0.06] bg-white/90 backdrop-blur-md' : 'border-transparent bg-transparent'
        }`}
      />
      <nav
        aria-label="Primary"
        className="relative z-10 mx-auto flex h-16 w-full max-w-[1240px] items-center px-4 sm:px-6"
      >
        <a
          href="#"
          aria-label="Aivory Mail Home"
          className="flex shrink-0 items-center rounded-full py-1 pr-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0f1f26]"
        >
          <AivoryMailLogo size="md" />
        </a>

        <div className="ml-8 hidden items-center gap-7 text-[14px] font-medium text-[#1d1d1f] lg:flex">
          {LINKS.map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="transition-colors duration-200 [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#0071e3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0f1f26]"
            >
              {label}
            </a>
          ))}
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-4">
          <button
            type="button"
            onClick={() => onOpenAuth('signup')}
            className={`hidden h-9 items-center rounded-full px-[18px] text-[14px] font-medium sm:inline-flex focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f1f26] ${APPLE_DARK_PILL_BTN}`}
          >
            Get Aivory Mail
          </button>
          <button
            type="button"
            onClick={() => onOpenAuth('signin')}
            className="inline-flex h-9 items-center rounded-full px-2 text-[14px] font-medium text-[#1d1d1f] transition-colors duration-200 [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#0071e3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0f1f26]"
          >
            Sign in
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#1d1d1f] lg:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1d1d1f]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-nav-panel"
        hidden={!mobileOpen}
        inert={!mobileOpen}
        className={`mx-4 mb-3 rounded-2xl p-4 lg:hidden ${LIQUID_GLASS_WINDOW}`}
      >
        <div className="flex flex-col gap-2 text-sm text-[#1d1d1f]">
          <a href="#pricing" onClick={() => setMobileOpen(false)} className="py-2 font-medium">
            Pricing
          </a>
          <a
            href="#domain-transfer"
            onClick={() => setMobileOpen(false)}
            className="py-2 font-medium"
          >
            Domain Setup
          </a>
          <a href="#ai-agents" onClick={() => setMobileOpen(false)} className="py-2 font-medium">
            Intelligence &amp; BYOA
          </a>
          <a href={PRIVACY_URL} onClick={() => setMobileOpen(false)} className="py-2 font-medium">
            Privacy
          </a>
          <a href="#faq" onClick={() => setMobileOpen(false)} className="py-2 font-medium">
            FAQ
          </a>
          <div className="mt-2 grid grid-cols-2 gap-2.5 border-t border-black/[0.06] pt-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAuth('signin');
              }}
              className={`min-h-11 rounded-full text-xs font-medium ${APPLE_GLASS_PILL_BTN}`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAuth('signup');
              }}
              className={`min-h-11 rounded-full text-xs font-medium ${APPLE_DARK_PILL_BTN}`}
            >
              Get Started
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
