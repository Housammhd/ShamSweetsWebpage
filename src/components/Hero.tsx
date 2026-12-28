import React from 'react';
import { Language } from '../types';
import { useI18n } from '../i18n/translations';
import { PistachioHeroGraphic } from './PistachioHeroGraphic';
import { ArrowRight, ShieldCheck, Truck, Sparkles, Award } from 'lucide-react';

interface HeroProps {
  currentLang: Language;
}

export const Hero: React.FC<HeroProps> = ({ currentLang }) => {
  const t = useI18n(currentLang);

  const heroTitles: Record<Language, { kicker: string; title: string; subtitle: string; cta: string; storyCta: string }> = {
    cs: {
      kicker: 'Řemeslná levantská cukrárna v Česku',
      title: 'Pravé arabské cukroví s čerstvými pistáciemi',
      subtitle:
        'Tradiční křupavá baklava, horké knafeh a jemný maamoul pečené každý den podle rodinných receptur z Damašku. Z poctivého másla ghí a výběrových zelených pistácií, s doručením až k vašim dveřím po celé ČR.',
      cta: 'Prohlédnout sladkosti',
      storyCta: 'Tajemství receptur',
    },
    en: {
      kicker: 'Artisanal Levantine Pastry in Czechia',
      title: 'Authentic Arabic Sweets with Genuine Pistachios',
      subtitle:
        'Crispy 40-layer baklava, golden cheese knafeh, and fragrant maamoul baked daily following heritage Damascene traditions. Handcrafted with pure clarified ghee and emerald Antep pistachios, delivered anywhere in the Czech Republic.',
      cta: 'Explore Catalog',
      storyCta: 'Our Craftsmanship',
    },
    ar: {
      kicker: 'الحلويات الشامية الحرفية الأولى في جمهورية التشيك',
      title: 'أصالة الحلويات العربية بالفستق الحلبي الأخضر',
      subtitle:
        'بقلاوة مقرمشة بأربعين طبقة، كنافة نابلسية بالجبن البلدي، ومعمول فاخر بالتمر والجوز. نخبزها يومياً في التشيك بالسمن البلدي الطبيعي ونسلمها طازجة ومحكمة الإغلاق لكافة المدن والمحافظات.',
      cta: 'تصفح الحلويات والأسعار',
      storyCta: 'سر الصنعة الشامية',
    },
  };

  const content = heroTitles[currentLang] || heroTitles.cs;

  return (
    <section className="relative overflow-hidden pt-8 pb-14 lg:py-16 bg-[#fdfbf7] border-b border-stone-200">
      {/* Background Accent Gradient Flairs */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-emerald-900/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-amber-500/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Editorial & Value Proposition */}
          <div className="lg:col-span-7 space-y-6">
            {/* Clean Unboxed Kicker */}
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#064e3b]">
              <span className="w-2 h-2 rounded-full bg-[#d97706]" />
              <span>{content.kicker}</span>
              <span className="text-stone-300">·</span>
              <span className="text-stone-500">Praha & Brno</span>
            </div>

            {/* Display Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-[#064e3b] leading-[1.15] text-balance">
              {content.title}
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-stone-600 leading-relaxed max-w-2xl">
              {content.subtitle}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#catalog"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#064e3b] hover:bg-[#043629] active:scale-98 transition-all rounded-lg shadow-sm group whitespace-nowrap"
              >
                <span>{content.cta}</span>
                <ArrowRight className="w-4 h-4 text-amber-300 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </a>

              <a
                href="#story"
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-stone-700 bg-white hover:bg-stone-50 border border-stone-200 rounded-lg transition-colors whitespace-nowrap shadow-xs"
              >
                <span>{content.storyCta}</span>
              </a>
            </div>

            {/* Trust Quote / Assurance */}
            <div className="pt-4 border-t border-stone-200/80 flex items-center gap-3 text-xs text-stone-500">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>
                100% Halal & vegetariánské · Bez palmového oleje · Baleno v termo obalech s garancí čerstvosti
              </span>
            </div>
          </div>

          {/* Right Column: Visual Focal Centerpiece (Fresh Open Pistachio) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md bg-white p-3 sm:p-4 rounded-2xl border border-stone-200/90 shadow-sm">
              <div className="relative">
                <PistachioHeroGraphic className="w-full" />
                <div className="absolute top-3 right-3 z-10 text-[11px] font-mono font-medium text-stone-800 uppercase tracking-wider bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-md border border-stone-200/80 shadow-xs">
                  Antep Pistachios · 1. Jakost
                </div>
              </div>
              <div className="text-center pt-3 pb-1">
                <p className="text-xs font-display italic text-[#064e3b]">
                  „Každé křupnutí odhaluje poklad zeleného zlata Orientu.“
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Item Quality & Delivery Strip (Full width row below split) */}
        <div className="mt-14 pt-8 border-t border-stone-200/70 grid grid-cols-2 md:grid-cols-4 gap-6 text-stone-700">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-emerald-50 text-[#064e3b] shrink-0 border border-emerald-100">
              <Sparkles className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <div className="text-sm font-bold text-stone-900">Pravé Antep pistácie</div>
              <div className="text-xs text-stone-500 mt-0.5">Ručně tříděné zelené zlato</div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-amber-50 text-amber-700 shrink-0 border border-amber-100">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-stone-900">Máslo Ghí (Samneh)</div>
              <div className="text-xs text-stone-500 mt-0.5">Bez levných náhražek a olejů</div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-emerald-50 text-[#064e3b] shrink-0 border border-emerald-100">
              <Truck className="w-5 h-5 text-emerald-700" />
            </div>
            <div>
              <div className="text-sm font-bold text-stone-900">Zásilkovna & DPD</div>
              <div className="text-xs text-stone-500 mt-0.5">Doručení po celé ČR do 48h</div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-stone-100 text-stone-700 shrink-0 border border-stone-200">
              <ShieldCheck className="w-5 h-5 text-emerald-700" />
            </div>
            <div>
              <div className="text-sm font-bold text-stone-900">Osobní odběr Praha & Brno</div>
              <div className="text-xs text-stone-500 mt-0.5">ZDARMA na pobočkách</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
