import React from 'react';
import { CartItem, Language } from '../types';
import { useI18n } from '../i18n/translations';
import { CZK_TO_EUR_RATE, FREE_SHIPPING_THRESHOLD } from '../data/seedProducts';
import { PastryVisual } from './PastryVisual';
import { X, Trash2, ShoppingBag, ArrowRight, Truck } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  currentLang: Language;
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onOpenCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  currentLang,
  onUpdateQuantity,
  onRemoveItem,
  onOpenCheckout,
}) => {
  const t = useI18n(currentLang);

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const freeShippingProgressPercent = Math.min(
    100,
    Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );
  const approxEur = (subtotal * CZK_TO_EUR_RATE).toFixed(2);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-stone-900/50 backdrop-blur-xs flex justify-end animate-in fade-in duration-200">
      <div
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between border-l border-stone-200 animate-in slide-in-from-right duration-300 rtl:slide-in-from-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="p-5 border-b border-stone-200 flex items-center justify-between bg-[#fdfbf7]">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#064e3b]" />
            <h2 className="text-lg font-bold text-stone-900 font-display">
              {t.cartTitle}{' '}
              <span className="text-sm font-sans font-medium text-stone-500 font-mono">
                ({items.reduce((sum, item) => sum + item.quantity, 0)})
              </span>
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-stone-400 hover:text-stone-900 rounded-lg hover:bg-stone-100 transition-colors"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress Strip */}
        <div className="px-5 py-3 bg-emerald-50/70 border-b border-emerald-100 text-xs">
          <div className="flex items-center justify-between text-[#064e3b] font-medium mb-1.5">
            <span className="flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5 text-emerald-700" />
              {remainingForFreeShipping === 0
                ? t.freeShippingUnlocked
                : t.freeShippingRemaining.replace('{amount}', remainingForFreeShipping.toString())}
            </span>
            <span className="font-mono font-bold">{freeShippingProgressPercent}%</span>
          </div>
          <div className="w-full bg-emerald-200/80 h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-[#064e3b] h-full transition-all duration-300"
              style={{ width: `${freeShippingProgressPercent}%` }}
            />
          </div>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-5 divide-y divide-stone-100">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center text-stone-400">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <p className="font-semibold text-stone-900">{t.cartEmpty}</p>
                <p className="text-xs text-stone-500">{t.cartEmptySub}</p>
              </div>
              <button
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold text-[#064e3b] bg-emerald-50 hover:bg-emerald-100 rounded-lg transition-colors"
              >
                {t.continueShopping}
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="py-4 first:pt-0 last:pb-0 flex gap-3">
                {/* Pastry Thumbnail */}
                <div className="w-16 h-16 rounded-lg bg-stone-50 border border-stone-200/80 overflow-hidden shrink-0">
                  <PastryVisual
                    imageKey={item.image}
                    alt={item.name[currentLang]}
                    className="w-full h-full"
                  />
                </div>

                {/* Info & Quantity controls */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-sm font-semibold text-stone-900 line-clamp-1">
                        {item.name[currentLang]}
                      </h4>
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="text-stone-400 hover:text-rose-600 transition-colors p-0.5"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-xs text-stone-500 mt-0.5 flex items-center gap-2">
                      <span className="font-semibold text-[#064e3b] bg-emerald-50 px-1.5 py-0.2 rounded text-[11px]">
                        {item.selectedWeight}
                      </span>
                      <span>·</span>
                      <span className="font-mono">{item.unitPrice} {t.currencyCz}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center border border-stone-200 rounded-md overflow-hidden bg-white">
                      <button
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="px-2 py-0.5 text-stone-600 hover:bg-stone-100 text-xs font-bold"
                      >
                        –
                      </button>
                      <span className="px-2.5 py-0.5 text-xs font-mono font-semibold text-stone-900">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="px-2 py-0.5 text-stone-600 hover:bg-stone-100 text-xs font-bold"
                      >
                        +
                      </button>
                    </div>

                    <div className="text-sm font-bold font-mono text-stone-900">
                      {item.unitPrice * item.quantity} {t.currencyCz}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer with Subtotal & Proceed to Checkout */}
        {items.length > 0 && (
          <div className="p-5 border-t border-stone-200 bg-[#fdfbf7] space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-sm text-stone-600">
                <span>{t.cartSubtotal}</span>
                <span className="font-mono font-bold text-stone-900 text-base">
                  {subtotal} {t.currencyCz}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-stone-400 font-mono">
                <span>Přepočet v EUR</span>
                <span>{t.approxEur.replace('{amount}', approxEur)}</span>
              </div>
            </div>

            <button
              onClick={() => {
                onClose();
                onOpenCheckout();
              }}
              className="w-full py-3.5 bg-[#064e3b] hover:bg-[#043629] text-white font-semibold text-sm rounded-lg shadow-sm active:scale-98 transition-all flex items-center justify-center gap-2 group cursor-pointer"
            >
              <span>{t.checkoutButton}</span>
              <ArrowRight className="w-4 h-4 text-amber-300 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
