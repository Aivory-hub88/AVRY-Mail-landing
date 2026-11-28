import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AiAndByoaSection } from './components/AiAndByoaSection';
import { AivoryMailLogo } from './components/AivoryMailLogo';
import { CheckoutPage } from './components/checkout/CheckoutPage';
import { DomainTransferSection } from './components/DomainTransferSection';
import { Footer } from './components/Footer';
import { GlitchFloraScene } from './components/GlitchFloraScene';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PricingBuilder } from './components/PricingBuilder';
import { PrivacySecuritySection } from './components/PrivacySecuritySection';
import { SignInModal } from './components/SignInModal';
import type { MailBundleConfig } from './lib/checkout';
import {
  APPLE_DARK_PILL_BTN,
  APPLE_GLASS_PILL_BTN,
  LIQUID_GLASS_WINDOW,
} from './lib/liquidGlass';

function isCheckoutPath(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.location.pathname.startsWith('/checkout') ||
    new URLSearchParams(window.location.search).get('view') === 'checkout'
  );
}

export function App() {
  const [route, setRoute] = useState<'landing' | 'checkout'>(() =>
    isCheckoutPath() ? 'checkout' : 'landing'
  );
  // The app's /login redirects here with ?signin=1 (and expired=1).
  const [signInOpen, setSignInOpen] = useState(
    () => typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('signin')
  );
  const [sessionExpired] = useState(
    () => typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('expired')
  );
  const [bundle, setBundle] = useState<MailBundleConfig>({
    domain: '',
    pack1: 0,
    pack5: 0,
    pack10: 0,
    includeAi: true,
  });

  useEffect(() => {
    const onPopState = () => {
      setRoute(isCheckoutPath() ? 'checkout' : 'landing');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateToCheckout = (nextBundle?: Partial<MailBundleConfig>) => {
    if (nextBundle) {
      setBundle((prev) => ({ ...prev, ...nextBundle }));
    }
    if (typeof window !== 'undefined' && window.location.pathname !== '/checkout') {
      window.history.pushState({}, '', '/checkout');
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setRoute('checkout');
  };

  const navigateToLanding = () => {
    if (typeof window !== 'undefined' && window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setRoute('landing');
  };

  /**
   * Because there is no free tier, any 'signup' / 'Get Started' action routes
   * directly into `/checkout` so payment happens before mailbox provisioning.
   * Only existing paid mailbox users open the Sign-In modal.
   */
  const handleAuthAction = (mode: 'signin' | 'signup') => {
    if (mode === 'signup') {
      navigateToCheckout();
    } else if (
      typeof window !== 'undefined' &&
      window.location.hostname === 'mail.aivory.uk' &&
      (localStorage.getItem('aivory_mail_token') || sessionStorage.getItem('aivory_mail_token'))
    ) {
      window.location.href = '/inbox';
    } else {
      setSignInOpen(true);
    }
  };

  const handleClaimDomain = (domain: string) => {
    navigateToCheckout({ domain });
  };

  const handleSelectBundle = (summary: {
    totalAccounts: number;
    yearlyMailCost: number;
    includeAi: boolean;
    pack1?: number;
    pack5?: number;
    pack10?: number;
  }) => {
    navigateToCheckout({
      includeAi: summary.includeAi,
      ...(summary.pack1 !== undefined ? { pack1: summary.pack1 } : {}),
      ...(summary.pack5 !== undefined ? { pack5: summary.pack5 } : {}),
      ...(summary.pack10 !== undefined ? { pack10: summary.pack10 } : {}),
    });
  };

  if (route === 'checkout') {
    return (
      <CheckoutPage
        bundle={bundle}
        onChangeBundle={setBundle}
        onBackToLanding={navigateToLanding}
      />
    );
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-[#1d1d1f]">
      <Navbar onOpenAuth={handleAuthAction} />

      <main>
        <HeroSection onClaimDomain={handleClaimDomain} onOpenAuth={handleAuthAction} />
        <PricingBuilder onSelectBundle={handleSelectBundle} />
        <DomainTransferSection onStartTransfer={() => navigateToCheckout()} />
        <AiAndByoaSection />
        <PrivacySecuritySection onOpenAuth={handleAuthAction} />

        {/* Closing Apple-proportioned Banner: Calm Mist Flora + Frosted Liquid Glass Card */}
        <section className="bg-white py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="relative overflow-hidden rounded-[2.25rem] border border-black/[0.07] px-6 py-14 shadow-[0_24px_70px_-20px_rgba(0,0,0,0.1)] sm:px-12 sm:py-20">
              <GlitchFloraScene
                paletteKey="mist"
                seedOffset={11}
                className="absolute inset-0 h-full w-full"
              />
              <div
                className={`relative z-10 max-w-xl rounded-[1.75rem] p-7 sm:p-10 ${LIQUID_GLASS_WINDOW}`}
              >
                <AivoryMailLogo size="sm" />
                <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[#1d1d1f] sm:text-4xl">
                  Business email, made effortless
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#424245] sm:text-[17px]">
                  <span className="font-semibold text-[#1d1d1f]">
                    Launch 15 smart, private mailboxes on your own domain for $15 a year
                  </span>{' '}
                  — with guided setup in minutes, optional $5/month team AI, and full freedom to
                  bring your own agent
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => navigateToCheckout()}
                    className={`inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium ${APPLE_DARK_PILL_BTN}`}
                  >
                    Checkout — $15/yr
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAuthAction('signin')}
                    className={`inline-flex min-h-11 items-center rounded-full px-6 py-2.5 text-sm font-medium ${APPLE_GLASS_PILL_BTN}`}
                  >
                    Sign In
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer onOpenAuth={handleAuthAction} />

      <SignInModal
        expired={sessionExpired}
        open={signInOpen}
        onClose={() => setSignInOpen(false)}
        onGoToCheckout={() => navigateToCheckout()}
      />
    </div>
  );
}

export default App;
