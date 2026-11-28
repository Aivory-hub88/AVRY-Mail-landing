import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import {
  APPLE_DARK_PILL_BTN,
  APPLE_GLASS_PILL_BTN,
  APPLE_NAV_GLASS,
  LIQUID_GLASS_WINDOW,
} from '../lib/liquidGlass';
import { AivoryMailLogo } from './AivoryMailLogo';

interface NavbarProps {
  onOpenAuth: (mode: 'signin' | 'signup') => void;
}

export function Navbar({ onOpenAuth }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className={`sticky top-0 z-40 ${APPLE_NAV_GLASS}`}>
      <nav
        aria-label="Primary"
        className="mx-auto flex h-12 max-w-6xl items-center justify-between px-4 sm:px-6"
      >
        <a
          href="#"
          aria-label="Aivory Mail Home"
          className="flex items-center rounded-full py-1 pr-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1d1d1f]"
        >
          <AivoryMailLogo size="md" />
        </a>

        <div className="hidden items-center gap-8 text-xs font-normal text-[#1d1d1f]/80 md:flex">
          <a
            href="#pricing"
            className="transition-colors duration-150 [@media(hover:hover)_and_(pointer:fine)]:hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1d1d1f]"
          >
            Pricing
          </a>
          <a
            href="#domain-transfer"
            className="transition-colors duration-150 [@media(hover:hover)_and_(pointer:fine)]:hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1d1d1f]"
          >
            Domain Setup
          </a>
          <a
            href="#ai-agents"
            className="transition-colors duration-150 [@media(hover:hover)_and_(pointer:fine)]:hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1d1d1f]"
          >
            Intelligence &amp; BYOA
          </a>
          <a
            href="#privacy"
            className="transition-colors duration-150 [@media(hover:hover)_and_(pointer:fine)]:hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1d1d1f]"
          >
            Privacy
          </a>
        </div>

        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={() => onOpenAuth('signin')}
            className="rounded-full px-3 py-1.5 text-xs font-medium text-[#1d1d1f]/80 transition-colors duration-150 [@media(hover:hover)_and_(pointer:fine)]:hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1d1d1f]"
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => onOpenAuth('signup')}
            className={`rounded-full px-4 py-1.5 text-xs font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d1d1f] ${APPLE_DARK_PILL_BTN}`}
          >
            Get Started
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-panel"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#1d1d1f] md:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1d1d1f]"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      <div
        id="mobile-nav-panel"
        hidden={!mobileOpen}
        inert={!mobileOpen}
        className={`mx-4 mb-3 rounded-2xl p-4 md:hidden ${LIQUID_GLASS_WINDOW}`}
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
          <a href="#privacy" onClick={() => setMobileOpen(false)} className="py-2 font-medium">
            Privacy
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
