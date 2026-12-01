import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  APPLE_DARK_PILL_BTN,
  APPLE_GLASS_PILL_BTN,
  LIQUID_GLASS_WINDOW,
} from '../lib/liquidGlass';
import { AivoryMailLogo } from './AivoryMailLogo';

interface NavbarProps {
  onOpenAuth: (mode: 'signin' | 'signup') => void;
}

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
        className={`pointer-events-none absolute inset-x-0 top-0 h-20 transition-[background-color,backdrop-filter] duration-300 ease-out ${
          !isScrolled ? 'bg-transparent' : 'bg-white/80 backdrop-blur-md'
        }`}
      />
      <nav
        aria-label="Primary"
        className="relative z-10 flex h-20 w-full items-center justify-between"
        style={{ padding: '0 clamp(1rem, 4.4vw, 4rem)' }}
      >
        <a
          href="#"
          aria-label="Aivory Mail Home"
          className="flex shrink-0 items-center rounded-full py-1 pr-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0f1f26]"
        >
          <AivoryMailLogo size="md" />
        </a>

        <div className="hidden flex-1 items-center justify-center gap-6 px-6 text-[14px] font-normal text-[#0f1f26] md:flex">
          <a
            href="#pricing"
            className="opacity-90 transition-opacity duration-200 [@media(hover:hover)_and_(pointer:fine)]:hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0f1f26]"
          >
            Pricing
          </a>
          <a
            href="#domain-transfer"
            className="opacity-90 transition-opacity duration-200 [@media(hover:hover)_and_(pointer:fine)]:hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0f1f26]"
          >
            Domain Setup
          </a>
          <a
            href="#ai-agents"
            className="opacity-90 transition-opacity duration-200 [@media(hover:hover)_and_(pointer:fine)]:hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0f1f26]"
          >
            Intelligence &amp; BYOA
          </a>
          <a
            href="#privacy"
            className="opacity-90 transition-opacity duration-200 [@media(hover:hover)_and_(pointer:fine)]:hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0f1f26]"
          >
            Privacy
          </a>
        </div>

        <div className="hidden shrink-0 items-center gap-3 md:flex">
          <button
            type="button"
            onClick={() => onOpenAuth('signin')}
            className="inline-flex h-9 items-center rounded-full border border-[#0f1f26] bg-transparent px-[18px] text-[14px] font-normal text-[#0f1f26] transition-colors duration-200 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#0f1f26]/[0.06] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0f1f26]"
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => onOpenAuth('signup')}
            className={`inline-flex h-9 items-center rounded-full px-[18px] text-[14px] font-normal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f1f26] ${APPLE_DARK_PILL_BTN}`}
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
