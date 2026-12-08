import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AiAndByoaSection } from './components/AiAndByoaSection';
import { AivoryMailLogo } from './components/AivoryMailLogo';
import { DomainTransferSection } from './components/DomainTransferSection';
import { Footer } from './components/Footer';
import { GlitchFloraScene } from './components/GlitchFloraScene';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PricingBuilder } from './components/PricingBuilder';
import { PrivacySecuritySection } from './components/PrivacySecuritySection';
import { SignInModal } from './components/SignInModal';
import { CheckoutPage } from './components/checkout/CheckoutPage';
import { inApp } from './lib/appMode';
import { goToBuy } from './lib/buy';
import {
  APPLE_DARK_PILL_BTN,
  APPLE_GLASS_PILL_BTN,
  LIQUID_GLASS_WINDOW,
} from './lib/liquidGlass';

const noop = () => {};

export function App() {
  // The app's /login redirects here with ?signin=1 (and expired=1).
  const [signInOpen, setSignInOpen] = useState(
    () => typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('signin')
  );
  const [sessionExpired] = useState(
    () => typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('expired')
  );
  /**
   * Because there is no free tier, any 'signup' / 'Get Started' action routes
   * to the dashboard purchase page, so payment happens before mailbox provisioning.
   * Only existing paid mailbox users open the Sign-In modal.
   */
  const handleAuthAction = (mode: 'signin' | 'signup') => {
    if (mode === 'signup') {
      goToBuy();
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

  // A signed-in app that lands here goes straight back to its mail.
  useEffect(() => {
    if (inApp && !sessionExpired && (localStorage.getItem('aivory_mail_token') || sessionStorage.getItem('aivory_mail_token'))) {
      window.location.replace('/inbox');
    }
  }, [sessionExpired]);

  if (inApp) {
    return <SignInModal expired={sessionExpired} open onClose={noop} onGoToCheckout={noop} />;
  }

  if (window.location.pathname.startsWith('/checkout')) {
    return <CheckoutPage onBackToLanding={() => window.location.assign('/')} />;
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-[#1d1d1f]">
      <Navbar onOpenAuth={handleAuthAction} />

      <main>
        <HeroSection onBuy={goToBuy} onOpenAuth={handleAuthAction} />
        <PricingBuilder onSelectBundle={goToBuy} />
        <DomainTransferSection onStartTransfer={goToBuy} />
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
                    Launch 15 smart, private mailboxes for $15 a year
                  </span>{' '}
                  — start on @aivorymail.com, move to your own domain later, optional $5/month team AI, and full freedom to
                  bring your own agent
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={goToBuy}
                    className={`inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium ${APPLE_DARK_PILL_BTN}`}
                  >
                    Get Aivory Mail — $15/yr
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
        onGoToCheckout={goToBuy}
      />
    </div>
  );
}

export default App;
