import React, { useState } from 'react';
import { Language, Product, WeightOption } from '../types';
import { useI18n } from '../i18n/translations';
import { CZK_TO_EUR_RATE } from '../data/seedProducts';
import { PastryVisual } from './PastryVisual';
import { Plus, Eye, Check } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  currentLang: Language;
  onAddToCart: (product: Product, weight: WeightOption, quantity: number) => void;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  currentLang,
  onAddToCart,
  onQuickView,
}) => {
  const t = useI18n(currentLang);
  const [selectedWeight, setSelectedWeight] = useState<WeightOption>('250g');
  const [isAddedRecently, setIsAddedRecently] = useState(false);

  const currentPrice = product.prices[selectedWeight] || product.basePrice;
  const approxEur = (currentPrice * CZK_TO_EUR_RATE).toFixed(2);
  const pieceEstimate = product.pieceCountHint ? product.pieceCountHint[selectedWeight] : null;

  const handleAdd = () => {
    onAddToCart(product, selectedWeight, 1);
    setIsAddedRecently(true);
    setTimeout(() => setIsAddedRecently(false), 1600);
  };

  const isOutOfStock = product.stockStatus === 'out_of_stock';

  return (
    <article className="group bg-white rounded-xl border border-stone-200/90 overflow-hidden flex flex-col hover:border-stone-300 hover:shadow-md transition-all duration-200">
      {/* Product Image Slot (65%-70% of upper visual) */}
      <div className="relative aspect-4/3 w-full bg-[#fcfaf6] overflow-hidden border-b border-stone-100">
        <PastryVisual
          imageKey={product.image}
          alt={product.name[currentLang]}
          className="w-full h-full"
        />

        {/* Quick View Floating Action Overlay on Hover */}
        <div className="absolute inset-0 bg-stone-900/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none group-hover:pointer-events-auto">
          <button
            onClick={() => onQuickView(product)}
            className="px-3.5 py-1.5 text-xs font-semibold text-stone-900 bg-white/95 hover:bg-white rounded-md shadow-sm transition-transform active:scale-95 flex items-center gap-1.5 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-stone-600" />
            <span>{t.quickView}</span>
          </button>
        </div>

        {/* Clean Unboxed Status Indicator if low or out of stock */}
        {isOutOfStock ? (
          <div className="absolute top-3 left-3 bg-stone-900/90 text-white text-[11px] font-semibold px-2 py-0.5 rounded-sm">
            {t.outOfStock}
          </div>
        ) : product.stockStatus === 'low_stock' ? (
          <div className="absolute top-3 left-3 bg-amber-500/90 text-stone-900 text-[11px] font-semibold px-2 py-0.5 rounded-sm">
            {t.lowStock}
          </div>
        ) : null}
      </div>

      {/* Product Details Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          {/* Unboxed Metadata (Category & Dietary Notes with Dot Separator) */}
          <div className="flex items-center gap-2 text-xs text-stone-500 font-medium truncate">
            <span className="text-[#064e3b] font-semibold">
              {product.dietary[0] || 'Artisanal'}
            </span>
            <span aria-hidden="true" className="text-stone-300">·</span>
            <span>{product.dietary[1] || 'Čerstvě pečené'}</span>
            {pieceEstimate && (
              <>
                <span aria-hidden="true" className="text-stone-300">·</span>
                <span className="font-mono">{t.piecesApprox.replace('{count}', pieceEstimate)}</span>
              </>
            )}
          </div>

          {/* Product Title */}
          <h3
            onClick={() => onQuickView(product)}
            className="text-base font-semibold text-stone-900 group-hover:text-[#064e3b] transition-colors cursor-pointer line-clamp-1"
            title={product.name[currentLang]}
          >
            {product.name[currentLang]}
          </h3>

          {/* Short Description */}
          <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
            {product.shortDescription[currentLang]}
          </p>
        </div>

        {/* Weight Selection Segmented Control */}
        <div className="space-y-1.5 pt-1 border-t border-stone-100">
          <div className="flex items-center justify-between text-[11px] text-stone-500 font-medium">
            <span>{t.weight}</span>
            {pieceEstimate && (
              <span className="font-mono text-stone-400">
                {t.piecesApprox.replace('{count}', pieceEstimate)}
              </span>
            )}
          </div>
          <div className="grid grid-cols-3 gap-1 bg-stone-100/90 p-0.5 rounded-lg border border-stone-200/60">
            {(['250g', '500g', '1kg'] as WeightOption[]).map((weight) => (
              <button
                key={weight}
                onClick={() => setSelectedWeight(weight)}
                className={`py-1 text-xs font-semibold rounded-md transition-all whitespace-nowrap shrink-0 ${
                  selectedWeight === weight
                    ? 'bg-white text-[#064e3b] shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {weight}
              </button>
            ))}
          </div>
        </div>

        {/* Price & Add to Cart Action Row */}
        <div className="pt-2 flex items-center justify-between gap-3">
          <div>
            <div className="text-lg font-bold text-stone-900 font-mono tabular-nums leading-none">
              {currentPrice} <span className="text-xs font-sans font-medium text-stone-600">{t.currencyCz}</span>
            </div>
            <div className="text-[11px] text-stone-400 font-mono mt-0.5">
              {t.approxEur.replace('{amount}', approxEur)}
            </div>
          </div>

          <button
            onClick={handleAdd}
            disabled={isOutOfStock}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-all whitespace-nowrap shrink-0 ${
              isOutOfStock
                ? 'bg-stone-100 text-stone-400 cursor-not-allowed'
                : isAddedRecently
                ? 'bg-emerald-700 text-white shadow-xs'
                : 'bg-[#064e3b] hover:bg-[#043629] text-white active:scale-95 shadow-xs'
            }`}
          >
            {isAddedRecently ? (
              <>
                <Check className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                <span>{t.addedToCart}</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                <span>{t.addToCart}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};
