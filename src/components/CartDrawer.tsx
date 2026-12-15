import React, { useState } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  MessageCircle,
  ArrowLeft,
  CheckCircle2,
  ShoppingBag,
} from 'lucide-react';
import {
  type Product,
  STORE_CONFIG,
  buildWhatsAppUrl,
  formatPkr,
} from '../data/storeData';

export interface CartItem {
  product: Product;
  variant: string;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, variant: string, delta: number) => void;
  onRemoveItem: (productId: string, variant: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [form, setForm] = useState({
    name: '',
    phone: '',
    city: '',
    address: '',
    paymentMethod: STORE_CONFIG.paymentMethods[0],
  });
  const [submittedSummary, setSubmittedSummary] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.pricePkr * item.quantity,
    0
  );

  const buildCartWhatsAppMessage = () => {
    const lines = items.map(
      (item, idx) =>
        `${idx + 1}. ${item.product.name} (${item.variant}) × ${item.quantity} = ${formatPkr(
          item.product.pricePkr * item.quantity
        )}`
    );
    return `Assalam-o-Alaikum Rehmani Sports, I'd like to place an order:\n\n${lines.join(
      '\n'
    )}\n\nTotal: ${formatPkr(subtotal)}`;
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const summary = `${buildCartWhatsAppMessage()}\n\nCustomer Details:\nName: ${form.name}\nPhone: ${form.phone}\nCity: ${form.city}\nAddress: ${form.address}\nPayment: ${form.paymentMethod}`;
    setSubmittedSummary(summary);
    onClearCart();
    setStep('confirmed');
  };

  const handleClose = () => {
    if (step === 'confirmed') setStep('cart');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#252D29]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={handleClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-[#252D29]/12 bg-[#F7F4ED] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#252D29]/10 bg-[#FFFFFF] px-5 py-4">
          <div className="flex items-center gap-2">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                className="rounded-md p-1 text-[#252D29] hover:bg-[#F7F4ED]"
                aria-label="Back to bag"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
            <h2 className="font-serif-display text-2xl text-[#252D29]">
              {step === 'cart' && 'Shopping Bag'}
              {step === 'checkout' && 'Quick Checkout'}
              {step === 'confirmed' && 'Order Confirmed'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="rounded-full border border-[#252D29]/15 p-1.5 text-[#252D29] hover:border-[#9E243D]"
            aria-label="Close bag"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {step === 'confirmed' ? (
            <div className="flex flex-col items-center border border-[#252D29]/12 bg-[#FFFFFF] p-6 text-center">
              <CheckCircle2 className="h-11 w-11 text-[#9E243D]" />
              <h3 className="font-serif-display mt-3 text-2xl text-[#252D29]">
                Thank You, {form.name}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#252D29]/75">
                Your order request is ready. Send the summary to our WhatsApp
                desk for instant confirmation and courier tracking.
              </p>

              <a
                href={buildWhatsAppUrl(submittedSummary)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 bg-[#32101D] px-4 py-3 text-xs font-bold tracking-wide text-[#F7F4ED] uppercase transition hover:bg-[#9E243D]"
              >
                <MessageCircle className="h-4 w-4 text-[#25D366]" />
                <span>Send Order on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={handleClose}
                className="mt-3 w-full border border-[#252D29]/15 py-2.5 text-xs font-semibold text-[#252D29] hover:bg-[#F7F4ED]"
              >
                Continue Exploring
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#252D29]/12 bg-white text-[#591C32]">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <p className="font-serif-display mt-4 text-2xl text-[#252D29]">
                Your Bag is Empty
              </p>
              <p className="mt-1 max-w-xs text-xs text-[#252D29]/65">
                Add a Pro Reserve willow bat, carbon racket, or match ball to
                start your order.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-5 rounded-full bg-[#32101D] px-5 py-2.5 text-xs font-semibold text-[#F7F4ED] hover:bg-[#9E243D]"
              >
                Browse Showroom
              </button>
            </div>
          ) : step === 'cart' ? (
            <ul className="space-y-3">
              {items.map((item) => (
                <li
                  key={`${item.product.id}-${item.variant}`}
                  className="flex gap-3.5 border border-[#252D29]/10 bg-[#FFFFFF] p-3"
                >
                  <div className="h-20 w-16 shrink-0 bg-[#EFECE4] p-1">
                    <img
                      src={item.product.imageUrl}
                      alt={item.product.name}
                      className="h-full w-full object-contain mix-blend-multiply"
                    />
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="line-clamp-2 text-xs font-bold text-[#252D29]">
                        {item.product.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() =>
                          onRemoveItem(item.product.id, item.variant)
                        }
                        className="text-[#252D29]/45 hover:text-[#9E243D]"
                        aria-label={`Remove ${item.product.name}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <p className="mt-0.5 text-[11px] text-[#252D29]/60">
                      {item.variant}
                    </p>

                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="inline-flex items-center border border-[#252D29]/15 bg-[#F7F4ED]">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(item.product.id, item.variant, -1)
                          }
                          className="p-1.5 text-[#252D29] hover:text-[#9E243D]"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="tabular-price min-w-6 text-center text-xs font-bold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(item.product.id, item.variant, 1)
                          }
                          className="p-1.5 text-[#252D29] hover:text-[#9E243D]"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <span className="tabular-price text-xs font-bold text-[#252D29]">
                        {formatPkr(item.product.pricePkr * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <form
              id="checkout-form"
              onSubmit={handleCheckoutSubmit}
              className="space-y-4 border border-[#252D29]/10 bg-[#FFFFFF] p-4"
            >
              <div>
                <label className="block text-xs font-bold text-[#252D29]">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Hamza Tariq"
                  className="mt-1 w-full border border-[#252D29]/15 bg-[#F7F4ED]/50 px-3 py-2 text-sm text-[#252D29] focus:border-[#9E243D] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-[#252D29]">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    placeholder="03XX-XXXXXXX"
                    className="mt-1 w-full border border-[#252D29]/15 bg-[#F7F4ED]/50 px-3 py-2 text-sm text-[#252D29] focus:border-[#9E243D] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#252D29]">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    placeholder="Lahore / Karachi"
                    className="mt-1 w-full border border-[#252D29]/15 bg-[#F7F4ED]/50 px-3 py-2 text-sm text-[#252D29] focus:border-[#9E243D] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#252D29]">
                  Delivery Address *
                </label>
                <textarea
                  required
                  rows={2}
                  value={form.address}
                  onChange={(e) =>
                    setForm({ ...form, address: e.target.value })
                  }
                  placeholder="House / Street / Sector / Landmark"
                  className="mt-1 w-full border border-[#252D29]/15 bg-[#F7F4ED]/50 px-3 py-2 text-sm text-[#252D29] focus:border-[#9E243D] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#252D29]">
                  Payment Method
                </label>
                <select
                  value={form.paymentMethod}
                  onChange={(e) =>
                    setForm({ ...form, paymentMethod: e.target.value })
                  }
                  className="mt-1 w-full border border-[#252D29]/15 bg-[#F7F4ED]/50 px-3 py-2 text-sm text-[#252D29] focus:border-[#9E243D] focus:outline-none"
                >
                  {STORE_CONFIG.paymentMethods.map((method) => (
                    <option key={method} value={method}>
                      {method}
                    </option>
                  ))}
                </select>
              </div>
            </form>
          )}
        </div>

        {items.length > 0 && step !== 'confirmed' && (
          <div className="border-t border-[#252D29]/10 bg-[#FFFFFF] p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs font-semibold tracking-wider text-[#252D29]/65 uppercase">
                Subtotal
              </span>
              <span className="tabular-price text-xl font-bold text-[#32101D]">
                {formatPkr(subtotal)}
              </span>
            </div>

            {step === 'cart' ? (
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="w-full bg-[#32101D] py-3 text-xs font-bold tracking-wider text-[#F7F4ED] uppercase transition hover:bg-[#9E243D]"
                >
                  Proceed to Checkout
                </button>

                <a
                  href={buildWhatsAppUrl(buildCartWhatsAppMessage())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 border border-[#252D29]/15 bg-[#F7F4ED] py-2.5 text-xs font-semibold text-[#252D29] transition hover:border-[#25D366]"
                >
                  <MessageCircle className="h-4 w-4 text-[#25D366]" />
                  <span>Order on WhatsApp</span>
                </a>
              </div>
            ) : (
              <button
                type="submit"
                form="checkout-form"
                className="w-full bg-[#9E243D] py-3 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-[#32101D]"
              >
                Confirm Order • {formatPkr(subtotal)}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
