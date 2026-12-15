import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { SlidersHorizontal, Plus, ArrowRight } from 'lucide-react';
import {
  PRODUCTS,
  type CategoryId,
  type Product,
  formatPkr,
} from '../data/storeData';

interface Layer03CatalogProps {
  activeCategory: CategoryId | 'All';
  onSelectCategory: (cat: CategoryId | 'All') => void;
  onAddToCart: (product: Product) => void;
  onOpenQuickView: (product: Product) => void;
}

const FILTER_TABS: { label: string; value: CategoryId | 'All' }[] = [
  { label: 'All Equipment', value: 'All' },
  { label: 'Cricket', value: 'Cricket' },
  { label: 'Badminton', value: 'Badminton' },
  { label: 'Football', value: 'Football' },
  { label: 'Accessories', value: 'Accessories' },
];

export const Layer03Catalog: React.FC<Layer03CatalogProps> = ({
  activeCategory,
  onSelectCategory,
  onAddToCart,
  onOpenQuickView,
}) => {
  const [sortAsc, setSortAsc] = useState<'featured' | 'asc' | 'desc'>('featured');

  const visibleProducts = useMemo(() => {
    const filtered =
      activeCategory === 'All'
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === activeCategory);

    const sorted = [...filtered];
    if (sortAsc === 'asc') sorted.sort((a, b) => a.pricePkr - b.pricePkr);
    if (sortAsc === 'desc') sorted.sort((a, b) => b.pricePkr - a.pricePkr);

    return sorted.slice(0, 4);
  }, [activeCategory, sortAsc]);

  const cycleSort = () => {
    setSortAsc((prev) =>
      prev === 'featured' ? 'asc' : prev === 'asc' ? 'desc' : 'featured'
    );
  };

  return (
    <section
      id="layer-3"
      className="layer-section flex flex-col justify-between border-b border-[#D8C6AE] bg-[#D8C6AE]/25 px-4 py-10 sm:px-8 lg:px-10 lg:py-14 xl:pr-[64px]"
    >
      <div className="relative z-20 flex shrink-0 flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[11px] font-bold tracking-[0.14em] text-[#591C32] uppercase">
            03 / CATALOG
          </p>
          <h2 className="mt-1 text-[clamp(1.85rem,3vw,2.6rem)] leading-[1.06] font-medium tracking-tight text-[#252D29]">
            Curated Bestsellers
          </h2>
        </div>

        <div className="no-scrollbar flex flex-wrap items-center gap-2">
          {FILTER_TABS.map((tab) => {
            const isActive = activeCategory === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => onSelectCategory(tab.value)}
                className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  isActive
                    ? 'bg-[#591C32] text-[#F7F4ED] shadow-xs'
                    : 'border border-[#D8C6AE] bg-[#FFFFFF] text-[#252D29] hover:border-[#591C32]'
                }`}
              >
                {tab.label}
                {isActive && (
                  <motion.span
                    layoutId="catalog-tab-indicator"
                    className="sr-only"
                  />
                )}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={cycleSort}
          className="inline-flex items-center gap-2 self-start rounded-full border border-[#D8C6AE] bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-semibold text-[#252D29] transition hover:border-[#9E243D] hover:text-[#9E243D] lg:self-auto"
        >
          <SlidersHorizontal className="h-3.5 w-3.5 text-[#591C32]" />
          <span>
            Sort:{' '}
            {sortAsc === 'featured'
              ? 'Featured'
              : sortAsc === 'asc'
              ? 'Price ↑'
              : 'Price ↓'}
          </span>
        </button>
      </div>

      <div className="relative z-20 my-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {visibleProducts.map((product) => {
          const isOutdoor =
            product.category === 'Football' || product.category === 'Volleyball';
          return (
            <article
              key={product.id}
              className="group flex flex-col justify-between rounded-2xl border border-[#D8C6AE]/70 bg-[#FFFFFF] p-4 shadow-xs transition-shadow hover:shadow-md"
            >
              <button
                type="button"
                onClick={() => onOpenQuickView(product)}
                className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden rounded-xl bg-[#F7F4ED] p-4"
              >
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="h-full w-full object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
                />
              </button>

              <div className="mt-4">
                <p
                  className={`text-[10px] font-bold tracking-[0.12em] uppercase ${
                    isOutdoor ? 'text-[#747B60]' : 'text-[#B38B59]'
                  }`}
                >
                  {product.code}
                </p>
                <button
                  type="button"
                  onClick={() => onOpenQuickView(product)}
                  className="mt-1 line-clamp-1 text-left text-sm font-bold text-[#252D29] hover:text-[#9E243D]"
                >
                  {product.name}
                </button>
                <p className="mt-0.5 line-clamp-1 text-[11px] text-[#252D29]/65">
                  {product.specLine}
                </p>

                <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-[#D8C6AE]/40 pt-3">
                  <span className="tabular-price text-sm font-extrabold text-[#591C32]">
                    {formatPkr(product.pricePkr)}
                  </span>

                  <button
                    type="button"
                    onClick={() => onAddToCart(product)}
                    className="inline-flex items-center gap-1 rounded-md border border-[#9E243D] bg-transparent px-3 py-1.5 text-[11px] font-bold text-[#9E243D] transition hover:bg-[#9E243D] hover:text-[#FFFFFF]"
                  >
                    <Plus className="h-3 w-3" />
                    <span>Quick Add</span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="relative z-20 flex shrink-0 items-center justify-between border-t border-[#D8C6AE] pt-4 text-xs text-[#252D29]/75">
        <div>
          <span className="tabular-price font-bold text-[#591C32]">03 / 06</span>
          <span className="ml-3">
            Catalog / {activeCategory === 'All' ? 'All Gear' : activeCategory}
          </span>
        </div>

        <a
          href="#layer-4"
          className="inline-flex items-center gap-1 font-semibold text-[#9E243D] hover:underline"
        >
          <span>Scroll to Craftsmanship</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </section>
  );
};
