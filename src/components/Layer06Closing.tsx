import React, { useState } from 'react';
import {
  Truck,
  RefreshCw,
  CreditCard,
  SearchCheck,
  Plus,
  Minus,
  ArrowRight,
  ArrowUp,
} from 'lucide-react';
import {
  TRUST_BAR,
  FAQS,
  STORE_CONFIG,
  buildWhatsAppUrl,
} from '../data/storeData';

const trustIcons = {
  delivery: <Truck className="h-4 w-4 text-[#591C32]" />,
  exchange: <RefreshCw className="h-4 w-4 text-[#591C32]" />,
  payment: <CreditCard className="h-4 w-4 text-[#591C32]" />,
  inspection: <SearchCheck className="h-4 w-4 text-[#591C32]" />,
};

export const Layer06Closing: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);

  const specialistWaUrl = buildWhatsAppUrl(
    'Assalam-o-Alaikum Rehmani Sports, I have a question before ordering.'
  );

  const scrollToTop = () => {
    const el = document.getElementById('layer-1');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="layer-6"
      className="layer-section flex flex-col justify-between bg-[#F7F4ED] xl:pr-[44px]"
    >
      <div className="relative z-20 flex flex-1 flex-col justify-between px-4 py-10 sm:px-8 lg:px-10 lg:py-12">
        <div>
          <p className="text-[11px] font-bold tracking-[0.14em] text-[#591C32] uppercase">
            06 / POLICIES &amp; FAQ
          </p>
          <h2 className="font-serif-display mt-1 text-[clamp(2rem,3.6vw,3.2rem)] leading-[0.98] font-normal tracking-tight text-[#252D29]">
            Before Your Next Game.
          </h2>
        </div>

        <div className="my-6 grid grid-cols-1 divide-y divide-[#D8C6AE] border-y border-[#D8C6AE] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {TRUST_BAR.map((item) => (
            <div
              key={item.num}
              className="flex items-start gap-3 py-4 sm:px-4 first:sm:pl-0"
            >
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FFFFFF] ring-1 ring-[#D8C6AE]">
                {trustIcons[item.icon]}
              </span>
              <div>
                <p className="text-xs font-bold text-[#252D29]">
                  <span className="mr-1.5 text-[#B38B59]">{item.num}</span>
                  {item.title}
                </p>
                <p className="mt-0.5 text-[11px] text-[#252D29]/70">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-8 pt-2 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <a
                href={specialistWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-[#9E243D] bg-[#FFFFFF] px-4 py-2.5 text-xs font-bold text-[#9E243D] transition hover:bg-[#9E243D] hover:text-[#FFFFFF]"
              >
                <span>Still have a question? Chat with our gear specialist</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="mt-6 hidden text-xs text-[#252D29]/70 lg:block">
              <span className="tabular-price font-bold text-[#591C32]">
                06 / 06
              </span>
              <span className="ml-3">Policies &amp; Closing</span>
            </div>
          </div>

          <div className="divide-y divide-[#D8C6AE] rounded-2xl border border-[#D8C6AE] bg-[#FFFFFF] px-5 lg:col-span-7">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="py-3.5">
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="text-xs font-bold text-[#252D29] sm:text-sm">
                      {faq.question}
                    </span>
                    {isOpen ? (
                      <Minus className="h-4 w-4 shrink-0 text-[#9E243D]" />
                    ) : (
                      <Plus className="h-4 w-4 shrink-0 text-[#9E243D]" />
                    )}
                  </button>

                  {isOpen && (
                    <p className="mt-2 pr-6 text-xs leading-relaxed text-[#252D29]/75">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <footer className="relative z-20 flex shrink-0 flex-col bg-[#32101D] text-[#F7F4ED]">
        <div className="grid grid-cols-1 items-center gap-6 px-4 py-8 sm:px-8 lg:grid-cols-12 lg:px-10">
          <div className="overflow-hidden rounded-xl border border-[#D8C6AE]/15 lg:col-span-6">
            <img
              src="/images/closing-studio.jpg"
              alt="Willow cricket bat, leather ball, and shuttlecock on travertine in warm dusk light"
              className="h-44 w-full object-cover object-center sm:h-52"
            />
          </div>

          <div className="flex flex-col items-start justify-center lg:col-span-6 lg:pl-8">
            <h3 className="font-serif-display text-[clamp(2rem,3.4vw,2.85rem)] leading-none tracking-wide uppercase">
              THE GAME NEVER ENDS.
            </h3>
            <p className="mt-2 text-xs text-[#D8C6AE] sm:text-sm">
              Whatever you play, wherever you play — make every game count.
            </p>
            <button
              type="button"
              onClick={scrollToTop}
              className="mt-5 inline-flex items-center gap-2 rounded-md bg-[#9E243D] px-6 py-3 text-xs font-bold tracking-wide text-[#F7F4ED] transition hover:bg-[#F7F4ED] hover:text-[#32101D]"
            >
              <span>Find Your Next Game</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 bg-[#252D29] px-4 py-3 text-[11px] text-[#D8C6AE] sm:px-8 lg:px-10">
          <span className="font-condensed text-sm font-bold tracking-wider text-[#F7F4ED] uppercase">
            {STORE_CONFIG.brandName}
          </span>
          <span>Cricket · Badminton · Football · Volleyball</span>
          <span>© Rehmani Sports. All rights reserved.</span>
        </div>
      </footer>
    </section>
  );
};
