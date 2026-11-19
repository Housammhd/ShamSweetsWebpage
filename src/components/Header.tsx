import React, { useState } from 'react';
import { Language } from '../types';
import { useI18n } from '../i18n/translations';
import { ShoppingBag, Menu, X, Sparkles, Globe } from 'lucide-react';

interface HeaderProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  cartCount: number;
  onOpenCart: () => void;
  freeShippingProgress: {
    qualifies: boolean;
    remaining: number;
    threshold: number;
  };
}

export const Header: React.FC<HeaderProps> = ({
  currentLang,
  onLanguageChange,
  cartCount,
  onOpenCart,
  freeShippingProgress,
}) => {
  const t = useI18n(currentLang);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bannerDismissed, setBannerDismissed] = useState(false);

  const languages: { code: Language; label: string; flag: string }[] = [
    { code: 'cs', label: 'CZ', flag: '🇨🇿' },
    { code: 'en', label: 'EN', flag: '🇬🇧' },
    { code: 'ar', label: 'عربي', flag: '🇸🇾' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#fdfbf7]/95 backdrop-blur-md border-b border-stone-200/80 transition-colors">
      {/* Slim Promotional Delivery Banner (Max 36px) */}
      {!bannerDismissed && (
        <div className="bg-[#064e3b] text-white text-xs px-4 py-1.5 flex items-center justify-between font-medium">
          <div className="mx-auto flex items-center gap-2 text-center truncate">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
            <span className="tracking-wide">
              {freeShippingProgress.qualifies
                ? t.freeShippingUnlocked
                : `${t.freeShippingNotice} · ${t.freeShippingRemaining.replace(
                    '{amount}',
                    freeShippingProgress.remaining.toString()
                  )}`}
            </span>
          </div>
          <button
            onClick={() => setBannerDismissed(true)}
            className="text-white/70 hover:text-white p-0.5 text-xs ml-2 shrink-0"
            aria-label="Dismiss banner"
          >
            ✕
          </button>
        </div>
      )}

      {/* Main Top Bar (Strict 3-zone contract) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8 h-18">
          {/* Zone 1: Brand Wordmark (Single text element) */}
          <a
            href="#catalog"
            className="text-xl sm:text-2xl font-display font-bold tracking-tight text-[#064e3b] hover:text-[#043629] transition-colors whitespace-nowrap shrink-0 flex items-center gap-2"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shrink-0" />
            <span>Al-Sham Sweets</span>
          </a>

          {/* Zone 2: Navigation Links (single-line, concise) */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-stone-700">
            <a
              href="#catalog"
              className="hover:text-[#064e3b] hover:underline underline-offset-8 transition-colors whitespace-nowrap shrink-0"
            >
              {t.navCatalog}
            </a>
            <a
              href="#story"
              className="hover:text-[#064e3b] hover:underline underline-offset-8 transition-colors whitespace-nowrap shrink-0"
            >
              {t.navStory}
            </a>
            <a
              href="#ingredients"
              className="hover:text-[#064e3b] hover:underline underline-offset-8 transition-colors whitespace-nowrap shrink-0"
            >
              {t.navIngredients}
            </a>
            <a
              href="#delivery"
              className="hover:text-[#064e3b] hover:underline underline-offset-8 transition-colors whitespace-nowrap shrink-0"
            >
              {t.navDelivery}
            </a>
          </nav>

          {/* Zone 3: Actions (Language toggle + Primary Cart Action) */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Language Switcher Segmented Control */}
            <div className="flex items-center bg-stone-100 rounded-lg p-0.5 border border-stone-200">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => onLanguageChange(lang.code)}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all whitespace-nowrap shrink-0 ${
                    currentLang === lang.code
                      ? 'bg-[#064e3b] text-white shadow-xs'
                      : 'text-stone-600 hover:text-stone-950'
                  }`}
                  title={lang.label}
                >
                  <span className="mr-1">{lang.flag}</span>
                  <span>{lang.label}</span>
                </button>
              ))}
            </div>

            {/* Primary Action: Shopping Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative flex items-center gap-2 px-3.5 py-2 text-sm font-semibold text-white bg-[#064e3b] hover:bg-[#043629] active:scale-95 transition-all rounded-lg shadow-sm whitespace-nowrap shrink-0"
              aria-label="Open Shopping Cart"
            >
              <ShoppingBag className="w-4 h-4 text-amber-300 shrink-0" />
              <span className="hidden sm:inline font-mono tabular-nums">{cartCount}</span>
              {cartCount > 0 && (
                <span className="sm:hidden absolute -top-1.5 -right-1.5 w-5 h-5 bg-amber-500 text-stone-900 rounded-full text-[11px] font-bold flex items-center justify-center font-mono">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-stone-700 hover:bg-stone-100"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-stone-200 bg-[#fdfbf7] px-4 py-4 space-y-3 animate-in fade-in duration-150">
          <nav className="flex flex-col space-y-2 text-base font-medium text-stone-800">
            <a
              href="#catalog"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-stone-100 transition-colors"
            >
              {t.navCatalog}
            </a>
            <a
              href="#story"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-stone-100 transition-colors"
            >
              {t.navStory}
            </a>
            <a
              href="#ingredients"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-stone-100 transition-colors"
            >
              {t.navIngredients}
            </a>
            <a
              href="#delivery"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-stone-100 transition-colors"
            >
              {t.navDelivery}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
