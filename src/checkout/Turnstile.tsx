import { useEffect, useRef } from 'react';

// Public site key, the same widget aivory.uk uses for sign-up.
const SITE_KEY = '0x4AAAAAAESmFOravtG7NiWO';

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, opts: Record<string, unknown>) => string;
      remove: (id: string) => void;
    };
  }
}

function load(): Promise<void> {
  if (window.turnstile) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Could not load the verification check'));
    document.head.appendChild(script);
  });
}

/** Tokens are single use: change `attempt` to get a fresh one. */
export function Turnstile({ attempt, onToken }: { attempt: number; onToken: (t: string | null) => void }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let id: string | null = null;
    let gone = false;
    onToken(null);
    load()
      .then(() => {
        if (gone || !box.current || !window.turnstile) return;
        id = window.turnstile.render(box.current, {
          sitekey: SITE_KEY,
          action: 'signup',
          theme: 'light',
          callback: (token: string) => onToken(token),
          'expired-callback': () => onToken(null),
        });
      })
      .catch(() => onToken(null));
    return () => {
      gone = true;
      if (id) window.turnstile?.remove(id);
    };
  }, [attempt, onToken]);

  return <div ref={box} className="flex min-h-[65px] justify-center" />;
}
