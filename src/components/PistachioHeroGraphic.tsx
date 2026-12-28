import React, { useState } from 'react';
import heroPistachioPhoto from '../assets/images/hero_fresh_pistachio_1798418433515.jpg';

export const PistachioHeroGraphic: React.FC<{ className?: string }> = ({ className = '' }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className={`relative w-full aspect-square overflow-hidden rounded-xl bg-stone-100 ${className}`}>
      {!imgError ? (
        <img
          src={heroPistachioPhoto}
          alt="Čerstvé otevřené zelené Antep pistácie s okvětními lístky damašské růže"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-700 hover:scale-103"
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-emerald-900/10 via-amber-50 to-stone-100 flex flex-col items-center justify-center p-6 text-center">
          <span className="text-sm font-display font-semibold text-[#064e3b]">
            Antep Pistachios · 1. Jakost
          </span>
        </div>
      )}
    </div>
  );
};
