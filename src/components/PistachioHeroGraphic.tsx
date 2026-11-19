import React from 'react';

export const PistachioHeroGraphic: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Ambient Warm Golden Glow Backdrop */}
      <div className="absolute w-72 h-72 md:w-96 md:h-96 rounded-full bg-gradient-to-tr from-amber-400/20 via-emerald-500/15 to-amber-200/30 blur-2xl pointer-events-none" />

      {/* Decorative Traditional Levantine Arabesque Arch / Halo */}
      <svg
        viewBox="0 0 400 400"
        className="w-full h-full max-w-[420px] max-h-[420px] drop-shadow-xl relative z-10"
      >
        <defs>
          <linearGradient id="pistachioShell" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fffbeb" />
            <stop offset="40%" stopColor="#fef3c7" />
            <stop offset="80%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#92400e" />
          </linearGradient>

          <linearGradient id="pistachioKernel" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#bbf7d0" />
            <stop offset="35%" stopColor="#4ade80" />
            <stop offset="70%" stopColor="#16a34a" />
            <stop offset="100%" stopColor="#14532d" />
          </linearGradient>

          <linearGradient id="pistachioSkin" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f43f5e" />
            <stop offset="50%" stopColor="#9f1239" />
            <stop offset="100%" stopColor="#4c0519" />
          </linearGradient>

          <linearGradient id="goldFiligree" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="50%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#78350f" />
          </linearGradient>
        </defs>

        {/* Outer Arabesque Ring */}
        <circle cx="200" cy="200" r="170" fill="none" stroke="url(#goldFiligree)" strokeWidth="1.5" strokeDasharray="4 6" opacity="0.6" />
        <circle cx="200" cy="200" r="162" fill="none" stroke="#064e3b" strokeWidth="0.8" opacity="0.3" />

        {/* 8-Point Star Compass Accent behind Pistachio */}
        <g stroke="url(#goldFiligree)" strokeWidth="1" fill="none" opacity="0.35">
          <path d="M200,30 L205,195 L370,200 L205,205 L200,370 L195,205 L30,200 L195,195 Z" />
          <path d="M80,80 L196,196 L320,320 L204,204 L80,320 L196,204 L320,80 L204,196 Z" />
        </g>

        {/* Botanical Sprig / Pistachio Olive Leaves */}
        <g opacity="0.85">
          <path d="M120,290 C100,260 70,270 50,290 C70,305 100,305 120,290 Z" fill="#15803d" />
          <path d="M120,290 C100,260 70,270 50,290" stroke="#86efac" strokeWidth="1" fill="none" />
          
          <path d="M280,105 C310,120 330,100 350,90 C330,80 300,85 280,105 Z" fill="#166534" />
          <path d="M280,105 C310,120 330,100 350,90" stroke="#86efac" strokeWidth="0.8" fill="none" />
        </g>

        {/* Cast Shadow of the Main Pistachio */}
        <ellipse cx="205" cy="265" rx="85" ry="24" fill="#064e3b" opacity="0.2" filter="blur(4px)" />

        {/* MAIN CRACKED OPEN PISTACHIO */}
        <g transform="translate(10, -5)">
          {/* Left Shell Valve (Angled outward) */}
          <path
            d="M175,120 C130,135 110,185 125,235 C140,265 170,268 185,255 C165,240 148,215 152,180 C155,150 168,132 175,120 Z"
            fill="url(#pistachioShell)"
            stroke="#b45309"
            strokeWidth="1.5"
          />
          {/* Left Shell Rim Highlight */}
          <path
            d="M175,120 C168,132 155,150 152,180 C148,215 165,240 185,255"
            stroke="#fffbeb"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />

          {/* Right Shell Valve (Angled outward on opposite side) */}
          <path
            d="M215,120 C260,135 280,185 265,235 C250,265 220,268 205,255 C225,240 242,215 238,180 C235,150 222,132 215,120 Z"
            fill="url(#pistachioShell)"
            stroke="#b45309"
            strokeWidth="1.5"
          />
          {/* Right Shell Rim Highlight */}
          <path
            d="M215,120 C222,132 235,150 238,180 C242,215 225,240 205,255"
            stroke="#fffbeb"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />

          {/* Pistachio Internal Nut Cavity (Dark warm amber depth) */}
          <ellipse cx="195" cy="195" rx="38" ry="58" fill="#451a03" />

          {/* Botanical Purple/Crimson Papery Inner Skin Peel */}
          <path
            d="M175,160 C165,185 168,220 180,240 C170,225 168,190 175,160 Z"
            fill="url(#pistachioSkin)"
            opacity="0.9"
          />
          <path
            d="M215,160 C225,185 222,220 210,240 C220,225 222,190 215,160 Z"
            fill="url(#pistachioSkin)"
            opacity="0.9"
          />

          {/* THE VIBRANT EMERALD PISTACHIO KERNEL (Emerging from the open shell) */}
          <path
            d="M195,130 C165,145 160,185 170,220 C180,245 210,245 220,220 C230,185 225,145 195,130 Z"
            fill="url(#pistachioKernel)"
            stroke="#15803d"
            strokeWidth="1.5"
          />

          {/* Organic kernel cleft / groove down the middle */}
          <path
            d="M195,135 C190,165 198,195 194,235"
            stroke="#14532d"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
          {/* Highlight ridge on kernel lobe */}
          <path
            d="M182,150 C175,170 178,200 184,215"
            stroke="#86efac"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M208,150 C215,170 212,200 206,215"
            stroke="#4ade80"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />

          {/* Natural Kernel Texture Creases */}
          <path d="M176,175 Q185,170 192,174" stroke="#15803d" strokeWidth="1.2" fill="none" />
          <path d="M197,185 Q205,180 214,186" stroke="#15803d" strokeWidth="1.2" fill="none" />
          <path d="M178,198 Q187,194 193,197" stroke="#15803d" strokeWidth="1.2" fill="none" />
        </g>

        {/* Scattered Cracked Antep Pistachio Halves & Damascus Rose Petals */}
        <g transform="translate(290, 240) rotate(35)">
          <ellipse cx="0" cy="0" rx="14" ry="8" fill="url(#pistachioKernel)" />
          <ellipse cx="0" cy="0" rx="11" ry="5" fill="#4ade80" />
          <path d="M-6,-4 Q0,4 6,-4" stroke="#14532d" strokeWidth="1" fill="none" />
        </g>

        {/* Damascus Fragrant Rose Petal */}
        <path
          d="M95,215 C80,205 75,225 85,235 C95,240 105,225 95,215 Z"
          fill="#e11d48"
          opacity="0.9"
        />
        <path
          d="M90,218 Q95,226 92,232"
          stroke="#fda4af"
          strokeWidth="0.8"
          fill="none"
        />

        {/* Golden Honey Drop / Orange Blossom Glisten */}
        <circle cx="212" cy="142" r="3" fill="#ffffff" opacity="0.9" />
        <circle cx="178" cy="168" r="2" fill="#ffffff" opacity="0.8" />
      </svg>
    </div>
  );
};
