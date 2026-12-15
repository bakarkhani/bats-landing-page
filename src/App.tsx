import { useState, useEffect, useCallback } from 'react';
import { Check } from 'lucide-react';
import type { CategoryId, Product } from './data/storeData';
import { ArchitecturalFrame } from './components/ArchitecturalFrame';
import { Layer01Showroom } from './components/Layer01Showroom';
import { Layer02Disciplines } from './components/Layer02Disciplines';
import { Layer03Catalog } from './components/Layer03Catalog';
import { Layer04Craftsmanship } from './components/Layer04Craftsmanship';
import { Layer05Community } from './components/Layer05Community';
import { Layer06Closing } from './components/Layer06Closing';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { QuickViewModal } from './components/QuickViewModal';
import { SearchModal } from './components/SearchModal';

export function App() {
  const [activeLayer, setActiveLayer] = useState(1);
  const [activeCategory, setActiveCategory] = useState<CategoryId | 'All'>('All');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2400);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsCartOpen(false);
        setIsSearchOpen(false);
        setQuickViewProduct(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const ids = ['layer-1', 'layer-2', 'layer-3', 'layer-4', 'layer-5', 'layer-6'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const num = Number(entry.target.id.replace('layer-', ''));
            if (!Number.isNaN(num)) setActiveLayer(num);
          }
        }
      },
      { threshold: 0.45 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleSelectCategoryAndScroll = (category: CategoryId | 'All') => {
    setActiveCategory(category);
    const el = document.getElementById('layer-3');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAddToCart = (
    product: Product,
    variant?: string,
    quantity = 1
  ) => {
    const chosenVariant = variant ?? product.variants[0] ?? 'Standard';
    setCartItems((prev) => {
      const idx = prev.findIndex(
        (item) =>
          item.product.id === product.id && item.variant === chosenVariant
      );
      if (idx > -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
        return next;
      }
      return [...prev, { product, variant: chosenVariant, quantity }];
    });
    showToast(`Added ${product.name} to bag`);
  };

  const handleUpdateQuantity = (
    productId: string,
    variant: string,
    delta: number
  ) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId && item.variant === variant) {
            const q = item.quantity + delta;
            return q > 0 ? { ...item, quantity: q } : null;
          }
          return item;
        })
        .filter((item): item is CartItem => item !== null)
    );
  };

  const handleRemoveItem = (productId: string, variant: string) => {
    setCartItems((prev) =>
      prev.filter(
        (item) => !(item.product.id === productId && item.variant === variant)
      )
    );
  };

  const totalCartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="relative bg-[#F7F4ED] text-[#252D29]">
      <ArchitecturalFrame activeLayer={activeLayer} />

      <main>
        <Layer01Showroom
          cartCount={totalCartCount}
          onOpenCart={() => setIsCartOpen(true)}
          onOpenSearch={() => setIsSearchOpen(true)}
          onSelectCategoryAndScroll={handleSelectCategoryAndScroll}
          onAddToCart={handleAddToCart}
        />

        <Layer02Disciplines
          cartCount={totalCartCount}
          onOpenCart={() => setIsCartOpen(true)}
          onOpenSearch={() => setIsSearchOpen(true)}
          onExploreDiscipline={handleSelectCategoryAndScroll}
        />

        <Layer03Catalog
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          onAddToCart={(p) => handleAddToCart(p)}
          onOpenQuickView={setQuickViewProduct}
        />

        <Layer04Craftsmanship />

        <Layer05Community />

        <Layer06Closing />
      </main>

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={setQuickViewProduct}
        onQuickAdd={(p) => handleAddToCart(p)}
      />

      {toast && (
        <div className="fixed bottom-5 left-5 z-40 flex items-center gap-3 border border-[#252D29]/15 bg-[#32101D] px-4 py-2.5 text-xs font-medium text-[#F7F4ED] shadow-lg">
          <Check className="h-4 w-4 text-[#25D366]" />
          <span>{toast}</span>
          <button
            type="button"
            onClick={() => {
              setToast(null);
              setIsCartOpen(true);
            }}
            className="ml-1 font-bold text-[#D8C6AE] underline underline-offset-2 hover:text-white"
          >
            View Bag
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
