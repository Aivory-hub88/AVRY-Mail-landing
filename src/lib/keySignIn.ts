// What the sign-in form may send. Mailboxes with encryption never send their
// password: a key derived from it goes instead. This must stay identical to
// web/components/mailKeys.ts and keySignIn.ts in the AVRY-Mail repository.

import { argon2id } from 'hash-wasm';

type KdfParams = { salt: string; iterations: number; memory_kib: number; parallelism: number };

const toHex = (bytes: Uint8Array) => Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
const fromHex = (hex: string) => new Uint8Array((hex.match(/../g) || []).map((h) => parseInt(h, 16)));
const remembered = (email: string) => `aivory_mail_keymode:${email.trim().toLowerCase()}`;

export async function deriveAuthKey(password: string, kdf: KdfParams): Promise<string> {
  // A server asking for weaker settings than ours would make guessing cheap.
  if (kdf.iterations < 3 || kdf.memory_kib < 65536 || fromHex(kdf.salt).length < 16) {
    throw new Error('The server sent unsafe key settings.');
  }
  const master = await argon2id({
    password: password.normalize('NFKC'), salt: fromHex(kdf.salt), iterations: kdf.iterations,
    memorySize: kdf.memory_kib, parallelism: kdf.parallelism, hashLength: 32, outputType: 'binary',
  });
  const key = await crypto.subtle.importKey('raw', new Uint8Array(master), 'HKDF', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    { name: 'HKDF', hash: 'SHA-256', salt: new Uint8Array(0), info: new TextEncoder().encode('aivory-mail/password/auth') },
    key, 256,
  );
  return toHex(new Uint8Array(bits));
}

export async function signInBody(email: string, password: string): Promise<Record<string, string>> {
  const res = await fetch('/v1/auth/kdf', {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email }),
  });
  if (!res.ok) throw new Error("Couldn't reach the server. Try again.");
  const mode = (await res.json()).data ?? {};
  if (mode.mode === 'key' && mode.kdf) {
    const auth_key = await deriveAuthKey(password, mode.kdf);
    localStorage.setItem(remembered(email), '1');
    return { email, auth_key };
  }
  // Once seen using encryption, the password is never sent again.
  if (localStorage.getItem(remembered(email))) {
    throw new Error('This address signs in with encryption, but the server asked for your password. Nothing was sent. Please contact Aivory.');
  }
  return { email, password };
}
