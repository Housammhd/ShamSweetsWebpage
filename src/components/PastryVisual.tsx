import React, { useState } from 'react';

import baklavaPhoto from '../assets/images/photo_baklava_pistachio_1798418433923.jpg';
import kunafaPhoto from '../assets/images/photo_kunafa_cheese_1798418434980.jpg';
import maamoulPhoto from '../assets/images/photo_maamoul_dates_1798418436998.jpg';
import halawetPhoto from '../assets/images/photo_halawet_jibn_1798418436226.jpg';
import barazekPhoto from '../assets/images/photo_barazek_sesame_1798418437388.jpg';
import royalBoxPhoto from '../assets/images/photo_royal_box_1798418438222.jpg';
import asawerPhoto from '../assets/images/photo_asawer_pistachio_1798418439442.jpg';
import namouraPhoto from '../assets/images/photo_namoura_cake_1798418439344.jpg';

const PRODUCT_PHOTOS: Record<string, string> = {
  baklava_pistachio: baklavaPhoto,
  kunafa_cheese: kunafaPhoto,
  maamoul_dates: maamoulPhoto,
  halawet_jibn: halawetPhoto,
  barazek_sesame: barazekPhoto,
  royal_box: royalBoxPhoto,
  asawer_pistachio: asawerPhoto,
  namoura_cake: namouraPhoto,
};

interface PastryVisualProps {
  imageKey: string;
  alt: string;
  className?: string;
}

export const PastryVisual: React.FC<PastryVisualProps> = ({ imageKey, alt, className = '' }) => {
  const [imgError, setImgError] = useState(false);

  const isExternalOrDataUrl =
    imageKey.startsWith('http://') ||
    imageKey.startsWith('https://') ||
    imageKey.startsWith('data:') ||
    imageKey.startsWith('/');

  const resolvedSrc = PRODUCT_PHOTOS[imageKey] || (isExternalOrDataUrl ? imageKey : baklavaPhoto);

  if (!imgError && resolvedSrc) {
    return (
      <img
        src={resolvedSrc}
        alt={alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${className}`}
      />
    );
  }

  // Zero-Broken-Image resilient styled fallback
  return (
    <div
      className={`relative w-full h-full bg-gradient-to-br from-amber-50 via-stone-100 to-emerald-50 flex flex-col items-center justify-center p-4 text-center ${className}`}
    >
      <div className="w-10 h-10 rounded-full bg-emerald-900/10 flex items-center justify-center mb-2">
        <span className="w-3 h-3 rounded-full bg-[#064e3b]" />
      </div>
      <span className="text-xs font-display font-semibold text-[#064e3b] line-clamp-2 max-w-[180px]">
        {alt}
      </span>
    </div>
  );
};
