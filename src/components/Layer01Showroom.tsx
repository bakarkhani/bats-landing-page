import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  ShoppingBag,
  ArrowLeft,
  ArrowRight,
  Plus,
  Menu,
  X,
} from 'lucide-react';
import {
  HERO_MODELS,
  CROSS_SELL_BALL,
  GRIP_CUSTOMIZER,
  PRODUCTS,
  STORE_CONFIG,
  type CategoryId,
  type Product,
  formatPkr,
} from '../data/storeData';

interface Layer01ShowroomProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenSearch: () => void;
  onSelectCategoryAndScroll: (cat: CategoryId | 'All') => void;
  onAddToCart: (product: Product, variant?: string, qty?: number) => void;
}

export const Layer01Showroom: React.FC<Layer01ShowroomProps> = ({
  cartCount,
  onOpenCart,
  onOpenSearch,
  onSelectCategoryAndScroll,
  onAddToCart,
}) => {
  const [modelIndex, setModelIndex] = useState(0);
  const [selectedGrip, setSelectedGrip] = useState(GRIP_CUSTOMIZER.swatches[0]);
  const [activeTab, setActiveTab] = useState<'Bats' | 'Rackets' | 'Football' | 'Contact'>('Bats');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const currentModel = HERO_MODELS[modelIndex];

  const cycleModel = (dir: -1 | 1) => {
    setModelIndex((prev) => (prev + dir + HERO_MODELS.length) % HERO_MODELS.length);
  };

  const handleNavTab = (tab: 'Bats' | 'Rackets' | 'Football' | 'Contact') => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    if (tab === 'Bats') onSelectCategoryAndScroll('Cricket');
    if (tab === 'Rackets') onSelectCategoryAndScroll('Badminton');
    if (tab === 'Football') onSelectCategoryAndScroll('Football');
    if (tab === 'Contact') {
      const el = document.getElementById('layer-6');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOrderHeroBat = () => {
    const matchedProduct =
      PRODUCTS.find((p) => p.id === currentModel.id) ?? PRODUCTS[0];
    onAddToCart(
      {
        ...matchedProduct,
        name: `${currentModel.titleLead} ${currentModel.titleAccent}`,
        pricePkr: currentModel.pricePkr + GRIP_CUSTOMIZER.addonPricePkr,
      },
      `${selectedGrip.name} Grip (+${formatPkr(GRIP_CUSTOMIZER.addonPricePkr)})`,
      1
    );
  };

  return (
    <section
      id="layer-1"
      className="layer-section flex flex-col justify-between bg-[#F7F4ED] px-4 pt-4 pb-6 text-[#252D29] sm:px-8 lg:px-10 xl:pr-[64px] xl:py-5"
    >
      <header className="relative z-20 shrink-0">
        <div className="flex h-14 items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFFFFF] text-[#252D29] shadow-xs lg:hidden"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>

            <a
              href="#layer-1"
              aria-label="Rehmani Sports Home"
              className="flex items-center gap-2"
            >
              <svg viewBox="0 0 36 36" className="h-9 w-9 text-[#9E243D]" fill="none">
                <path
                  d="M18 3L31 10.5V25.5L18 33L5 25.5V10.5L18 3Z"
                  fill="currentColor"
                />
                <path
                  d="M12 13L18 9.5L24 13M12 18L18 14.5L24 18M12 23L18 19.5L24 23"
                  stroke="#F7F4ED"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
              <span className="font-condensed text-lg font-bold tracking-wider text-[#252D29] uppercase sm:hidden">
                {STORE_CONFIG.shortBrand}
              </span>
            </a>
          </div>

          <nav
            aria-label="Primary Showroom Navigation"
            className="hidden items-center gap-2 lg:flex"
          >
            {(['Bats', 'Rackets', 'Football', 'Contact'] as const).map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => handleNavTab(tab)}
                  className={`rounded-full px-5 py-2 text-xs font-semibold transition ${
                    isActive
                      ? 'bg-[#32101D] text-[#F7F4ED]'
                      : 'bg-[#FFFFFF] text-[#252D29] shadow-[0_1px_2px_rgba(0,0,0,0.04)] hover:bg-[#EFECE4]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenSearch}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFFFFF] text-[#252D29] shadow-xs transition hover:text-[#9E243D]"
              aria-label="Search equipment"
            >
              <Search className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[#FFFFFF] text-[#252D29] shadow-xs transition hover:text-[#9E243D]"
              aria-label={`Open bag with ${cartCount} items`}
            >
              <ShoppingBag className="h-4 w-4" />
              {cartCount > 0 && (
                <span className="tabular-price absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#9E243D] px-1 text-[10px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={handleOrderHeroBat}
              className="rounded-full bg-[#32101D] px-5 py-2 text-xs font-semibold text-[#F7F4ED] transition hover:bg-[#9E243D]"
            >
              Order
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="mt-3 rounded-2xl border border-[#D8C6AE] bg-[#FFFFFF] p-3 shadow-sm lg:hidden">
            <div className="grid grid-cols-2 gap-2">
              {(['Bats', 'Rackets', 'Football', 'Contact'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => handleNavTab(tab)}
                  className={`rounded-xl px-4 py-2.5 text-left text-xs font-semibold transition ${
                    activeTab === tab
                      ? 'bg-[#32101D] text-[#F7F4ED]'
                      : 'bg-[#F7F4ED] text-[#252D29] hover:bg-[#D8C6AE]/40'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      <div className="relative z-20 mt-3 flex shrink-0 flex-wrap items-start justify-between gap-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentModel.id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.14 }}
          >
            <h1 className="text-[clamp(1.75rem,3.4vw,2.85rem)] leading-[1.05] font-bold tracking-tight text-[#252D29]">
              {currentModel.titleLead}{' '}
              <span className="text-[#9E243D]">{currentModel.titleAccent}</span>
            </h1>
            <p className="mt-0.5 text-xs text-[#252D29]/65 sm:text-sm">
              {currentModel.subtitle}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="text-left sm:text-right">
          <p className="tabular-price text-[clamp(1.5rem,2.9vw,2.45rem)] leading-[1.05] font-bold tracking-tight text-[#32101D]">
            {formatPkr(currentModel.pricePkr)}
          </p>
          <button
            type="button"
            onClick={() => onSelectCategoryAndScroll('Cricket')}
            className="mt-0.5 text-xs text-[#252D29]/65 underline-offset-2 hover:text-[#9E243D] hover:underline"
          >
            {currentModel.exploreLabel}
          </button>
        </div>
      </div>

      <div className="relative my-2 flex min-h-[260px] flex-1 items-center justify-center overflow-hidden py-3">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-8 hidden h-[72%] opacity-65 sm:block lg:-left-4"
        >
          <img
            src="/images/hero-bat.jpg"
            alt=""
            className="h-full w-auto object-contain mix-blend-multiply"
          />
        </div>

        <svg
          viewBox="0 0 900 120"
          className="pointer-events-none absolute bottom-5 w-[82%] max-w-[780px]"
          fill="none"
        >
          <ellipse
            cx="450"
            cy="60"
            rx="430"
            ry="44"
            stroke="#252D29"
            strokeOpacity="0.12"
            strokeWidth="1.2"
          />
        </svg>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentModel.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 flex items-center justify-center pb-5"
          >
            <img
              src={currentModel.imageUrl}
              alt={`${currentModel.titleLead} ${currentModel.titleAccent}`}
              className="h-[240px] w-auto object-contain mix-blend-multiply drop-shadow-[0_18px_22px_rgba(37,45,41,0.12)] sm:h-[310px] xl:h-[360px]"
            />
          </motion.div>
        </AnimatePresence>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 hidden h-[72%] opacity-65 sm:block lg:-right-4"
        >
          <img
            src="/images/hero-bat.jpg"
            alt=""
            className="h-full w-auto object-contain mix-blend-multiply"
          />
        </div>

        <div className="absolute bottom-1 z-20 inline-flex items-center gap-3 rounded-full bg-[#FFFFFF] px-3.5 py-1.5 shadow-[0_4px_14px_rgba(37,45,41,0.08)]">
          <button
            type="button"
            onClick={() => cycleModel(-1)}
            aria-label="Previous bat model"
            className="p-0.5 text-[#252D29] transition hover:text-[#9E243D]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => cycleModel(1)}
            aria-label="Next bat model"
            className="p-0.5 text-[#252D29] transition hover:text-[#9E243D]"
          >
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="relative z-20 mt-2 grid shrink-0 grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-12">
        <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#FFFFFF] p-4 shadow-[0_1px_3px_rgba(37,45,41,0.05)] xl:col-span-3">
          <div className="flex flex-col justify-between self-stretch">
            <div>
              <p className="text-xs font-medium leading-tight text-[#252D29]/75">
                {CROSS_SELL_BALL.name}
              </p>
              <p className="tabular-price mt-1.5 text-xl font-bold text-[#252D29]">
                {formatPkr(CROSS_SELL_BALL.pricePkr)}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onAddToCart(CROSS_SELL_BALL)}
              className="mt-3 w-fit rounded-full bg-[#32101D] px-4 py-1.5 text-[11px] font-semibold text-[#F7F4ED] transition hover:bg-[#9E243D]"
            >
              Buy Now
            </button>
          </div>

          <img
            src={CROSS_SELL_BALL.imageUrl}
            alt={CROSS_SELL_BALL.name}
            className="h-24 w-24 shrink-0 object-contain mix-blend-multiply"
          />
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:col-span-2 xl:col-span-6">
          {[
            { value: currentModel.specs.grade, label: 'Willow grade', icon: 'grade' },
            { value: currentModel.specs.weight, label: 'Bat weight', icon: 'weight' },
            { value: currentModel.specs.handle, label: 'Cane handle', icon: 'handle' },
            { value: currentModel.specs.edge, label: 'Edge profile', icon: 'edge' },
            { value: currentModel.specs.sweetSpot, label: 'Sweet spot', icon: 'spot' },
            { value: currentModel.specs.finish, label: 'Finish', icon: 'finish' },
          ].map((cell) => (
            <div
              key={cell.label}
              className="flex flex-col items-center justify-center rounded-xl bg-[#FFFFFF] px-3 py-3 text-center shadow-[0_1px_2px_rgba(37,45,41,0.04)]"
            >
              <svg
                viewBox="0 0 24 24"
                className="mb-1 h-4 w-4 text-[#252D29]/75"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                {cell.icon === 'grade' && (
                  <path d="M12 3l2.5 5 5.5.8-4 3.9.9 5.5L12 15.6 7.1 18.2l.9-5.5-4-3.9 5.5-.8L12 3z" />
                )}
                {cell.icon === 'weight' && (
                  <path d="M6 9h12l1.5 11h-15L6 9zm3-2a3 3 0 016 0" />
                )}
                {cell.icon === 'handle' && (
                  <path d="M12 4a8 8 0 00-8 8h16a8 8 0 00-8-8zm0 8l3-4" />
                )}
                {cell.icon === 'edge' && <path d="M7 4v16M17 4v16M7 12h10" />}
                {cell.icon === 'spot' && <circle cx="12" cy="12" r="5" />}
                {cell.icon === 'finish' && (
                  <path d="M12 3c3 4 5 7 5 10a5 5 0 11-10 0c0-3 2-6 5-10z" />
                )}
              </svg>
              <span className="text-xs font-bold leading-tight text-[#252D29]">
                {cell.value}
              </span>
              <span className="text-[10px] text-[#252D29]/55">{cell.label}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between gap-2.5 rounded-2xl bg-[#FFFFFF] p-4 shadow-[0_1px_3px_rgba(37,45,41,0.05)] md:col-span-2 xl:col-span-3">
          <div className="flex min-w-0 flex-1 flex-col justify-between self-stretch">
            <p className="text-[11px] leading-snug text-[#252D29]/80">
              <strong className="font-bold text-[#252D29]">
                Your bat, your grip
              </strong>{' '}
              — choose the grip colors that define your game.
            </p>
            <div className="mt-2 flex items-center gap-2">
              <span className="tabular-price text-base font-bold text-[#252D29]">
                +{formatPkr(GRIP_CUSTOMIZER.addonPricePkr)}
              </span>
              <button
                type="button"
                onClick={handleOrderHeroBat}
                title="Add bat with selected grip to bag"
                className="inline-flex items-center gap-0.5 rounded-full border border-[#252D29]/15 px-2.5 py-0.5 text-[10px] font-bold text-[#591C32] hover:border-[#9E243D] hover:text-[#9E243D]"
              >
                <Plus className="h-2.5 w-2.5" />
                Add
              </button>
            </div>
          </div>

          <div className="flex shrink-0 items-center justify-center">
            <svg viewBox="0 0 64 140" className="h-28 w-12" fill="none">
              <path
                d="M12 104C12 96 22 92 25 88H39C42 92 52 96 52 104V138H12V104Z"
                fill="#E8D7BE"
                stroke="#B38B59"
                strokeWidth="1.5"
              />
              <path
                d="M32 89V138"
                stroke="#B38B59"
                strokeOpacity="0.6"
                strokeWidth="1.5"
              />
              <rect
                x="25"
                y="14"
                width="14"
                height="74"
                rx="4"
                fill={selectedGrip.hex}
              />
              <path
                d="M25 24H39M25 32H39M25 40H39M25 48H39M25 56H39M25 64H39M25 72H39M25 80H39"
                stroke="#FFFFFF"
                strokeOpacity="0.28"
                strokeWidth="1.4"
              />
              <rect
                x="24"
                y="8"
                width="16"
                height="8"
                rx="3"
                fill={selectedGrip.hex}
              />
            </svg>
          </div>

          <div className="flex shrink-0 flex-col gap-1.5">
            {GRIP_CUSTOMIZER.swatches.map((swatch) => {
              const active = selectedGrip.id === swatch.id;
              return (
                <button
                  key={swatch.id}
                  type="button"
                  onClick={() => setSelectedGrip(swatch)}
                  aria-label={`Select ${swatch.name} grip`}
                  title={swatch.name}
                  style={{ backgroundColor: swatch.hex }}
                  className={`h-[18px] w-[18px] rounded-full border transition ${
                    active
                      ? 'scale-110 border-[#252D29] ring-2 ring-[#252D29]/25'
                      : 'border-[#252D29]/20 hover:scale-105'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
