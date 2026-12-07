import type { ReactNode } from 'react';

export const inputCls =
  'min-h-12 w-full rounded-2xl border border-black/[0.12] bg-white px-4 py-3 text-[15px] text-[#1d1d1f] placeholder:text-[#86868b] focus:border-[#0066cc] focus:outline-none';

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-[#424245]">{label}</span>
      {children}
    </label>
  );
}

export function Notice({ children }: { children: ReactNode }) {
  return (
    <p role="alert" className="rounded-2xl border border-[#d96518]/30 bg-[#d96518]/[0.07] px-4 py-3 text-sm">
      {children}
    </p>
  );
}
