import React from 'react';
import { Language } from '../types';
import { useI18n } from '../i18n/translations';
import { Sparkles, Heart, Award, ShieldCheck, MapPin } from 'lucide-react';

interface StorySectionProps {
  currentLang: Language;
}

export const StorySection: React.FC<StorySectionProps> = ({ currentLang }) => {
  const t = useI18n(currentLang);

  return (
    <section id="story" className="py-16 sm:py-20 bg-[#f8f5ee] border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-14">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#064e3b] flex items-center justify-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Al-Sham Sweets Heritage</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#064e3b] text-balance">
            {t.craftSectionTitle}
          </h2>
          <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
            {t.craftSectionLead}
          </p>
        </div>

        {/* 3 Core Pillars Grid */}
        <div id="ingredients" className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Pillar 1: Pistachios */}
          <div className="bg-white rounded-2xl p-7 border border-stone-200/90 shadow-xs space-y-4 hover:border-emerald-300 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#064e3b] flex items-center justify-center border border-emerald-100">
              <span className="text-2xl">🌱</span>
            </div>
            <h3 className="text-lg font-bold font-display text-stone-900">
              {t.pistachioFeatureTitle}
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              {t.pistachioFeatureDesc}
            </p>
            <div className="pt-2 text-[11px] font-mono text-[#064e3b] font-semibold flex items-center gap-1">
              <span>Antep Green Emerald · 1. Jakost</span>
            </div>
          </div>

          {/* Pillar 2: Pure Ghee */}
          <div className="bg-white rounded-2xl p-7 border border-stone-200/90 shadow-xs space-y-4 hover:border-amber-300 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center border border-amber-100">
              <span className="text-2xl">🧈</span>
            </div>
            <h3 className="text-lg font-bold font-display text-stone-900">
              {t.gheeFeatureTitle}
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              {t.gheeFeatureDesc}
            </p>
            <div className="pt-2 text-[11px] font-mono text-amber-800 font-semibold flex items-center gap-1">
              <span>100% Čisté Ghí · Žádný palmový tuk</span>
            </div>
          </div>

          {/* Pillar 3: Flower Blossom Waters */}
          <div className="bg-white rounded-2xl p-7 border border-stone-200/90 shadow-xs space-y-4 hover:border-rose-300 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-700 flex items-center justify-center border border-rose-100">
              <span className="text-2xl">🌹</span>
            </div>
            <h3 className="text-lg font-bold font-display text-stone-900">
              {t.waterFeatureTitle}
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              {t.waterFeatureDesc}
            </p>
            <div className="pt-2 text-[11px] font-mono text-rose-800 font-semibold flex items-center gap-1">
              <span>Destilovaná růžová a pomerančová voda</span>
            </div>
          </div>
        </div>

        {/* Local Czech Production Note */}
        <div id="delivery" className="mt-12 bg-white rounded-2xl p-6 sm:p-8 border border-stone-200/90 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs">
          <div className="space-y-1 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 text-xs font-bold text-[#064e3b] uppercase tracking-wider">
              <MapPin className="w-4 h-4 text-emerald-700" />
              <span>Čerstvá pekárna v České republice</span>
            </div>
            <h4 className="text-lg font-bold font-display text-stone-900">
              Pečeme každý den ráno v Praze i Brně
            </h4>
            <p className="text-xs sm:text-sm text-stone-600 max-w-xl">
              Žádné mražené dovozy. Naše cukroví putuje přímo z pece do hermetické dárkové krabičky
              s termo-izolací a je doručováno do 24–48 hodin kurýrem nebo Zásilkovnou po celé ČR.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <div className="px-4 py-2.5 rounded-xl bg-emerald-50 text-emerald-950 text-xs font-medium border border-emerald-100 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              <span>Garance křupavosti 30 dní</span>
            </div>
            <div className="px-4 py-2.5 rounded-xl bg-amber-50 text-amber-950 text-xs font-medium border border-amber-100 flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-700" />
              <span>Certifikace Halal & EKO</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
