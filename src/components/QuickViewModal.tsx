import React, { useState, useEffect } from 'react';
import { X, Plus, Minus, MessageCircle, Check } from 'lucide-react';
import {
  type Product,
  buildWhatsAppUrl,
  formatPkr,
} from '../data/storeData';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, variant: string, quantity: number) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  const [selectedVariant, setSelectedVariant] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedVariant(product.variants[0] ?? 'Standard');
      setQuantity(1);
      setAdded(false);
    }
  }, [product]);

  if (!product) return null;

  const handleAdd = () => {
    onAddToCart(product, selectedVariant, quantity);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 550);
  };

  const waUrl = buildWhatsAppUrl(
    `Assalam-o-Alaikum Rehmani Sports, I'm interested in ${product.name} (${selectedVariant}) — ${formatPkr(
      product.pricePkr
    )}.`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#252D29]/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-[#252D29]/15 bg-[#F7F4ED] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 rounded-full border border-[#252D29]/15 bg-white p-2 text-[#252D29] hover:border-[#9E243D]"
          aria-label="Close quick view"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="flex items-center justify-center border-b border-[#252D29]/10 bg-[#EFECE4] p-8 md:border-r md:border-b-0">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="max-h-[320px] w-auto object-contain"
            />
          </div>

          <div className="flex flex-col p-6 sm:p-7">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#9E243D] uppercase">
              {product.code}
            </p>
            <h3 className="font-serif-display mt-1 text-3xl text-[#252D29]">
              {product.name}
            </h3>
            <p className="tabular-price mt-2 text-xl font-bold text-[#32101D]">
              {formatPkr(product.pricePkr)}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-[#252D29]/75 sm:text-sm">
              {product.description}
            </p>

            <div className="mt-5">
              <label className="block text-[11px] font-bold tracking-wider text-[#252D29] uppercase">
                {product.variantLabel}
              </label>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.variants.map((variant) => {
                  const active = selectedVariant === variant;
                  return (
                    <button
                      key={variant}
                      type="button"
                      onClick={() => setSelectedVariant(variant)}
                      className={`border px-3 py-1.5 text-xs font-medium transition ${
                        active
                          ? 'border-[#32101D] bg-[#32101D] text-[#F7F4ED]'
                          : 'border-[#252D29]/15 bg-white text-[#252D29] hover:border-[#9E243D]'
                      }`}
                    >
                      {variant}
                    </button>
                  );
                })}
              </div>
            </div>

            <dl className="mt-5 space-y-1.5 border-y border-[#252D29]/10 py-3 text-xs">
              {product.specs.map((spec) => (
                <div key={spec.label} className="flex justify-between gap-4">
                  <dt className="text-[#252D29]/60">{spec.label}</dt>
                  <dd className="font-semibold text-[#252D29]">{spec.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-5 flex flex-col gap-2.5">
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center border border-[#252D29]/15 bg-white">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="p-2.5 text-[#252D29] hover:text-[#9E243D]"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="tabular-price min-w-8 text-center text-sm font-bold">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="p-2.5 text-[#252D29] hover:text-[#9E243D]"
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className="inline-flex flex-1 items-center justify-center gap-2 bg-[#32101D] px-5 py-3 text-xs font-bold tracking-wider text-[#F7F4ED] uppercase transition hover:bg-[#9E243D]"
                >
                  {added ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>Added to Bag</span>
                    </>
                  ) : (
                    <span>Add to Bag</span>
                  )}
                </button>
              </div>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-[#252D29]/15 bg-white px-4 py-2.5 text-xs font-semibold text-[#252D29] hover:border-[#25D366]"
              >
                <MessageCircle className="h-4 w-4 text-[#25D366]" />
                <span>Ask / Order via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
