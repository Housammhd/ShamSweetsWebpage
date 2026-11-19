import React, { useState } from 'react';

interface PastryVisualProps {
  imageKey: string;
  alt: string;
  className?: string;
}

export const PastryVisual: React.FC<PastryVisualProps> = ({ imageKey, alt, className = '' }) => {
  const [imgError, setImgError] = useState(false);

  // If the imageKey is a direct HTTP/HTTPS URL and hasn't errored
  const isUrl = imageKey.startsWith('http://') || imageKey.startsWith('https://') || imageKey.startsWith('data:');

  if (isUrl && !imgError) {
    return (
      <img
        src={imageKey}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${className}`}
      />
    );
  }

  // Artisanal High-Fidelity Vector Renderers for Levantine Pastries
  switch (imageKey) {
    case 'baklava_pistachio':
      return (
        <div className={`relative w-full h-full bg-gradient-to-br from-amber-50 via-emerald-950/5 to-amber-100/30 flex items-center justify-center p-6 overflow-hidden ${className}`}>
          {/* Subtle Arabesque Background Pattern */}
          <svg className="absolute inset-0 w-full h-full opacity-5 pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M50 0 L100 50 L50 100 L0 50 Z M50 15 L85 50 L50 85 L15 50 Z" fill="none" stroke="#064e3b" strokeWidth="1" />
          </svg>
          <svg viewBox="0 0 240 180" className="w-full h-full max-h-48 drop-shadow-md transition-transform duration-500 group-hover:scale-105">
            <defs>
              <linearGradient id="goldPhyllo" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fef3c7" />
                <stop offset="40%" stopColor="#f59e0b" />
                <stop offset="80%" stopColor="#b45309" />
                <stop offset="100%" stopColor="#78350f" />
              </linearGradient>
              <linearGradient id="emeraldPistachio" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#86efac" />
                <stop offset="50%" stopColor="#22c55e" />
                <stop offset="100%" stopColor="#15803d" />
              </linearGradient>
              <linearGradient id="syrupShine" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Brass Serving Tray Rim */}
            <ellipse cx="120" cy="130" rx="95" ry="32" fill="#d97706" opacity="0.15" />
            <ellipse cx="120" cy="128" rx="88" ry="28" fill="#fef3c7" opacity="0.4" />

            {/* Diamond Cut Baklava 1 (Main Focal) */}
            <g transform="translate(15, -5)">
              {/* Bottom base shadow */}
              <polygon points="105,135 60,110 105,95 150,115" fill="#451a03" opacity="0.3" />
              {/* Layer 1: Phyllo Base */}
              <polygon points="105,128 60,105 105,88 150,108" fill="url(#goldPhyllo)" />
              {/* Micro phyllo layer lines */}
              <line x1="60" y1="103" x2="105" y2="126" stroke="#92400e" strokeWidth="1" opacity="0.6" />
              <line x1="105" y1="126" x2="150" y2="106" stroke="#92400e" strokeWidth="1" opacity="0.6" />
              <line x1="60" y1="99" x2="105" y2="122" stroke="#fef3c7" strokeWidth="0.8" opacity="0.8" />
              
              {/* Dense Crushed Pistachio Middle Layer */}
              <polygon points="105,115 62,94 105,79 148,98" fill="url(#emeraldPistachio)" />
              <circle cx="85" cy="104" r="3" fill="#14532d" />
              <circle cx="102" cy="112" r="2.5" fill="#4ade80" />
              <circle cx="120" cy="105" r="3.2" fill="#166534" />
              <circle cx="132" cy="101" r="2" fill="#86efac" />
              <circle cx="75" cy="98" r="2" fill="#15803d" />

              {/* Upper Phyllo Layers */}
              <polygon points="105,102 65,82 105,68 145,86" fill="url(#goldPhyllo)" />
              <polygon points="105,92 68,74 105,60 142,77" fill="url(#goldPhyllo)" />

              {/* Top Surface Diamond */}
              <polygon points="105,84 70,68 105,52 140,68" fill="#fde68a" stroke="#d97706" strokeWidth="1" />
              <polygon points="104,78 78,67 104,56 130,67" fill="url(#syrupShine)" />

              {/* Heavy Pistachio Dusting on Top */}
              <ellipse cx="105" cy="68" rx="20" ry="10" fill="url(#emeraldPistachio)" />
              <circle cx="98" cy="66" r="2.5" fill="#14532d" />
              <circle cx="106" cy="65" r="3" fill="#4ade80" />
              <circle cx="112" cy="69" r="2" fill="#15803d" />
              <circle cx="104" cy="71" r="2.2" fill="#86efac" />
            </g>

            {/* Second Adjacent Baklava Diamond */}
            <g transform="translate(68, 12) scale(0.72)">
              <polygon points="105,128 60,105 105,88 150,108" fill="url(#goldPhyllo)" />
              <polygon points="105,115 62,94 105,79 148,98" fill="url(#emeraldPistachio)" />
              <polygon points="105,84 70,68 105,52 140,68" fill="#fde68a" stroke="#b45309" strokeWidth="1" />
              <ellipse cx="105" cy="68" rx="16" ry="8" fill="url(#emeraldPistachio)" />
            </g>

            {/* Scattered Antep Pistachios & Rose Petals */}
            <ellipse cx="65" cy="138" rx="6" ry="3.5" fill="#15803d" transform="rotate(-15 65 138)" />
            <ellipse cx="64" cy="137" rx="4" ry="2" fill="#4ade80" transform="rotate(-15 65 138)" />
            <ellipse cx="175" cy="135" rx="7" ry="4" fill="#15803d" transform="rotate(25 175 135)" />
            <path d="M190,125 Q195,122 198,126 Q194,130 190,125 Z" fill="#e11d48" opacity="0.85" />
          </svg>
        </div>
      );

    case 'kunafa_cheese':
      return (
        <div className={`relative w-full h-full bg-gradient-to-br from-amber-50 to-orange-50/40 flex items-center justify-center p-6 overflow-hidden ${className}`}>
          <svg viewBox="0 0 240 180" className="w-full h-full max-h-48 drop-shadow-md transition-transform duration-500 group-hover:scale-105">
            <defs>
              <linearGradient id="copperPan" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#b45309" />
                <stop offset="50%" stopColor="#d97706" />
                <stop offset="100%" stopColor="#78350f" />
              </linearGradient>
              <linearGradient id="knafehCrust" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fbbf24" />
                <stop offset="50%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#d97706" />
              </linearGradient>
            </defs>

            {/* Copper Skillet Base */}
            <ellipse cx="120" cy="120" rx="84" ry="42" fill="url(#copperPan)" />
            <ellipse cx="120" cy="116" rx="78" ry="38" fill="#451a03" />

            {/* Melting Cheese Core Base */}
            <ellipse cx="120" cy="112" rx="74" ry="34" fill="#fef9c3" />

            {/* Spun Kadaif Golden Crust with Texture Strands */}
            <ellipse cx="120" cy="106" rx="72" ry="32" fill="url(#knafehCrust)" />

            {/* Kadaif pastry hair strands */}
            <path d="M60,105 Q90,92 120,105 T180,105" stroke="#fef08a" strokeWidth="2" fill="none" opacity="0.8" />
            <path d="M65,110 Q95,98 125,110 T175,110" stroke="#f59e0b" strokeWidth="1.5" fill="none" opacity="0.9" />
            <path d="M70,102 Q100,90 130,102 T170,102" stroke="#fde047" strokeWidth="2" fill="none" />
            <path d="M80,114 Q110,104 140,114 T165,114" stroke="#d97706" strokeWidth="1.5" fill="none" />

            {/* Melting Cheese Stretch Lift */}
            <path d="M110,105 Q120,70 130,60 Q135,75 140,106 Z" fill="#fef08a" opacity="0.95" />
            <path d="M115,100 Q122,75 128,62" stroke="#ffffff" strokeWidth="2" fill="none" />

            {/* Center Pistachio Ring & Rose Petals */}
            <ellipse cx="120" cy="100" rx="36" ry="15" fill="#15803d" />
            <ellipse cx="120" cy="100" rx="32" ry="13" fill="#22c55e" />
            <ellipse cx="120" cy="100" rx="20" ry="8" fill="#86efac" />
            <circle cx="120" cy="98" r="4" fill="#e11d48" />
            <circle cx="114" cy="99" r="3" fill="#be123c" />
            <circle cx="126" cy="99" r="3" fill="#be123c" />

            {/* Glossy Rose Syrup Sheen */}
            <ellipse cx="120" cy="92" rx="45" ry="12" fill="#ffffff" opacity="0.25" />
          </svg>
        </div>
      );

    case 'maamoul_dates':
      return (
        <div className={`relative w-full h-full bg-gradient-to-br from-stone-50 to-amber-50/50 flex items-center justify-center p-6 overflow-hidden ${className}`}>
          <svg viewBox="0 0 240 180" className="w-full h-full max-h-48 drop-shadow-md transition-transform duration-500 group-hover:scale-105">
            <defs>
              <radialGradient id="maamoulShading" cx="50%" cy="40%" r="60%">
                <stop offset="0%" stopColor="#fef3c7" />
                <stop offset="60%" stopColor="#fde68a" />
                <stop offset="85%" stopColor="#d97706" />
                <stop offset="100%" stopColor="#92400e" />
              </radialGradient>
            </defs>

            {/* Rustic Ceramic Dish */}
            <ellipse cx="120" cy="128" rx="85" ry="28" fill="#e2e8f0" opacity="0.5" />
            <ellipse cx="120" cy="125" rx="80" ry="24" fill="#f8fafc" />

            {/* Date-filled Ma'amoul (Carved Dome with intricate ridges) */}
            <g transform="translate(0, -10)">
              {/* Shadow */}
              <ellipse cx="120" cy="124" rx="45" ry="16" fill="#78350f" opacity="0.25" />

              {/* Semolina Dome Body */}
              <path d="M75,115 C75,80 165,80 165,115 C165,125 75,125 75,115 Z" fill="url(#maamoulShading)" />

              {/* Wood-carved geometric petal ridges */}
              <path d="M120,82 L120,118" stroke="#b45309" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M100,86 L94,115" stroke="#b45309" strokeWidth="2" strokeLinecap="round" />
              <path d="M140,86 L146,115" stroke="#b45309" strokeWidth="2" strokeLinecap="round" />
              <path d="M84,95 L80,112" stroke="#b45309" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M156,95 L160,112" stroke="#b45309" strokeWidth="1.8" strokeLinecap="round" />

              {/* Crown rosette */}
              <circle cx="120" cy="85" r="5" fill="#fef3c7" stroke="#92400e" strokeWidth="1.5" />
              
              {/* Powdered Sugar Dusting */}
              <ellipse cx="120" cy="96" rx="26" ry="10" fill="#ffffff" opacity="0.75" />
              <circle cx="112" cy="94" r="1.5" fill="#ffffff" />
              <circle cx="128" cy="92" r="1.2" fill="#ffffff" />
              <circle cx="122" cy="100" r="1.5" fill="#ffffff" />
            </g>

            {/* Second Ma'amoul cut open showing Medjool Date Filling */}
            <g transform="translate(62, 10) scale(0.65)">
              <ellipse cx="120" cy="120" rx="38" ry="14" fill="#78350f" opacity="0.3" />
              <path d="M82,112 C82,82 158,82 158,112 Z" fill="url(#maamoulShading)" />
              {/* Dark rich date paste core */}
              <ellipse cx="120" cy="106" rx="24" ry="10" fill="#3f1d0b" />
              <ellipse cx="120" cy="106" rx="18" ry="7" fill="#271105" />
              {/* Crushed walnut piece inside */}
              <circle cx="122" cy="105" r="4" fill="#ca8a04" />
            </g>
          </svg>
        </div>
      );

    case 'halawet_jibn':
      return (
        <div className={`relative w-full h-full bg-gradient-to-br from-rose-50/50 via-slate-50 to-emerald-50/30 flex items-center justify-center p-6 overflow-hidden ${className}`}>
          <svg viewBox="0 0 240 180" className="w-full h-full max-h-48 drop-shadow-md transition-transform duration-500 group-hover:scale-105">
            <defs>
              <linearGradient id="cheeseDough" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="60%" stopColor="#fdfbf7" />
                <stop offset="100%" stopColor="#f5efe6" />
              </linearGradient>
              <linearGradient id="ashtaCream" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#fef08a" stopOpacity="0.4" />
              </linearGradient>
            </defs>

            {/* Elegant White Porcelain Plate */}
            <ellipse cx="120" cy="124" rx="90" ry="26" fill="#e2e8f0" opacity="0.4" />
            <ellipse cx="120" cy="122" rx="84" ry="22" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />

            {/* Roll 1 (Left Diagonal) */}
            <g transform="translate(15, -8)">
              {/* Cheese Dough Cylindrical Wrap */}
              <path d="M50,110 L110,85 L145,102 L85,127 Z" fill="url(#cheeseDough)" stroke="#e5e7eb" strokeWidth="1" />
              {/* Exposed Ashta Cream Filling on Open Face */}
              <ellipse cx="68" cy="118" rx="18" ry="9" fill="url(#ashtaCream)" stroke="#fde047" strokeWidth="0.8" />
              <ellipse cx="68" cy="118" rx="14" ry="6" fill="#fef9c3" />
              {/* Crushed Emerald Pistachio Dust on Open Face */}
              <ellipse cx="68" cy="118" rx="10" ry="4" fill="#15803d" />
              <circle cx="68" cy="118" r="2" fill="#4ade80" />

              {/* Candied Damascus Rose Petal Jam on Top */}
              <ellipse cx="110" cy="98" rx="12" ry="5" fill="#e11d48" opacity="0.9" />
              <circle cx="107" cy="97" r="3" fill="#be123c" />
              <circle cx="114" cy="97" r="2.5" fill="#f43f5e" />

              {/* Generous Ground Pistachio Sprinkles */}
              <ellipse cx="110" cy="103" rx="16" ry="6" fill="#16a34a" />
              <circle cx="104" cy="103" r="2.2" fill="#86efac" />
              <circle cx="115" cy="102" r="2" fill="#14532d" />
            </g>

            {/* Roll 2 (Adjacent parallel roll) */}
            <g transform="translate(50, 10) scale(0.9)">
              <path d="M50,110 L110,85 L145,102 L85,127 Z" fill="url(#cheeseDough)" stroke="#e5e7eb" strokeWidth="0.8" />
              <ellipse cx="68" cy="118" rx="16" ry="8" fill="url(#ashtaCream)" />
              <ellipse cx="68" cy="118" rx="9" ry="3.5" fill="#15803d" />
              <ellipse cx="110" cy="98" rx="10" ry="4" fill="#e11d48" />
            </g>
          </svg>
        </div>
      );

    case 'barazek_sesame':
      return (
        <div className={`relative w-full h-full bg-gradient-to-br from-amber-50 to-stone-100 flex items-center justify-center p-6 overflow-hidden ${className}`}>
          <svg viewBox="0 0 240 180" className="w-full h-full max-h-48 drop-shadow-md transition-transform duration-500 group-hover:scale-105">
            <defs>
              <radialGradient id="sesameCrust" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fef3c7" />
                <stop offset="70%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#b45309" />
              </radialGradient>
            </defs>

            {/* Cookie 1: Sesame Top View */}
            <g transform="translate(-10, 0)">
              <ellipse cx="95" cy="105" rx="42" ry="24" fill="#78350f" opacity="0.25" />
              <ellipse cx="95" cy="100" rx="42" ry="24" fill="url(#sesameCrust)" />
              
              {/* Sesame Seeds Dense Cluster */}
              <ellipse cx="85" cy="95" rx="3" ry="1.2" fill="#fef9c3" transform="rotate(20 85 95)" />
              <ellipse cx="102" cy="98" rx="3" ry="1.2" fill="#fef9c3" transform="rotate(-30 102 98)" />
              <ellipse cx="92" cy="106" rx="3.2" ry="1.3" fill="#fef9c3" transform="rotate(45 92 106)" />
              <ellipse cx="112" cy="95" rx="3" ry="1.2" fill="#fef9c3" transform="rotate(10 112 95)" />
              <ellipse cx="78" cy="102" rx="3" ry="1.2" fill="#fef9c3" transform="rotate(-15 78 102)" />
              <ellipse cx="98" cy="90" rx="3.2" ry="1.2" fill="#fef9c3" transform="rotate(60 98 90)" />
              <ellipse cx="108" cy="105" rx="3" ry="1.2" fill="#fef9c3" transform="rotate(-40 108 105)" />
            </g>

            {/* Cookie 2: Leaning and flipped showing the Pistachio Studded Underside! */}
            <g transform="translate(65, -15)">
              <ellipse cx="100" cy="115" rx="40" ry="22" fill="#78350f" opacity="0.25" />
              {/* Golden biscuit rim */}
              <ellipse cx="100" cy="110" rx="40" ry="22" fill="#d97706" />
              {/* Underside surface loaded with Pistachios */}
              <ellipse cx="100" cy="108" rx="36" ry="19" fill="#15803d" />

              {/* Individual Pistachio Bits */}
              <ellipse cx="88" cy="104" rx="6" ry="3.5" fill="#4ade80" transform="rotate(15 88 104)" />
              <ellipse cx="108" cy="102" rx="7" ry="4" fill="#22c55e" transform="rotate(-20 108 102)" />
              <ellipse cx="98" cy="114" rx="6.5" ry="3.8" fill="#86efac" transform="rotate(35 98 114)" />
              <ellipse cx="115" cy="112" rx="5.5" ry="3.2" fill="#166534" transform="rotate(-10 115 112)" />
              <ellipse cx="82" cy="111" rx="5" ry="3" fill="#15803d" transform="rotate(40 82 111)" />
            </g>
          </svg>
        </div>
      );

    case 'royal_box':
      return (
        <div className={`relative w-full h-full bg-gradient-to-br from-emerald-950 via-emerald-900 to-amber-950/90 flex items-center justify-center p-6 overflow-hidden ${className}`}>
          <svg viewBox="0 0 240 180" className="w-full h-full max-h-48 drop-shadow-lg transition-transform duration-500 group-hover:scale-105">
            <defs>
              <linearGradient id="goldBox" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="40%" stopColor="#eab308" />
                <stop offset="80%" stopColor="#ca8a04" />
                <stop offset="100%" stopColor="#854d0e" />
              </linearGradient>
            </defs>

            {/* Box Shadow */}
            <polygon points="120,150 45,115 120,80 195,115" fill="#022c22" opacity="0.6" />

            {/* Octagonal Luxury Presentation Box Base */}
            <polygon points="120,142 50,110 50,95 120,127 190,95 190,110" fill="#a16207" />

            {/* Box Top Lid Surface */}
            <polygon points="120,126 50,94 120,62 190,94" fill="url(#goldBox)" stroke="#fef08a" strokeWidth="1" />

            {/* Inner Emerald Velvet Lining Border */}
            <polygon points="120,120 58,92 120,68 182,92" fill="#064e3b" stroke="#ca8a04" strokeWidth="1.5" />

            {/* Assorted Miniatures inside box */}
            {/* Baklava diamond 1 */}
            <polygon points="120,90 105,82 120,74 135,82" fill="#fde047" stroke="#15803d" strokeWidth="1.2" />
            <circle cx="120" cy="82" r="3" fill="#22c55e" />

            {/* Asawer bird nest left */}
            <circle cx="95" cy="92" r="9" fill="#f59e0b" />
            <circle cx="95" cy="92" r="5" fill="#15803d" />

            {/* Maamoul right */}
            <circle cx="145" cy="92" r="9" fill="#fde68a" stroke="#b45309" strokeWidth="1" />
            <circle cx="145" cy="92" r="3" fill="#ffffff" />

            {/* Halawet roll front */}
            <rect x="110" y="98" width="20" height="8" rx="3" fill="#ffffff" stroke="#e11d48" strokeWidth="0.8" />
            <circle cx="120" cy="102" r="2" fill="#e11d48" />

            {/* Gold Ribbon Satin Cross & Bow */}
            <path d="M120,62 L120,126" stroke="#fef08a" strokeWidth="3" opacity="0.85" />
            <path d="M50,94 L190,94" stroke="#fef08a" strokeWidth="3" opacity="0.85" />
            <circle cx="120" cy="94" r="7" fill="#facc15" stroke="#ca8a04" strokeWidth="1.5" />
            <circle cx="120" cy="94" r="3.5" fill="#854d0e" />
          </svg>
        </div>
      );

    case 'asawer_pistachio':
      return (
        <div className={`relative w-full h-full bg-gradient-to-br from-amber-50 to-emerald-50/40 flex items-center justify-center p-6 overflow-hidden ${className}`}>
          <svg viewBox="0 0 240 180" className="w-full h-full max-h-48 drop-shadow-md transition-transform duration-500 group-hover:scale-105">
            <ellipse cx="120" cy="115" rx="46" ry="26" fill="#78350f" opacity="0.25" />
            {/* Crinkled Ringlet Phyllo */}
            <circle cx="120" cy="100" r="36" fill="none" stroke="#f59e0b" strokeWidth="14" strokeDasharray="6 2" />
            <circle cx="120" cy="100" r="36" fill="none" stroke="#d97706" strokeWidth="10" />
            <circle cx="120" cy="100" r="36" fill="none" stroke="#fef3c7" strokeWidth="4" />
            
            {/* Filled Core of Whole Emerald Pistachios */}
            <circle cx="120" cy="100" r="24" fill="#064e3b" />
            <circle cx="114" cy="94" r="6" fill="#4ade80" />
            <circle cx="126" cy="96" r="6.5" fill="#22c55e" />
            <circle cx="120" cy="107" r="7" fill="#15803d" />
            <circle cx="112" cy="105" r="5" fill="#86efac" />
            <circle cx="128" cy="106" r="5.5" fill="#166534" />
          </svg>
        </div>
      );

    default:
      // Namoura / Basbousa or general sweet
      return (
        <div className={`relative w-full h-full bg-gradient-to-br from-amber-50 to-orange-50/50 flex items-center justify-center p-6 overflow-hidden ${className}`}>
          <svg viewBox="0 0 240 180" className="w-full h-full max-h-48 drop-shadow-md transition-transform duration-500 group-hover:scale-105">
            <polygon points="120,140 50,105 120,70 190,105" fill="#78350f" opacity="0.25" />
            {/* Semolina Cake Square */}
            <polygon points="120,132 55,100 120,68 185,100" fill="#f59e0b" stroke="#b45309" strokeWidth="1" />
            <polygon points="120,122 62,94 120,66 178,94" fill="#fbbf24" />
            {/* Roasted Blanched Almond in Center */}
            <ellipse cx="120" cy="94" rx="14" ry="7" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.2" transform="rotate(-30 120 94)" />
            <circle cx="120" cy="94" r="2" fill="#ca8a04" />
          </svg>
        </div>
      );
  }
};
