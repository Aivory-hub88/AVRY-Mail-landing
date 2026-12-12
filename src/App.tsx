import { useEffect, useState } from 'react';
import { AiAndByoaSection } from './components/AiAndByoaSection';
import { BusinessBanner } from './components/BusinessBanner';
import { DomainTransferSection } from './components/DomainTransferSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PricingBuilder } from './components/PricingBuilder';
import { PrivacySecuritySection } from './components/PrivacySecuritySection';
import { SignInModal } from './components/SignInModal';
import { CheckoutPage } from './components/checkout/CheckoutPage';
import { inApp } from './lib/appMode';
import { goToBuy } from './lib/buy';
import { FaqSection } from './components/FaqSection';
import { APP_SIGN_IN, leaveForRightHost, onSite } from './lib/hosts';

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
    } else if (onSite) {
      window.location.assign(APP_SIGN_IN);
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

  if (leaveForRightHost(inApp)) return null;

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
        <FaqSection />
        <BusinessBanner onBuy={goToBuy} />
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
