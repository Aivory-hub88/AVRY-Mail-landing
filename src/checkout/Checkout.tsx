import { Check } from 'lucide-react';
import { type FormEvent, useCallback, useEffect, useState } from 'react';
import { AivoryMailLogo } from '../components/AivoryMailLogo';
import { signInBody } from '../lib/keySignIn';
import { APPLE_DARK_PILL_BTN, APPLE_GLASS_PILL_BTN } from '../lib/liquidGlass';
import * as api from './api';
import { Payment } from './Payment';
import { DOMAIN, nameProblem, passwordProblem, PRODUCTS, type ProductId, usd } from './rules';
import { Turnstile } from './Turnstile';
import { Field, inputCls, Notice } from './ui';

type View =
  | { step: 'start' }
  | { step: 'loading' }
  | { step: 'pay'; product: ProductId }
  | { step: 'claim' }
  | { step: 'plan' }
  | { step: 'done'; address: string; imapPassword: string | null };

const ADD_ONS: ProductId[] = ['mail_extra_1', 'mail_extra_5', 'mail_extra_10', 'mail_assistant'];

function useNameCheck(name: string) {
  const [state, setState] = useState<{ ok: boolean; message: string } | null>(null);
  useEffect(() => {
    setState(null);
    if (!name) return;
    const problem = nameProblem(name);
    if (problem) {
      setState({ ok: false, message: problem });
      return;
    }
    let stale = false;
    const timer = window.setTimeout(async () => {
      try {
        const out = await api.nameAvailability(name);
        if (!stale)
          setState({
            ok: out.available,
            message: out.available ? `${name}@${DOMAIN} is available` : (out.message ?? 'That name is taken'),
          });
      } catch {
        // The claim after payment still checks it.
      }
    }, 400);
    return () => {
      stale = true;
      window.clearTimeout(timer);
    };
  }, [name]);
  return state;
}

