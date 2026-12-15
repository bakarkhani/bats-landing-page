import React from 'react';
import { STORE_CONFIG, buildWhatsAppUrl } from '../data/storeData';

interface ArchitecturalFrameProps {
  activeLayer: number;
}

export const ArchitecturalFrame: React.FC<ArchitecturalFrameProps> = ({
  activeLayer,
}) => {
  const scrollToLayer = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const waUrl = buildWhatsAppUrl(
    'Assalam-o-Alaikum Rehmani Sports, I would like assistance with gear selection.'
  );

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 hidden pr-[44px] xl:grid xl:grid-cols-4"
      >
        <div className="border-r border-[#D8C6AE]/40" />
        <div className="border-r border-[#D8C6AE]/40" />
        <div className="border-r border-[#D8C6AE]/40" />
        <div />
      </div>

      <aside
        aria-label="Section Quick Rail"
        className="fixed top-0 right-0 bottom-0 z-30 hidden w-[44px] flex-col items-center justify-between border-l border-[#D8C6AE]/70 bg-[#F7F4ED]/95 py-8 backdrop-blur-xs xl:flex"
      >
        <div className="flex flex-col items-center gap-8 pt-6">
          <button
            type="button"
            onClick={() => scrollToLayer('layer-1')}
            className={`-rotate-90 whitespace-nowrap text-[11px] font-medium tracking-wider transition-colors ${
              activeLayer === 1
                ? 'font-bold text-[#9E243D]'
                : 'text-[#252D29]/60 hover:text-[#591C32]'
            }`}
          >
            willow
          </button>
          <button
            type="button"
            onClick={() => scrollToLayer('layer-4')}
            className={`-rotate-90 whitespace-nowrap text-[11px] font-medium tracking-wider transition-colors ${
              activeLayer === 4
                ? 'font-bold text-[#9E243D]'
                : 'text-[#252D29]/60 hover:text-[#591C32]'
            }`}
          >
            craft
          </button>
          <button
            type="button"
            onClick={() => scrollToLayer('layer-3')}
            className={`-rotate-90 whitespace-nowrap text-[11px] font-medium tracking-wider transition-colors ${
              activeLayer === 3
                ? 'font-bold text-[#9E243D]'
                : 'text-[#252D29]/60 hover:text-[#591C32]'
            }`}
          >
            showroom
          </button>
        </div>

        <div className="flex flex-col items-center gap-5 pb-2">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="-rotate-90 text-[10px] font-semibold tracking-wider text-[#252D29]/60 hover:text-[#9E243D]"
            title="WhatsApp"
          >
            wa
          </a>
          <a
            href="https://facebook.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="-rotate-90 text-[10px] font-semibold tracking-wider text-[#252D29]/60 hover:text-[#9E243D]"
            title={`${STORE_CONFIG.brandName} Facebook`}
          >
            fb
          </a>
          <a
            href="https://instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="-rotate-90 text-[10px] font-semibold tracking-wider text-[#252D29]/60 hover:text-[#9E243D]"
            title={`${STORE_CONFIG.brandName} Instagram`}
          >
            ig
          </a>
        </div>
      </aside>
    </>
  );
};
