import React from 'react';
import { Language } from '../types';
import { useI18n } from '../i18n/translations';
import { Lock, MapPin, Phone, Mail, ShieldCheck, Heart } from 'lucide-react';

interface FooterProps {
  currentLang: Language;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ currentLang, onOpenAdmin }) => {
  const t = useI18n(currentLang);

  return (
    <footer className="bg-stone-900 text-stone-300 pt-14 pb-10 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              <span className="text-xl font-bold font-display text-white tracking-tight">
                Al-Sham Sweets
              </span>
            </div>
            <p className="text-xs sm:text-sm text-stone-400 max-w-md leading-relaxed">
              {t.footerAbout}
            </p>
            <div className="flex items-center gap-4 text-xs text-stone-400 pt-2">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>100% Halal certifikace</span>
              </span>
              <span>·</span>
              <span>Pravé Antep pistácie</span>
            </div>
          </div>

          {/* Pickup Locations */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              {t.footerPickupTitle}
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                <span>{t.footerPraguePickup}</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                <span>{t.footerBrnoPickup}</span>
              </li>
              <li className="text-[11px] text-stone-500 pt-1">
                Po–So 10:00–19:00 (Praha) · Po–Pá 11:00–18:30 (Brno)
              </li>
            </ul>
          </div>

          {/* Contact & Orders */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Zákaznická podpora ČR
            </h4>
            <div className="space-y-2 text-xs text-stone-400">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-emerald-400" />
                <span className="font-mono text-stone-200">+420 777 890 123</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-emerald-400" />
                <span>objednavky@alshamsweets.cz</span>
              </div>
              <div className="text-[11px] text-stone-500 pt-2">
                IČO: 19842026 · Plátce DPH · Česká republika
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Quiet Copyright & Secret Admin Access Button */}
        <div className="pt-8 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <div>
            © {new Date().getFullYear()} Al-Sham Sweets s.r.o. Všechna práva vyhrazena.
          </div>

          {/* Secret Admin Access Button */}
          <button
            onClick={onOpenAdmin}
            className="group flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-400 hover:text-amber-300 transition-colors text-xs cursor-pointer"
            title="Přihlášení do administrace obchodu (PIN 2026)"
          >
            <Lock className="w-3.5 h-3.5 text-stone-400 group-hover:text-amber-300 transition-colors" />
            <span>{t.footerAdminBtn}</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
