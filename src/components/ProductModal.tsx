import React, { useState } from 'react';
import { Language, Product, WeightOption } from '../types';
import { useI18n } from '../i18n/translations';
import { CZK_TO_EUR_RATE } from '../data/seedProducts';
import { PastryVisual } from './PastryVisual';
import { X, Check, ShoppingBag, ShieldCheck, AlertCircle, Info, Sparkles } from 'lucide-react';

interface ProductModalProps {
  product: Product | null;
  currentLang: Language;
  onClose: () => void;
  onAddToCart: (product: Product, weight: WeightOption, quantity: number) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  currentLang,
  onClose,
  onAddToCart,
}) => {
  const t = useI18n(currentLang);
  const [selectedWeight, setSelectedWeight] = useState<WeightOption>('500g');
  const [quantity, setQuantity] = useState(1);
  const [isAddedRecently, setIsAddedRecently] = useState(false);

  if (!product) return null;

  const currentPrice = product.prices[selectedWeight] || product.basePrice;
  const totalPrice = currentPrice * quantity;
  const approxEur = (totalPrice * CZK_TO_EUR_RATE).toFixed(2);
  const pieceEstimate = product.pieceCountHint ? product.pieceCountHint[selectedWeight] : null;

  const handleAdd = () => {
    onAddToCart(product, selectedWeight, quantity);
    setIsAddedRecently(true);
    setTimeout(() => {
      setIsAddedRecently(false);
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div
        className="relative bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-stone-200 overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 text-stone-500 hover:text-stone-900 bg-white/80 hover:bg-white rounded-full transition-colors shadow-xs"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="overflow-y-auto">
          {/* Visual Showcase Top */}
          <div className="relative aspect-16/9 w-full bg-[#fcfaf6] border-b border-stone-200">
            <PastryVisual
              imageKey={product.image}
              alt={product.name[currentLang]}
              className="w-full h-full"
            />
            <div className="absolute bottom-3 left-4 flex flex-wrap gap-2">
              {product.dietary.map((tag, idx) => (
                <span
                  key={idx}
                  className="bg-stone-900/80 backdrop-blur-xs text-white text-[11px] font-medium px-2.5 py-0.5 rounded-md"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Modal Content Body */}
          <div className="p-6 sm:p-8 space-y-6">
            <div>
              <div className="text-xs font-semibold text-[#064e3b] uppercase tracking-wider mb-1">
                {product.category === 'pistachio'
                  ? t.catPistachio
                  : product.category === 'gift_boxes'
                  ? t.catGiftBoxes
                  : product.category === 'vegan'
                  ? t.catVegan
                  : t.catNutFree}
              </div>
              <h2 className="text-2xl font-display font-bold text-stone-900">
                {product.name[currentLang]}
              </h2>
              <p className="text-sm text-stone-600 mt-2 leading-relaxed">
                {product.description[currentLang]}
              </p>
            </div>

            {/* Weight and Pieces selector */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-stone-700 block">
                {t.weight} {pieceEstimate && `(${t.piecesApprox.replace('{count}', pieceEstimate)})`}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['250g', '500g', '1kg'] as WeightOption[]).map((w) => (
                  <button
                    key={w}
                    onClick={() => setSelectedWeight(w)}
                    className={`py-2 px-3 text-sm font-semibold rounded-lg border transition-all text-center ${
                      selectedWeight === w
                        ? 'border-[#064e3b] bg-emerald-50/50 text-[#064e3b] shadow-xs'
                        : 'border-stone-200 text-stone-700 hover:border-stone-300'
                    }`}
                  >
                    <div>{w}</div>
                    <div className="text-[11px] font-mono text-stone-500 font-normal">
                      {product.prices[w]} {t.currencyCz}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Details tabs: Ingredients & Allergens */}
            <div className="space-y-3 bg-stone-50 p-4 rounded-xl border border-stone-200/80 text-xs text-stone-700">
              <div>
                <span className="font-semibold text-stone-900 block mb-1 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                  {t.ingredients}:
                </span>
                <p className="leading-relaxed text-stone-600">{product.ingredients[currentLang]}</p>
              </div>

              <div className="pt-2 border-t border-stone-200/60">
                <span className="font-semibold text-stone-900 block mb-1 flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                  {t.allergens}:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {product.allergens[currentLang].map((item, i) => (
                    <span
                      key={i}
                      className="bg-white border border-stone-200 px-2 py-0.5 rounded text-stone-700"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-stone-200/60">
                <span className="font-semibold text-stone-900 block mb-1 flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5 text-[#064e3b]" />
                  {t.storageTip}:
                </span>
                <p className="leading-relaxed text-stone-600">{product.storageTip[currentLang]}</p>
              </div>
            </div>

            {/* Quantity and Checkout Add Button */}
            <div className="pt-4 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-start">
                <div className="flex items-center border border-stone-200 rounded-lg overflow-hidden bg-white">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2 text-stone-600 hover:bg-stone-100 text-sm font-semibold transition-colors"
                  >
                    –
                  </button>
                  <span className="px-4 py-2 text-sm font-mono font-bold text-stone-900">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-2 text-stone-600 hover:bg-stone-100 text-sm font-semibold transition-colors"
                  >
                    +
                  </button>
                </div>

                <div>
                  <div className="text-xl font-bold font-mono text-stone-900">
                    {totalPrice} <span className="text-xs font-sans text-stone-600">{t.currencyCz}</span>
                  </div>
                  <div className="text-xs text-stone-400 font-mono">
                    {t.approxEur.replace('{amount}', approxEur)}
                  </div>
                </div>
              </div>

              <button
                onClick={handleAdd}
                disabled={product.stockStatus === 'out_of_stock'}
                className="w-full sm:w-auto px-6 py-3 bg-[#064e3b] hover:bg-[#043629] text-white font-semibold text-sm rounded-lg shadow-sm active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                {isAddedRecently ? (
                  <>
                    <Check className="w-4 h-4 text-amber-300" />
                    <span>{t.addedToCart}</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4 text-amber-300" />
                    <span>{t.addToCart}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
