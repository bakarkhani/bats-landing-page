import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CRAFTSMANSHIP_STEPS } from '../data/storeData';

export const Layer04Craftsmanship: React.FC = () => {
  const scrollToCommunity = () => {
    const el = document.getElementById('layer-5');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="layer-4"
      className="layer-section flex flex-col justify-between bg-[#591C32] px-4 py-10 text-[#F7F4ED] sm:px-8 lg:px-10 lg:py-14 xl:pr-[64px]"
    >
      <div className="relative z-20 grid flex-1 grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">
        <div className="flex flex-col justify-between">
          <div>
            <p className="text-[11px] font-bold tracking-[0.14em] text-[#B38B59] uppercase">
              04 / CRAFTSMANSHIP
            </p>
            <h2 className="font-serif-display mt-1 text-[clamp(2.25rem,4vw,3.5rem)] leading-[0.98] font-normal tracking-tight text-[#F7F4ED]">
              Built to Perform.
            </h2>
            <p className="mt-2.5 max-w-md text-xs leading-relaxed text-[#D8C6AE] sm:text-sm">
              Every piece is inspected for grain density, balance, and
              match-day durability before dispatch.
            </p>
          </div>

          <div className="relative mt-6 pb-4">
            <div className="aspect-[4/3] w-[88%] overflow-hidden rounded-xl border border-[#D8C6AE]/25">
              <img
                src="/images/craft-workshop.jpg"
                alt="Master craftsman knocking and oiling an English willow cricket bat"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="absolute right-0 bottom-0 z-10 h-28 w-28 overflow-hidden rounded-xl border-4 border-[#591C32] bg-[#591C32] shadow-xl sm:h-36 sm:w-36 lg:right-4">
              <img
                src="/images/craft-detail.jpg"
                alt="Hand-stitched red leather cricket ball and bound cane handle"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <div className="divide-y divide-[#D8C6AE]/25 border-y border-[#D8C6AE]/25">
            {CRAFTSMANSHIP_STEPS.map((step) => (
              <div
                key={step.num}
                className="grid grid-cols-12 items-start gap-4 py-6 lg:py-8"
              >
                <span className="col-span-3 text-[clamp(2rem,3.4vw,3rem)] leading-none font-light tracking-tight text-[#B38B59]">
                  {step.num}
                </span>
                <div className="col-span-9">
                  <h3 className="text-base font-bold text-[#F7F4ED] sm:text-lg">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#D8C6AE] sm:text-sm">
                    {step.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="relative z-20 mt-8 flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-[#D8C6AE]/25 pt-4 text-xs">
        <div className="text-[#D8C6AE]">
          <span className="tabular-price font-bold text-[#F7F4ED]">04 / 06</span>
          <span className="ml-3">Craft &amp; Materials</span>
        </div>

        <button
          type="button"
          onClick={scrollToCommunity}
          className="inline-flex items-center gap-1.5 rounded-md bg-[#9E243D] px-5 py-2.5 text-xs font-bold tracking-wide text-[#F7F4ED] transition hover:bg-[#32101D]"
        >
          <span>Explore Workshop Process</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </section>
  );
};