function NameField({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const check = useNameCheck(value);
  return (
    <div>
      <Field label="Your new address">
        <div className="flex items-center rounded-2xl border border-black/[0.12] bg-white pr-4 focus-within:border-[#0066cc]">
          <input
            required
            value={value}
            onChange={(e) => onChange(e.target.value.toLowerCase().replace(/\s|@.*/g, ''))}
            placeholder="yourname"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            className="min-h-12 w-full min-w-0 rounded-2xl bg-transparent px-4 text-[15px] focus:outline-none"
          />
          <span className="shrink-0 text-[15px] text-[#424245]">@{DOMAIN}</span>
        </div>
      </Field>
      {check && (
        <p role="status" className={`mt-1.5 text-xs ${check.ok ? 'text-[#0e8a92]' : 'text-[#d96518]'}`}>
          {check.message}
        </p>
      )}
    </div>
  );
}

export function Checkout({ onBack }: { onBack: () => void }) {
  const [session, setSession] = useState<api.Session | null>(() => api.savedSession());
  const [view, setView] = useState<View>(() => (api.savedSession() ? { step: 'loading' } : { step: 'start' }));
  const [status, setStatus] = useState<api.PlanStatus | null>(null);
  const [mode, setMode] = useState<'new' | 'existing'>('new');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [email, setEmail] = useState('');
  const [accountPassword, setAccountPassword] = useState('');
  const [needsAccountPassword, setNeedsAccountPassword] = useState(false);
  const [turnstile, setTurnstile] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /** Where a signed-in customer belongs depends on what they already have. */
  const route = useCallback(async (s: api.Session) => {
    const next = await api.planStatus(s);
    setStatus(next);
    if (!next.plan_active) setView({ step: 'pay', product: 'mail_annual' });
    else if (next.used_mailboxes === 0) setView({ step: 'claim' });
    else setView({ step: 'plan' });
    return next;
  }, []);

  useEffect(() => {
    const saved = api.savedSession();
    if (!saved) return;
    route(saved).catch(() => {
      api.clearSession();
      setSession(null);
      setView({ step: 'start' });
    });
  }, [route]);

  const start = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (mode === 'new') {
      const problem = nameProblem(name) ?? passwordProblem(password, name);
      if (problem) return setError(problem);
      if (password !== confirm) return setError('The passwords do not match');
    }
    setBusy(true);
    try {
      let signedIn: api.Session;
      if (mode === 'existing' || needsAccountPassword) {
        signedIn = await api.login(email.trim(), needsAccountPassword ? accountPassword : password);
      } else {
        if (!turnstile) throw new Error('Wait for the verification check to finish');
        try {
          signedIn = await api.register(email.trim(), password, turnstile);
        } catch (err) {
          setAttempt((n) => n + 1);
          if (!/already (registered|exists)/i.test((err as Error).message)) throw err;
          try {
            signedIn = await api.login(email.trim(), password);
          } catch {
            setNeedsAccountPassword(true);
            throw new Error('This email already has an Aivory account. Enter its password to continue');
          }
        }
      }
      setSession(signedIn);
      await route(signedIn);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const createMailbox = useCallback(
    async (s: api.Session) => {
      const out = await api.claimMailbox(s, name, password);
      setView({ step: 'done', address: out.address, imapPassword: out.imap_password });
    },
    [name, password]
  );

  /** After a payment: a first purchase goes on to create the mailbox it was chosen for. */
  const paid = useCallback(async () => {
    if (!session) return;
    setError(null);
    setView({ step: 'loading' });
    try {
      const next = await route(session);
      const chosen = !nameProblem(name) && !passwordProblem(password, name);
      if (next.plan_active && next.used_mailboxes === 0 && chosen) await createMailbox(session);
    } catch (e) {
      // The money is taken care of; the mailbox form lets them finish.
      setError((e as Error).message);
      setView({ step: 'claim' });
    }
  }, [session, route, name, password, createMailbox]);

  const claim = async (e: FormEvent) => {
    e.preventDefault();
    if (!session) return;
    setError(null);
    const problem = nameProblem(name) ?? passwordProblem(password, name);
    if (problem) return setError(problem);
    setBusy(true);
    try {
      await createMailbox(session);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const openInbox = async (address: string) => {
    setBusy(true);
    try {
      const res = await fetch('/v1/auth/login', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(await signInBody(address, password)),
      });
      const json = await res.json();
      if (json?.data?.token) {
        localStorage.setItem('aivory_mail_token', json.data.token);
        localStorage.setItem('aivory_mail_email', json.data.email || address);
        window.location.href = '/inbox';
        return;
      }
    } catch {
      // Fall through to the sign-in form.
    }
    window.location.href = '/?signin=1';
  };

  const signOut = () => {
    api.clearSession();
    setSession(null);
    setStatus(null);
    setNeedsAccountPassword(false);
    setError(null);
    setView({ step: 'start' });
  };

  const button = (label: string) => (
    <button
      type="submit"
      disabled={busy}
      className={`min-h-12 w-full rounded-full text-sm font-semibold disabled:opacity-50 ${APPLE_DARK_PILL_BTN}`}
    >
      {busy ? 'Please wait…' : label}
    </button>
  );

  const passwordFields = (
    <>
      <Field label="Password for this mailbox">
        <input
          required
          type="password"
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="At least 8 characters"
          className={inputCls}
        />
      </Field>
      {view.step === 'start' && (
        <Field label="Repeat the password">
          <input
            required
            type="password"
            autoComplete="new-password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            className={inputCls}
          />
        </Field>
      )}
    </>
  );

  return (
    <div className="min-h-screen bg-white font-sans text-[#1d1d1f]">
      <header className="mx-auto flex max-w-lg items-center justify-between px-6 py-6">
        <button type="button" onClick={onBack} aria-label="Back to Aivory Mail">
          <AivoryMailLogo size="md" />
        </button>
        {session && view.step !== 'done' && (
          <button type="button" onClick={signOut} className="text-xs font-medium text-[#6e6e73]">
            {session.email ? `${session.email} · ` : ''}Sign out
          </button>
        )}
      </header>

      <main className="mx-auto max-w-lg px-6 pb-20 pt-4">
        {view.step === 'loading' && <p className="py-20 text-center text-sm text-[#6e6e73]">One moment…</p>}

        {view.step === 'start' && (
          <>
            <h1 className="text-3xl font-bold tracking-[-0.03em]">
              {mode === 'new' ? 'Get your Aivory Mail address' : 'Sign in to your plan'}
            </h1>
            <p className="mt-1.5 text-sm text-[#6e6e73]">
              15 mailboxes · <strong className="font-semibold text-[#1d1d1f]">{usd(15)} a year</strong>
            </p>
            <form onSubmit={start} className="mt-6 space-y-4">
              {mode === 'new' && <NameField value={name} onChange={setName} />}
              {mode === 'new' && passwordFields}
              <Field label={mode === 'new' ? 'Your current email, for receipts' : 'Billing email'}>
                <input
                  required
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setNeedsAccountPassword(false);
                  }}
                  placeholder="you@example.com"
                  className={inputCls}
                />
              </Field>
              {mode === 'existing' && (
                <Field label="Password">
                  <input
                    required
                    type="password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={inputCls}
                  />
                </Field>
              )}
              {needsAccountPassword && mode === 'new' && (
                <Field label="Password of your Aivory account">
                  <input
                    required
                    type="password"
                    autoComplete="current-password"
                    value={accountPassword}
                    onChange={(e) => setAccountPassword(e.target.value)}
                    className={inputCls}
                  />
                </Field>
              )}
              {mode === 'new' && !needsAccountPassword && <Turnstile attempt={attempt} onToken={setTurnstile} />}
              {error && <Notice>{error}</Notice>}
              {button(mode === 'new' ? 'Continue to payment' : 'Sign in')}
            </form>
            <button
              type="button"
              onClick={() => {
                setMode(mode === 'new' ? 'existing' : 'new');
                setError(null);
              }}
              className="mt-5 w-full text-center text-xs font-medium text-[#0066cc]"
            >
              {mode === 'new' ? 'Already bought a plan? Sign in to manage it' : 'New here? Get an address'}
            </button>
          </>
        )}

        {view.step === 'pay' && session && (
          <>
            {view.product !== 'mail_annual' && (
              <button
                type="button"
                onClick={() => setView({ step: 'plan' })}
                className="mb-4 text-xs font-medium text-[#6e6e73]"
              >
                ← Your plan
              </button>
            )}
            <h1 className="mb-6 text-3xl font-bold tracking-[-0.03em]">Payment</h1>
            <Payment key={view.product} session={session} product={view.product} onPaid={paid} />
          </>
        )}

        {view.step === 'claim' && (
          <>
            <h1 className="text-3xl font-bold tracking-[-0.03em]">Create your mailbox</h1>
            <p className="mt-1.5 text-sm text-[#6e6e73]">Your plan is active</p>
            <form onSubmit={claim} className="mt-6 space-y-4">
              <NameField value={name} onChange={setName} />
              {passwordFields}
              {error && <Notice>{error}</Notice>}
              {button('Create mailbox')}
            </form>
          </>
        )}

        {view.step === 'plan' && status && (
          <>
            <h1 className="text-3xl font-bold tracking-[-0.03em]">Your plan</h1>
            <p className="mt-1.5 text-sm text-[#6e6e73]">
              {status.used_mailboxes} of {status.max_mailboxes} mailboxes used
              {status.plan_expires_at ? ` · until ${new Date(status.plan_expires_at).toLocaleDateString('en-GB')}` : ''}
            </p>
            <ul className="mt-5 divide-y divide-black/[0.07] rounded-2xl bg-[#f5f5f7] px-4">
              {status.mailboxes.map((m) => (
                <li key={m.address} className="break-all py-3 text-sm font-medium">
                  {m.address}
                </li>
              ))}
            </ul>
            <div className="mt-4 flex gap-3">
              <a
                href="/inbox"
                className={`inline-flex min-h-11 flex-1 items-center justify-center rounded-full text-sm font-semibold ${APPLE_DARK_PILL_BTN}`}
              >
                Open inbox
              </a>
              {status.used_mailboxes < status.max_mailboxes && (
                <button
                  type="button"
                  onClick={() => {
                    setName('');
                    setPassword('');
                    setError(null);
                    setView({ step: 'claim' });
                  }}
                  className={`min-h-11 flex-1 rounded-full text-sm font-semibold ${APPLE_GLASS_PILL_BTN}`}
                >
                  Add a mailbox
                </button>
              )}
            </div>
            <h2 className="mt-8 text-sm font-semibold">Add-ons</h2>
            <ul className="mt-2 divide-y divide-black/[0.07]">
              {ADD_ONS.map((id) => (
                <li key={id} className="flex items-center justify-between gap-3 py-3">
                  <div>
                    <p className="text-sm font-semibold">{PRODUCTS[id].name}</p>
                    <p className="text-xs text-[#6e6e73]">
                      {usd(PRODUCTS[id].usd)} · {PRODUCTS[id].note.toLowerCase()}
                    </p>
                  </div>
                  {id === 'mail_assistant' && status.assistant_active ? (
                    <span className="text-xs font-semibold text-[#0e8a92]">Active</span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setView({ step: 'pay', product: id })}
                      className={`rounded-full px-5 py-2 text-xs font-semibold ${APPLE_GLASS_PILL_BTN}`}
                    >
                      Add
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </>
        )}

        {view.step === 'done' && (
          <div className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#0e8a92] text-white">
              <Check className="h-7 w-7" aria-hidden="true" />
            </div>
            <h1 className="mt-5 text-3xl font-bold tracking-[-0.03em]">Your mailbox is ready</h1>
            <p className="mt-2 break-all text-base font-semibold">{view.address}</p>
            {view.imapPassword && (
              <div className="mt-5 rounded-2xl bg-[#f5f5f7] p-4 text-left">
                <p className="text-xs text-[#6e6e73]">Password for mail apps (IMAP), shown only once</p>
                <p className="mt-1 break-all font-mono text-sm font-semibold">{view.imapPassword}</p>
              </div>
            )}
            <button
              type="button"
              disabled={busy}
              onClick={() => void openInbox(view.address)}
              className={`mt-6 min-h-12 w-full rounded-full text-sm font-semibold disabled:opacity-50 ${APPLE_DARK_PILL_BTN}`}
            >
              Open inbox
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
