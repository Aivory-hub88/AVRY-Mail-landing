import { ArrowRight, Eye, EyeOff, KeyRound, X } from 'lucide-react';
import { type FormEvent, useEffect, useRef, useState } from 'react';
import {
  APPLE_DARK_PILL_BTN,
  APPLE_GLASS_PILL_BTN,
  LIQUID_GLASS_WINDOW,
} from '../lib/liquidGlass';
import { inApp, passkeysAvailable } from '../lib/appMode';
import { signInBody } from '../lib/keySignIn';
import { AivoryMailLogo } from './AivoryMailLogo';
import { GlitchFloraScene } from './GlitchFloraScene';

interface SignInModalProps {
  open: boolean;
  onClose: () => void;
  onGoToCheckout: () => void;
  /** The app sent the person here because their session ran out. */
  expired?: boolean;
}

/**
 * Sign-In Modal strictly for existing paid Aivory Mail accounts.
 * Because Aivory Mail has no free tier, "New Workspace" routes directly to /checkout.
 */
export function SignInModal({ open, onClose, onGoToCheckout, expired }: SignInModalProps) {
  const [email, setEmail] = useState(() => {
    try {
      return typeof window !== 'undefined' ? localStorage.getItem('aivory_mail_saved_email') || '' : '';
    } catch {
      return '';
    }
  });
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [saveDevice, setSaveDevice] = useState(true);
  const [createPasskey, setCreatePasskey] = useState(passkeysAvailable);
  const [statusMessage, setStatusMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const emailInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setStatusMessage('');
    setErrorMessage('');
    if (!open) return;
    // Not in an app: focusing would open the keyboard over the screen.
    const timer = setTimeout(() => !inApp && emailInputRef.current?.focus(), 60);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const persistSessionAndEnterInbox = (token: string, resolvedEmail: string, typedEmail: string) => {
    if (saveDevice) {
      localStorage.setItem('aivory_mail_token', token);
      localStorage.setItem('aivory_mail_email', resolvedEmail);
      if (typedEmail) localStorage.setItem('aivory_mail_saved_email', typedEmail);
      sessionStorage.removeItem('aivory_mail_token');
    } else {
      sessionStorage.setItem('aivory_mail_token', token);
      sessionStorage.setItem('aivory_mail_email', resolvedEmail);
      localStorage.removeItem('aivory_mail_token');
      localStorage.removeItem('aivory_mail_email');
      localStorage.removeItem('aivory_mail_saved_email');
    }
    window.location.href = '/inbox';
  };

  const registerPasskeyBestEffort = async (token: string) => {
    if (!createPasskey || typeof window.PublicKeyCredential === 'undefined') return;
    try {
      const { startRegistration } = await import('@simplewebauthn/browser');
      const optRes = await fetch('/v1/auth/passkey/register/options', {
        method: 'POST',
        headers: { 'content-type': 'application/json', Authorization: `Bearer ${token}` },
      });
      const optJson = await optRes.json().catch(() => null);
      if (!optRes.ok || !optJson?.data?.options?.publicKey) return;
      const credential = await startRegistration({
        optionsJSON: optJson.data.options.publicKey,
      });
      await fetch('/v1/auth/passkey/register/verify', {
        method: 'POST',
        headers: { 'content-type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          challenge_token: optJson.data.challenge_token,
          credential,
          name: /Mac/.test(navigator.userAgent) ? 'Mac' : 'This device',
        }),
      });
      localStorage.setItem('passkey_hint', '1');
    } catch {
      // Best effort: signed in either way
    }
  };

  const handlePasskeySignIn = async () => {
    setErrorMessage('');
    if (typeof window === 'undefined' || window.location.hostname !== 'mail.aivory.uk') {
      setStatusMessage('Requesting Touch ID / hardware passkey verification…');
      return;
    }
    if (typeof window.PublicKeyCredential === 'undefined') {
      setErrorMessage('Passkeys are not supported in this browser.');
      return;
    }
    setSubmitting(true);
    setStatusMessage('Waiting for Touch ID / passkey confirmation…');
    try {
      const { startAuthentication } = await import('@simplewebauthn/browser');
      const optRes = await fetch('/v1/auth/passkey/login/options', { method: 'POST' });
      const optJson = await optRes.json().catch(() => null);
      if (!optRes.ok || optJson?.success === false || !optJson?.data?.options?.publicKey) {
        throw new Error(optJson?.error || 'Passkey sign-in is unavailable right now.');
      }
      const credential = await startAuthentication({
        optionsJSON: optJson.data.options.publicKey,
      });
      const verifyRes = await fetch('/v1/auth/passkey/login/verify', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          challenge_token: optJson.data.challenge_token,
          credential,
        }),
      });
      const verifyJson = await verifyRes.json().catch(() => null);
      const token = verifyJson?.data?.token as string | undefined;
      if (!verifyRes.ok || verifyJson?.success === false || !token) {
        throw new Error(verifyJson?.error || 'Passkey sign-in failed.');
      }
      localStorage.setItem('passkey_hint', '1');
      persistSessionAndEnterInbox(token, verifyJson.data.email || '', '');
    } catch (err) {
      setStatusMessage('');
      if (err instanceof Error && (err.name === 'NotAllowedError' || err.name === 'AbortError')) {
        return;
      }
      setErrorMessage(err instanceof Error ? err.message : 'Passkey sign-in failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage('');
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      emailInputRef.current?.focus();
      setErrorMessage('Please enter your active Aivory mailbox address.');
      return;
    }

    if (typeof window !== 'undefined' && window.location.hostname === 'mail.aivory.uk') {
      setSubmitting(true);
      setStatusMessage(`Signing in to ${trimmedEmail}…`);
      try {
        const credentials = await signInBody(trimmedEmail, password);
        const res = await fetch('/v1/auth/login', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(credentials),
        });
        const json = await res.json();
        const token = json?.data?.token as string | undefined;
        if (!json?.success || !token) {
          setStatusMessage('');
          setErrorMessage(json?.error || 'Invalid mailbox address or password.');
          return;
        }
        const resolvedEmail = (json?.data?.email as string | undefined) || trimmedEmail;
        if (createPasskey) {
          await registerPasskeyBestEffort(token);
        }
        persistSessionAndEnterInbox(token, resolvedEmail, trimmedEmail);
      } catch (err) {
        setStatusMessage('');
        setErrorMessage(err instanceof Error && !(err instanceof TypeError) ? err.message : 'Unable to reach Aivory Mail. Please try again.');
      } finally {
        setSubmitting(false);
      }
      return;
    }

    setStatusMessage(`Signing in to ${trimmedEmail}…`);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="aivory-auth-title"
      className={
        inApp
          ? 'fixed inset-0 z-50 flex overflow-y-auto bg-[#f5f5f7] pb-[env(safe-area-inset-bottom)] pt-[env(safe-area-inset-top)] text-[#1d1d1f]'
          : 'fixed inset-0 z-50 flex items-center justify-center bg-black/25 p-3 backdrop-blur-md sm:p-6'
      }
    >
      <div
        className={
          inApp
            ? 'm-auto w-full max-w-md'
            : `relative grid max-h-[94vh] w-full max-w-5xl overflow-y-auto rounded-[2.25rem] lg:grid-cols-12 lg:overflow-hidden ${LIQUID_GLASS_WINDOW}`
        }
      >
        {!inApp && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className={`absolute right-4 top-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full ${APPLE_GLASS_PILL_BTN}`}
          >
            <X className="h-4 w-4" />
          </button>
        )}

        {/* Left Sign-In Panel (Existing Paid Mailboxes Only) */}
        <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7">
          {/* In an app the logo is part of the heading below, so the name shows once. */}
          {!inApp && (
            <div className="flex items-center">
              <AivoryMailLogo size="md" />
            </div>
          )}

          <div className="mx-auto my-6 w-full max-w-sm">
            <div className="text-center">
              <h2
                id="aivory-auth-title"
                className="text-2xl font-bold tracking-[-0.025em] text-[#1d1d1f] sm:text-3xl"
              >
                {inApp ? (
                  <span className="flex flex-col items-center gap-4">
                    Sign in to <AivoryMailLogo size="lg" />
                  </span>
                ) : (
                  'Sign in to Aivory Mail'
                )}
              </h2>
              <p className={`${inApp ? 'mt-4' : 'mt-2'} text-xs text-[#6e6e73] sm:text-sm`}>
                {inApp
                  ? 'Use your mailbox address and password.'
                  : 'For active workspace mailboxes. Don’t have a plan yet? Start checkout first.'}
              </p>
            </div>

            {expired && (
              <p role="status" className="mt-4 rounded-2xl bg-[#d96518]/10 px-4 py-2.5 text-center text-xs font-medium text-[#b54708]">
                Your session has expired. Please sign in again. Your mail is safe.
              </p>
            )}

            <form action="/auth" method="POST" onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="auth-email"
                  className="mb-1.5 block text-xs font-semibold text-[#424245]"
                >
                  Mailbox Address
                </label>
                <input
                  ref={emailInputRef}
                  id="auth-email"
                  name="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="username"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  placeholder="you@yourdomain.com"
                  required
                  className="min-h-11 w-full rounded-full border border-black/[0.12] bg-white px-4 text-base text-[#1d1d1f] placeholder:text-[#86868b] focus:border-[#0066cc] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="auth-password"
                  className="mb-1.5 block text-xs font-semibold text-[#424245]"
                >
                  Password
                </label>
                <div className="relative flex items-center">
                  <input
                    id="auth-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    minLength={8}
                    required
                    className="min-h-11 w-full rounded-full border border-black/[0.12] bg-white pl-4 pr-11 text-base text-[#1d1d1f] focus:border-[#0066cc] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-pressed={showPassword}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-2 inline-flex h-8 w-8 items-center justify-center rounded-full text-[#6e6e73] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#1d1d1f]"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="space-y-2 pt-1 text-xs text-[#6e6e73]">
                <div className="flex items-center gap-2.5">
                  <input
                    id="save-device"
                    name="save_device"
                    type="checkbox"
                    checked={saveDevice}
                    onChange={(e) => setSaveDevice(e.target.checked)}
                    className="h-4 w-4 rounded accent-[#1d1d1f]"
                  />
                  <label htmlFor="save-device" className="cursor-pointer">
                    Save email and login method on this device
                  </label>
                </div>

                <div className={passkeysAvailable ? 'flex items-start gap-2.5' : 'hidden'}>
                  <input
                    id="create-passkey"
                    name="create_passkey"
                    type="checkbox"
                    checked={createPasskey}
                    onChange={(e) => setCreatePasskey(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded accent-[#1d1d1f]"
                  />
                  <label htmlFor="create-passkey" className="cursor-pointer">
                    <span className="block font-medium text-[#1d1d1f]">
                      Create a passkey on this device
                    </span>
                    <span className="block text-[11px] text-[#86868b]">
                      Next time, sign in with Touch ID or your device PIN.
                    </span>
                  </label>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className={`mt-2 min-h-11 w-full rounded-full text-sm font-semibold disabled:opacity-60 ${APPLE_DARK_PILL_BTN}`}
              >
                {submitting ? 'Signing In…' : 'Sign In'}
              </button>

              <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs">
                <a href="/recover" className="text-[#0066cc] hover:underline">Use your recovery key</a>
                <a href="/claim" className="text-[#0066cc] hover:underline">Have an invitation? Activate your domain</a>
              </div>

              {(errorMessage || statusMessage) && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`rounded-2xl px-4 py-2.5 text-center text-xs font-medium ${
                    errorMessage
                      ? 'bg-[#d96518]/10 text-[#b54708]'
                      : 'bg-[#f5f5f7] text-[#1d1d1f]'
                  }`}
                >
                  {errorMessage || statusMessage}
                </p>
              )}

              <div className={passkeysAvailable ? 'flex items-center gap-3 py-1' : 'hidden'}>
                <div className="h-px flex-1 bg-black/[0.08]" />
                <span className="text-[11px] text-[#86868b]">or</span>
                <div className="h-px flex-1 bg-black/[0.08]" />
              </div>

              <button
                type="button"
                disabled={submitting}
                onClick={handlePasskeySignIn}
                hidden={!passkeysAvailable}
                className={`${passkeysAvailable ? 'inline-flex' : 'hidden'} min-h-11 w-full items-center justify-center gap-2 rounded-full text-xs font-semibold disabled:opacity-60 ${APPLE_GLASS_PILL_BTN}`}
              >
                <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
                Sign in with a passkey
              </button>
            </form>

            {/* Mandatory Checkout Redirect for New Customers (No Free Tier) */}
            {!inApp && (
            <div className="mt-6 rounded-2xl bg-[#f5f5f7] p-4 text-center">
              <p className="text-xs text-[#424245]">
                New to Aivory Mail? Get 15 accounts for <strong>$15/year</strong>.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onGoToCheckout();
                }}
                className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#0066cc] [@media(hover:hover)_and_(pointer:fine)]:hover:underline"
              >
                Proceed to Workspace Checkout
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
            )}
          </div>

          <div />
        </div>

        {/* Right Serene Porcelain Glitch Flora Panel */}
        {!inApp && (
        <div className="relative hidden min-h-[560px] flex-col justify-end overflow-hidden border-l border-black/[0.06] p-8 lg:col-span-5 lg:flex">
          <GlitchFloraScene
            paletteKey="porcelain"
            seedOffset={0}
            className="absolute inset-0 h-full w-full"
          />
          <div className={`relative z-10 rounded-2xl p-5 ${LIQUID_GLASS_WINDOW}`}>
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#6e6e73]">
              AIVORY MAIL
            </p>
            <p className="mt-1 text-2xl font-semibold tracking-[-0.02em] text-[#1d1d1f]">
              Business email, made effortless
            </p>
          </div>
        </div>
        )}
      </div>
    </div>
  );
}
