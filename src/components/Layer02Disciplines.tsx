import React, { useState } from 'react';
import { Search, ShoppingBag, ArrowRight } from 'lucide-react';
import {
  DISCIPLINES,
  STORE_CONFIG,
  type CategoryId,
} from '../data/storeData';

interface Layer02DisciplinesProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenSearch: () => void;
  onExploreDiscipline: (category: CategoryId) => void;
}

const DISCIPLINE_COLORS: Record<CategoryId, string> = {
  Cricket: '#B38B59',
  Badminton: '#9E243D',
  Football: '#747B60',
  Volleyball: '#591C32',
  Accessories: '#591C32',
};

export const Layer02Disciplines: React.FC<Layer02DisciplinesProps> = ({
  cartCount,
  onOpenCart,
  onOpenSearch,
  onExploreDiscipline,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeDiscipline = DISCIPLINES[activeIdx];
  const activeColor = DISCIPLINE_COLORS[activeDiscipline.id];

  return (
    <section
      id="layer-2"
      className="layer-section flex flex-col justify-between border-b border-[#D8C6AE]/70 bg-[#F7F4ED] px-4 py-10 sm:px-8 lg:px-10 lg:py-12 xl:pr-[64px]"
    >
      <div className="relative z-20 flex shrink-0 items-center justify-between border-b border-[#D8C6AE]/60 pb-4">
        <span className="font-condensed text-xl font-extrabold tracking-wide text-[#591C32] uppercase">
          {STORE_CONFIG.shortBrand}
        </span>

        <div className="flex items-center gap-3 text-[#252D29]">
          <button
            type="button"
            onClick={onOpenSearch}
            className="p-1.5 transition hover:text-[#9E243D]"
            aria-label="Search catalog"
          >
            <Search className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onOpenCart}
            className="relative p-1.5 transition hover:text-[#9E243D]"
            aria-label={`Open bag with ${cartCount} items`}
          >
            <ShoppingBag className="h-4 w-4" />
            {cartCount > 0 && (
              <span className="tabular-price absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#9E243D] px-1 text-[9px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      <div className="relative z-20 grid flex-1 grid-cols-1 gap-8 pt-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-0">
        <div className="relative flex flex-col justify-between border-b border-[#D8C6AE]/50 pb-6 md:border-b-0 lg:pr-6">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#B38B59] uppercase">
              Every sport, every passion
            </p>
            <h2 className="mt-1 text-[clamp(1.85rem,3vw,2.6rem)] leading-[1.08] font-medium tracking-tight text-[#252D29]">
              Sports Disciplines
            </h2>
            <p className="mt-2 max-w-[270px] text-xs leading-relaxed text-[#252D29]/75 sm:text-sm">
              Hand-selected willow bats, court rackets, and match balls
              engineered for serious play.
            </p>
          </div>

          <div className="relative mt-8 flex items-end gap-2 pl-2 lg:mt-0 lg:pl-0">
            <div className="relative z-10 flex items-end">
              <img
                src="/images/hero-bat.jpg"
                alt="Cricket Willow Bat"
                className="h-44 w-auto -rotate-12 object-contain mix-blend-multiply sm:h-52 lg:h-60"
              />
              <img
                src="/images/hero-ball.jpg"
                alt="Match Leather Ball"
                className="-ml-4 mb-1 h-14 w-14 object-contain mix-blend-multiply sm:h-16 sm:w-16"
              />
            </div>

            <div className="relative z-0 ml-2 pb-3">
              <span
                style={{ backgroundColor: DISCIPLINE_COLORS.Cricket }}
                className="font-condensed inline-block -rotate-12 px-2.5 py-0.5 text-4xl leading-none font-extrabold text-[#F7F4ED] sm:text-5xl"
              >
                02
              </span>
              <p className="mt-2 -rotate-12 text-xs font-semibold text-[#591C32]">
                {activeDiscipline.featuredSub}
              </p>
              <p className="-rotate-12 text-lg font-bold leading-tight text-[#252D29] sm:text-xl">
                {activeDiscipline.featuredTitle}
              </p>
              <button
                type="button"
                onClick={() => onExploreDiscipline(activeDiscipline.id)}
                className="mt-3 inline-flex -rotate-12 items-center gap-1 text-[11px] font-bold text-[#9E243D] underline-offset-4 hover:underline"
              >
                <span>explore gear</span>
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between border-b border-[#D8C6AE]/50 py-2 pb-6 md:border-b-0 lg:px-6">
          <div className="flex flex-row flex-wrap gap-3 md:flex-col md:items-end lg:pt-8">
            {DISCIPLINES.map((disc, idx) => {
              const isActive = idx === activeIdx;
              const color = DISCIPLINE_COLORS[disc.id];
              return (
                <button
                  key={disc.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  style={isActive ? { color } : undefined}
                  className={`rounded-full px-3 py-1 text-sm transition-all md:rounded-none md:px-0 md:py-0 md:text-right md:text-base ${
                    isActive
                      ? 'bg-[#D8C6AE]/30 font-bold md:bg-transparent'
                      : 'font-normal text-[#252D29]/50 hover:text-[#252D29]'
                  }`}
                >
                  {disc.name}
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex items-end justify-between border-t border-[#D8C6AE] pt-3 text-xs">
            <span
              style={{ color: activeColor }}
              className="tabular-price text-sm font-extrabold"
            >
              {activeDiscipline.index}
            </span>
            <div className="space-y-1 text-right">
              <div>
                <span className="block text-[10px] text-[#252D29]/55">
                  Discipline
                </span>
                <span className="font-bold text-[#252D29]">
                  {activeDiscipline.name}
                </span>
              </div>
              <div>
                <span className="block text-[10px] text-[#252D29]/55">
                  Grade
                </span>
                <span
                  style={{ color: activeColor }}
                  className="font-bold"
                >
                  {activeDiscipline.grade}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="relative flex items-end justify-center overflow-hidden pt-4 md:col-span-2 lg:pl-6">
          <span
            aria-hidden="true"
            style={{ color: activeColor }}
            className="font-condensed pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 text-[clamp(9rem,18vw,17rem)] leading-[0.85] font-extrabold opacity-15 select-none transition-colors duration-300"
          >
            01
          </span>

          <div className="relative z-10 flex w-full items-end justify-center gap-2 pb-2">
            <img
              src="/images/catalog-badminton.jpg"
              alt="Carbon Badminton Racket and Shuttlecocks"
              className="h-52 w-auto object-contain mix-blend-multiply sm:h-68 lg:h-[320px]"
            />
            <img
              src="/images/catalog-football.jpg"
              alt="Stitched Match Football"
              className="-ml-8 h-28 w-auto object-contain mix-blend-multiply sm:h-36 lg:h-44"
            />

            <div className="hidden flex-col items-start justify-center pb-14 sm:flex">
              <div className="-rotate-90 origin-bottom-left whitespace-nowrap">
                <span className="block text-2xl font-normal leading-tight text-[#252D29]">
                  Court &amp;
                </span>
                <span className="block text-2xl font-bold leading-tight text-[#591C32]">
                  Pitch
                </span>
              </div>
              <button
                type="button"
                onClick={() => onExploreDiscipline('Badminton')}
                className="mt-4 -rotate-90 text-[11px] font-bold text-[#9E243D] hover:underline"
              >
                explore gear →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
