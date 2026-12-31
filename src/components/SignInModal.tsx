import { ArrowRight, ArrowUpRight, Eye, EyeOff, Fingerprint, X } from 'lucide-react';
import { type FormEvent, useEffect, useRef, useState } from 'react';
import { inApp, passkeysAvailable, webPurchase } from '../lib/appMode';
import { SITE_ORIGIN } from '../lib/hosts';
import { signInBody } from '../lib/keySignIn';
import { AivoryMailLogo } from './AivoryMailLogo';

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
          // The API's wording asks to renew, which an app may not do.
          setErrorMessage(
            inApp && json?.code === 'account_expired'
              ? "This account's subscription has ended. Mail sent to you is still being kept."
              : json?.error || 'Invalid mailbox address or password.',
          );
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
          : 'fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-md sm:p-6'
      }
    >
      <div
        className={
          inApp
            ? 'm-auto w-full max-w-md p-6'
            : 'relative max-h-[94vh] w-full max-w-[440px] overflow-y-auto rounded-[28px] border border-black/[0.08] bg-white p-8 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.3)] sm:p-10'
        }
      >
        {!inApp && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full text-[#6e6e73] transition-colors hover:bg-[#f5f5f7] hover:text-[#1d1d1f]"
          >
            <X className="h-4 w-4" />
          </button>
        )}

        <div className="mx-auto w-full">
          <div className="text-center">
            <h2
              id="aivory-auth-title"
              className="flex flex-col items-center gap-3 text-[24px] font-medium tracking-[-0.02em] text-[#1d1d1f] sm:text-[26px]"
            >
              <span>Sign in to</span>
              <AivoryMailLogo size="lg" />
            </h2>
          </div>

          {expired && (
            <p role="status" className="mt-5 rounded-xl bg-amber-500/10 px-4 py-2.5 text-center text-xs font-medium text-amber-800">
              Your session has expired. Please sign in again.
            </p>
          )}

          <form action="/auth" method="POST" onSubmit={handleSubmit} className="mt-7 space-y-4">
            <div>
              <label
                htmlFor="auth-email"
                className="mb-1.5 block text-[13px] font-medium text-[#1d1d1f]"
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
                className="min-h-11 w-full rounded-xl border border-[#d2d2d7] bg-white px-3.5 text-[15px] text-[#1d1d1f] placeholder:text-[#86868b] transition-colors focus:border-[#0071e3] focus:outline-none focus:ring-2 focus:ring-[#0071e3]/15"
              />
            </div>

            <div>
              <label
                htmlFor="auth-password"
                className="mb-1.5 block text-[13px] font-medium text-[#1d1d1f]"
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
                  className="min-h-11 w-full rounded-xl border border-[#d2d2d7] bg-white pl-3.5 pr-11 text-[15px] text-[#1d1d1f] transition-colors focus:border-[#0071e3] focus:outline-none focus:ring-2 focus:ring-[#0071e3]/15"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-pressed={showPassword}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2 inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#6e6e73] hover:text-[#1d1d1f]"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="space-y-2 pt-0.5 text-[13px] text-[#6e6e73]">
              <label htmlFor="save-device" className="flex cursor-pointer items-center gap-2.5">
                <input
                  id="save-device"
                  name="save_device"
                  type="checkbox"
                  checked={saveDevice}
                  onChange={(e) => setSaveDevice(e.target.checked)}
                  className="h-4 w-4 rounded accent-[#0071e3]"
                />
                <span>Keep me signed in on this device</span>
              </label>

              <label
                htmlFor="create-passkey"
                className={passkeysAvailable ? 'flex cursor-pointer items-center gap-2.5' : 'hidden'}
              >
                <input
                  id="create-passkey"
                  name="create_passkey"
                  type="checkbox"
                  checked={createPasskey}
                  onChange={(e) => setCreatePasskey(e.target.checked)}
                  className="h-4 w-4 rounded accent-[#0071e3]"
                />
                <span>Register passkey (Touch ID / Face ID)</span>
              </label>
            </div>

            <div className="space-y-2.5 pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-[#0071e3] px-5 text-[15px] font-medium text-white transition-all hover:bg-[#0077ed] active:scale-[0.99] disabled:opacity-60"
              >
                {submitting ? 'Signing In…' : 'Sign In'}
              </button>

              <button
                type="button"
                disabled={submitting}
                onClick={handlePasskeySignIn}
                hidden={!passkeysAvailable}
                className={`${passkeysAvailable ? 'inline-flex' : 'hidden'} min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#d2d2d7] bg-white px-5 text-[14px] font-medium text-[#1d1d1f] transition-colors hover:bg-[#f5f5f7] disabled:opacity-60`}
              >
                <Fingerprint className="h-4 w-4 text-[#0071e3]" aria-hidden="true" />
                Sign in with a passkey
              </button>
            </div>

            {(errorMessage || statusMessage) && (
              <p
                role="status"
                aria-live="polite"
                className={`rounded-xl px-4 py-2.5 text-center text-xs font-medium ${
                  errorMessage
                    ? 'bg-red-500/10 text-red-700'
                    : 'bg-[#f5f5f7] text-[#1d1d1f]'
                }`}
              >
                {errorMessage || statusMessage}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-[12px] text-[#6e6e73]">
              <a href="/forgot" className="text-[#0071e3] hover:underline">
                Forgot password?
              </a>
              <a href="/recover" className="text-[#0071e3] hover:underline">
                Use recovery key
              </a>
              <a href="/claim" className="text-[#0071e3] hover:underline">
                Activate domain invite
              </a>
            </div>
          </form>

          {webPurchase && (
            <div className="mt-6 border-t border-black/[0.06] pt-5 text-center text-[13px] text-[#6e6e73]">
              Need a workspace?{' '}
              {/* Outside the app's own hosts, so the app opens it in the browser. */}
              <a
                href={`${SITE_ORIGIN}/checkout`}
                className="inline-flex items-center gap-1 font-medium text-[#0071e3] hover:underline"
              >
                Get Aivory Mail on the web
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          )}

          {!inApp && (
            <div className="mt-6 border-t border-black/[0.06] pt-5 text-center text-[13px] text-[#6e6e73]">
              Need a workspace?{' '}
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onGoToCheckout();
                }}
                className="inline-flex items-center gap-1 font-medium text-[#0071e3] hover:underline"
              >
                Get 15 mailboxes ($35/yr)
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
