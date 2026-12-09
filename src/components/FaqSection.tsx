import { Plus } from 'lucide-react';
import { FAQ } from '../lib/faq';

export function FaqSection() {
  return (
    <section id="faq" className="scroll-mt-20 bg-white pb-20 pt-4 sm:pb-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="max-w-3xl text-[36px] font-semibold tracking-[-0.03em] leading-[1.08] text-[#1d1d1f] sm:text-[50px]">
          Questions, answered.
        </h2>
        <div className="mt-10 overflow-hidden rounded-[28px] bg-[#f5f5f7] px-6 sm:px-10">
          {FAQ.map((item) => (
            <details key={item.q} className="group border-b border-black/[0.08] last:border-b-0">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 text-[17px] font-semibold tracking-[-0.012em] text-[#1d1d1f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0071e3] sm:text-[19px] [&::-webkit-details-marker]:hidden">
                {item.q}
                <Plus
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 text-[#6e6e73] transition-transform duration-200 group-open:rotate-45"
                />
              </summary>
              <p className="max-w-3xl pb-6 text-[15px] leading-relaxed text-[#6e6e73] sm:text-[16px]">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
