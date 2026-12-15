import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { FIELD_STORIES, FOUNDER_PROOF } from '../data/storeData';

export const Layer05Community: React.FC = () => {
  const [offset, setOffset] = useState(0);

  const rotatedStories = FIELD_STORIES.map(
    (_, idx) => FIELD_STORIES[(idx + offset) % FIELD_STORIES.length]
  );

  const cycleStories = (dir: -1 | 1) => {
    setOffset(
      (prev) => (prev + dir + FIELD_STORIES.length) % FIELD_STORIES.length
    );
  };

  return (
    <section
      id="layer-5"
      className="layer-section flex flex-col justify-between border-b border-[#D8C6AE] bg-[#F7F4ED] px-4 py-10 sm:px-8 lg:px-10 lg:py-14 xl:pr-[64px]"
    >
      <div className="relative z-20 shrink-0">
        <p className="text-[11px] font-bold tracking-[0.14em] text-[#747B60] uppercase">
          05 / ON THE FIELD
        </p>
        <h2 className="font-serif-display mt-1 text-[clamp(2.25rem,4vw,3.5rem)] leading-[0.98] font-normal tracking-tight text-[#252D29]">
          Tested on the Ground.
        </h2>
        <p className="mt-2 max-w-md text-xs leading-relaxed text-[#252D29]/75 sm:text-sm">
          Equipment trusted by players, clubs, and academies across Pakistan.
        </p>
      </div>

      <div className="relative z-20 my-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
        {rotatedStories.map((story) => (
          <article
            key={story.id}
            className="flex flex-col justify-between rounded-2xl border border-[#D8C6AE]/70 bg-[#FFFFFF] p-3.5 shadow-xs"
          >
            <div className="aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#F7F4ED]">
              <img
                src={story.imageUrl}
                alt={story.location}
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>

            <div className="mt-3.5">
              <span className="inline-block rounded-full bg-[#747B60]/15 px-2.5 py-0.5 text-[10px] font-bold tracking-[0.1em] text-[#747B60] uppercase">
                {story.code}
              </span>
              <h3 className="mt-1.5 text-sm font-bold text-[#252D29]">
                {story.location}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#252D29]/75">
                {story.quote}
              </p>
            </div>
          </article>
        ))}

        <div className="flex flex-col justify-between gap-4">
          <div className="flex flex-1 flex-col justify-between rounded-2xl border border-[#D8C6AE] bg-[#D8C6AE]/35 p-5">
            <div>
              <span className="font-serif-display block text-5xl leading-none text-[#9E243D]">
                “
              </span>
              <p className="mt-2 text-xs leading-relaxed text-[#252D29] sm:text-sm">
                {FOUNDER_PROOF.quote.replace(/^“|”$/g, '')}
              </p>
            </div>
            <p className="mt-4 text-[11px] font-bold text-[#591C32]">
              {FOUNDER_PROOF.author}
            </p>
          </div>

          <div className="flex flex-1 flex-col justify-between rounded-2xl border border-[#D8C6AE] bg-[#FFFFFF] p-5">
            <div className="space-y-3">
              {FOUNDER_PROOF.stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className={
                    i > 0 ? 'border-t border-[#D8C6AE]/60 pt-2.5' : ''
                  }
                >
                  <p className="tabular-price text-2xl font-extrabold text-[#591C32]">
                    {stat.value}
                  </p>
                  <p className="text-[11px] font-medium text-[#252D29]/70">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => cycleStories(1)}
              className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-md border border-[#9E243D] px-3.5 py-2 text-[11px] font-bold text-[#9E243D] transition hover:bg-[#9E243D] hover:text-white"
            >
              <span>View Club Stories</span>
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>

      <div className="relative z-20 flex shrink-0 items-center justify-between border-t border-[#D8C6AE] pt-4 text-xs text-[#252D29]/70">
        <div>
          <span className="tabular-price font-bold text-[#591C32]">05 / 06</span>
          <span className="ml-3">Community &amp; Proof</span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => cycleStories(-1)}
            aria-label="Previous story"
            className="rounded-full border border-[#D8C6AE] bg-white p-1.5 text-[#252D29] transition hover:border-[#9E243D] hover:text-[#9E243D]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => cycleStories(1)}
            aria-label="Next story"
            className="rounded-full border border-[#D8C6AE] bg-white p-1.5 text-[#252D29] transition hover:border-[#9E243D] hover:text-[#9E243D]"
          >
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
};
