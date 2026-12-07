/**
 * Midtrans browser tokenisation and 3-D Secure. Card details go from the
 * browser to Midtrans only; Aivory receives a single-use token.
 */
type Auth = {
  performAuthentication: (url: string) => void;
  onSuccess: () => void;
  onPending: () => void;
  onFailure: (r: { status_message?: string }) => void;
};

declare global {
  interface Window {
    MidtransNew3ds?: {
      getCardToken: (
        card: Record<string, string>,
        cb: {
          onSuccess: (r: { token_id: string }) => void;
          onFailure: (r: { status_message?: string }) => void;
        }
      ) => void;
      authenticate: (url: string, cb: Auth) => void;
    };
  }
}

export function loadMidtrans(key: string, production: boolean): Promise<void> {
  if (window.MidtransNew3ds) return Promise.resolve();
  return new Promise((resolve, reject) => {
    document.getElementById('midtrans-script')?.remove();
    const script = document.createElement('script');
    // The library looks itself up by this exact id to read the key.
    script.id = 'midtrans-script';
    script.src = production
      ? 'https://api.midtrans.com/v2/assets/js/midtrans-new-3ds.min.js'
      : 'https://api.sandbox.midtrans.com/v2/assets/js/midtrans-new-3ds.min.js';
    script.setAttribute('data-environment', production ? 'production' : 'sandbox');
    script.setAttribute('data-client-key', key);
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Could not load the card form'));
    document.head.appendChild(script);
  });
}

export function cardToken(number: string, expiry: string, cvv: string): Promise<string> {
  const lib = window.MidtransNew3ds;
  const [month, year] = expiry.split('/').map((p) => p.trim());
  if (!lib) return Promise.reject(new Error('The card form is not ready'));
  if (!month || !year) return Promise.reject(new Error('Enter the expiry date as MM/YY'));
  return new Promise((resolve, reject) => {
    lib.getCardToken(
      {
        card_number: number.replace(/\D/g, ''),
        card_exp_month: month,
        card_exp_year: year.length === 2 ? `20${year}` : year,
        card_cvv: cvv,
      },
      {
        onSuccess: (r) => resolve(r.token_id),
        onFailure: (r) => reject(new Error(r.status_message || 'That card could not be verified')),
      }
    );
  });
}

export function authenticate3ds(url: string, show: (url: string | null) => void): Promise<void> {
  const lib = window.MidtransNew3ds;
  if (!lib) return Promise.reject(new Error('The card form is not ready'));
  return new Promise((resolve, reject) => {
    lib.authenticate(url, {
      performAuthentication: (frame) => show(frame),
      onSuccess: () => {
        show(null);
        resolve();
      },
      onPending: () => {
        show(null);
        resolve();
      },
      onFailure: (r) => {
        show(null);
        reject(new Error(r.status_message || 'The bank declined the payment'));
      },
    });
  });
}
