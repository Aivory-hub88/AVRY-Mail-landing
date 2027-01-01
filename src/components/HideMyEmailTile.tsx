import { ShieldMaskIcon } from './AivoryMailIcons';

/** Addresses in the form the webmail makes them: the label, a dot and five random characters. */
const ALIASES = [
  { label: 'News', address: 'maple.harbor27@aivorymail.com', active: true },
  { label: 'Vendor', address: 'quiet.meadow84@aivorymail.com', active: true },
  { label: 'Shop', address: 'calm.ferry39@aivorymail.com', active: false },
];

export function HideMyEmailTile() {
  return (
    <article
      id="hide-my-email"
      className="mt-5 grid scroll-mt-20 grid-cols-1 items-center overflow-hidden rounded-[28px] bg-[#f8fafc] md:grid-cols-12"
    >
      <div className="p-8 sm:p-12 md:col-span-6">
        <ShieldMaskIcon className="-ml-2 h-11 w-11" />
        <h3 className="mt-5 text-[28px] font-semibold leading-[1.12] tracking-[-0.025em] text-[#0f172a] sm:text-[34px]">
          Give out aliases. Keep your real address off every list.
        </h3>
        <p className="mt-4 text-[15.5px] leading-[1.65] text-[#475569]">
          Spin up a <strong className="font-semibold text-[#0f172a]">unique Hide My Email address</strong>{' '}
          for every signup, vendor, or newsletter. Replies leave from the alias, so your real
          address stays invisible. If one leaks or gets noisy,{' '}
          <strong className="font-semibold text-[#0f172a]">pause it in one click</strong>.
        </p>
      </div>

      <figure className="px-5 pb-8 sm:px-10 sm:pb-12 md:col-span-6 md:py-12 md:pl-0">
        <figcaption className="sr-only">
          An email being sent from a Hide My Email address, and a list of three addresses, one of them paused.
        </figcaption>
        <div
          aria-hidden="true"
          className="overflow-hidden rounded-[20px] bg-white text-[13px] text-[#1d1d1f] shadow-[0_0_0_1px_rgba(15,23,42,0.06),0_24px_48px_-20px_rgba(15,23,42,0.22)]"
        >
          <div className="flex items-center gap-2 px-5 py-4 sm:gap-3">
            <span className="shrink-0 text-[#6e6e73]">From</span>
            <span className="min-w-0 flex-1 truncate">{ALIASES[0].address}</span>
            <span className="flex shrink-0 items-center gap-1.5 text-[12px] font-medium">
              <ShieldMaskIcon className="h-[18px] w-[18px]" />
              Masked
            </span>
          </div>
          <div className="border-t border-black/[0.07] px-5 pb-2 pt-4">
            <div className="font-semibold">Hide My Email</div>
            <ul className="mt-1 divide-y divide-black/[0.06]">
              {ALIASES.map((alias) => (
                <li key={alias.address} className="flex items-center gap-3 py-3">
                  <ShieldMaskIcon active={alias.active} className="h-6 w-6 shrink-0" />
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium">{alias.label}</span>
                    <span className="block truncate text-[12px] text-[#6e6e73]">{alias.address}</span>
                  </span>
                  <span className={`shrink-0 text-[12px] ${alias.active ? 'text-[#1d1d1f]' : 'text-[#6e6e73]'}`}>
                    {alias.active ? 'Active' : 'Paused'}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </figure>
    </article>
  );
}
