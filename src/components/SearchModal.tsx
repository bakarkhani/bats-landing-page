import React, { useState, useEffect, useRef } from 'react';
import { Search, X, Plus } from 'lucide-react';
import { PRODUCTS, type Product, formatPkr } from '../data/storeData';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectProduct,
  onQuickAdd,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.category.toLowerCase().includes(trimmed) ||
          p.specLine.toLowerCase().includes(trimmed)
      )
    : PRODUCTS.slice(0, 4);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#252D29]/55 p-4 pt-16 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Search Equipment"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden border border-[#252D29]/15 bg-[#F7F4ED] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#252D29]/10 bg-[#FFFFFF] px-4 py-3.5">
          <Search className="h-4 w-4 text-[#9E243D]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search willow bats, carbon rackets, match footballs..."
            className="w-full bg-transparent text-sm text-[#252D29] placeholder:text-[#252D29]/45 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-[#252D29]/60 hover:text-[#252D29]"
            aria-label="Close search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-4">
          <p className="mb-2.5 text-[11px] font-semibold tracking-wider text-[#252D29]/55 uppercase">
            {trimmed ? `Matches (${matches.length})` : 'Curated Gear'}
          </p>

          {matches.length === 0 ? (
            <p className="py-8 text-center text-xs text-[#252D29]/70">
              No equipment matched “{query}”.
            </p>
          ) : (
            <ul className="space-y-2">
              {matches.map((product) => (
                <li
                  key={product.id}
                  className="flex items-center justify-between gap-3 border border-[#252D29]/10 bg-[#FFFFFF] p-2.5"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onSelectProduct(product);
                      onClose();
                    }}
                    className="flex min-w-0 flex-1 items-center gap-3 text-left"
                  >
                    <div className="h-12 w-12 shrink-0 bg-[#EFECE4] p-1">
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="h-full w-full object-contain mix-blend-multiply"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-[#252D29] sm:text-sm">
                        {product.name}
                      </p>
                      <p className="tabular-price text-[11px] text-[#252D29]/65">
                        {product.category} • {formatPkr(product.pricePkr)}
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => onQuickAdd(product)}
                    className="inline-flex shrink-0 items-center gap-1 border border-[#9E243D]/40 px-2.5 py-1 text-[11px] font-semibold text-[#9E243D] hover:bg-[#9E243D] hover:text-white"
                  >
                    <Plus className="h-3 w-3" />
                    <span>Add</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};
