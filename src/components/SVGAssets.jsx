import React from 'react';

// Common style props
// stroke="#92400E" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round"

export const CassavaRoot = ({ width = 120, height = 80, className = "" }) => (
  <svg width={width} height={height} viewBox="0 0 120 80" className={className}>
    {/* Leaves */}
    <path d="M 60,35 C 50,15 35,20 30,10 C 35,25 50,30 60,35 Z" fill="#4ADE80" stroke="#92400E" strokeWidth="3" strokeLinejoin="round" />
    <path d="M 60,35 C 65,10 80,12 85,5 C 80,20 65,30 60,35 Z" fill="#4ADE80" stroke="#92400E" strokeWidth="3" strokeLinejoin="round" />
    <path d="M 60,35 C 75,25 90,35 95,30 C 85,40 70,38 60,35 Z" fill="#4ADE80" stroke="#92400E" strokeWidth="3" strokeLinejoin="round" />
    
    {/* Cassava Root */}
    <path d="M 15,55 C 30,45 60,40 85,45 C 95,48 105,52 110,60 C 95,65 70,68 45,65 C 25,62 10,58 15,55 Z" 
      fill="#D9A05B" stroke="#92400E" strokeWidth="3.5" strokeLinejoin="round" />
    {/* Bark texture */}
    <path d="M 30,52 C 40,50 50,51 60,53" fill="none" stroke="#92400E" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M 70,55 C 80,56 90,54 100,58" fill="none" stroke="#92400E" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M 20,58 C 35,60 45,59 55,61" fill="none" stroke="#92400E" strokeWidth="2" strokeLinecap="round" />
    
    {/* Ground line */}
    <path d="M 5,72 Q 60,75 115,70" fill="none" stroke="#92400E" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

export const BrowniesSingkong = ({ width = 100, height = 100, className = "" }) => (
  <svg width={width} height={height} viewBox="0 0 100 100" className={className}>
    {/* Plate */}
    <ellipse cx="50" cy="80" rx="45" ry="12" fill="#E2E8F0" stroke="#92400E" strokeWidth="3" />
    <ellipse cx="50" cy="80" rx="35" ry="8" fill="#F8FAFC" stroke="#92400E" strokeWidth="1.5" />
    
    {/* Brownie cubes stack */}
    {/* Back brownie */}
    <path d="M 25,50 L 50,42 L 75,50 L 75,68 L 50,75 L 25,68 Z" fill="#451A03" stroke="#92400E" strokeWidth="3.5" strokeLinejoin="round" />
    <path d="M 25,50 L 50,58 L 75,50" fill="none" stroke="#92400E" strokeWidth="3" />
    <path d="M 50,58 L 50,75" fill="none" stroke="#92400E" strokeWidth="3" />
    
    {/* Front brownie */}
    <path d="M 35,60 L 55,54 L 75,60 L 75,76 L 55,82 L 35,76 Z" fill="#78350F" stroke="#92400E" strokeWidth="3.5" strokeLinejoin="round" />
    <path d="M 35,60 L 55,67 L 75,60" fill="none" stroke="#92400E" strokeWidth="3" />
    <path d="M 55,67 L 55,82" fill="none" stroke="#92400E" strokeWidth="3" />

    {/* Sparkles / Choco chips */}
    <circle cx="45" cy="58" r="2" fill="#FBBF24" />
    <circle cx="65" cy="58" r="2" fill="#4ADE80" />
    <circle cx="58" cy="62" r="2.5" fill="#FBBF24" />
    <circle cx="40" cy="64" r="2" fill="#FBBF24" />
  </svg>
);

export const DonatSingkong = ({ width = 100, height = 100, className = "" }) => (
  <svg width={width} height={height} viewBox="0 0 100 100" className={className}>
    {/* Plate */}
    <ellipse cx="50" cy="80" rx="45" ry="12" fill="#E2E8F0" stroke="#92400E" strokeWidth="3" />

    {/* Donut Body */}
    <path d="M 50,25 C 22,25 20,70 50,70 C 80,70 78,25 50,25 Z" fill="#F59E0B" stroke="#92400E" strokeWidth="3.5" strokeLinejoin="round" />
    
    {/* Glaze */}
    <path d="M 50,27 C 26,27 25,60 50,60 C 75,60 74,27 50,27 Z" fill="#F43F5E" stroke="#92400E" strokeWidth="3" strokeLinejoin="round" />
    <path d="M 32,45 C 30,48 35,50 37,47 C 39,44 42,48 45,45 C 47,42 50,48 52,44" fill="none" stroke="#92400E" strokeWidth="2.5" />

    {/* Donut Hole */}
    <ellipse cx="50" cy="46" rx="10" ry="7" fill="#FCF9F5" stroke="#92400E" strokeWidth="3.5" />
    
    {/* Sprinkles */}
    <line x1="38" y1="36" x2="42" y2="34" stroke="#FBBF24" strokeWidth="3.5" strokeLinecap="round" />
    <line x1="62" y1="36" x2="58" y2="34" stroke="#4ADE80" strokeWidth="3.5" strokeLinecap="round" />
    <line x1="68" y1="46" x2="66" y2="50" stroke="#7C3AED" strokeWidth="3.5" strokeLinecap="round" />
    <line x1="32" y1="48" x2="35" y2="52" stroke="#3B82F6" strokeWidth="3.5" strokeLinecap="round" />
  </svg>
);

export const CakeSingkong = ({ width = 100, height = 100, className = "" }) => (
  <svg width={width} height={height} viewBox="0 0 100 100" className={className}>
    {/* Plate */}
    <ellipse cx="50" cy="82" rx="45" ry="10" fill="#E2E8F0" stroke="#92400E" strokeWidth="3" />
    
    {/* Cake Slice body */}
    <path d="M 20,70 L 20,40 L 75,25 L 85,55 L 85,70 Z" fill="#FCD34D" stroke="#92400E" strokeWidth="3.5" strokeLinejoin="round" />
    
    {/* Layers */}
    <path d="M 20,55 L 85,45" fill="none" stroke="#92400E" strokeWidth="3" />
    {/* Cream layer */}
    <path d="M 20,55 L 85,45 L 85,50 L 20,60 Z" fill="#F472B6" />
    <path d="M 20,60 L 85,50" fill="none" stroke="#92400E" strokeWidth="3" />
    
    {/* Cream on top */}
    <path d="M 75,25 C 70,20 65,22 62,25 C 60,28 65,30 70,30 Z" fill="#FFFFFF" stroke="#92400E" strokeWidth="2.5" />
    
    {/* Strawberry / Cherry */}
    <circle cx="70" cy="18" r="7" fill="#EF4444" stroke="#92400E" strokeWidth="2.5" />
    <path d="M 70,11 Q 72,5 75,8" fill="none" stroke="#92400E" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

export const CheeseCassava = ({ width = 100, height = 100, className = "" }) => (
  <svg width={width} height={height} viewBox="0 0 100 100" className={className}>
    {/* Basket / Bowl */}
    <path d="M 15,55 C 15,80 85,80 85,55 Z" fill="#D97706" stroke="#92400E" strokeWidth="3.5" strokeLinejoin="round" />
    
    {/* Cassava Fries / Sticks */}
    <path d="M 30,35 L 45,65" stroke="#92400E" strokeWidth="12" strokeLinecap="round" />
    <path d="M 30,35 L 45,65" stroke="#FBBF24" strokeWidth="8" strokeLinecap="round" />
    
    <path d="M 45,30 L 52,65" stroke="#92400E" strokeWidth="12" strokeLinecap="round" />
    <path d="M 45,30 L 52,65" stroke="#FBBF24" strokeWidth="8" strokeLinecap="round" />
    
    <path d="M 62,35 L 50,65" stroke="#92400E" strokeWidth="12" strokeLinecap="round" />
    <path d="M 62,35 L 50,65" stroke="#FBBF24" strokeWidth="8" strokeLinecap="round" />

    <path d="M 72,40 L 58,68" stroke="#92400E" strokeWidth="12" strokeLinecap="round" />
    <path d="M 72,40 L 58,68" stroke="#FBBF24" strokeWidth="8" strokeLinecap="round" />

    {/* Cheese Shreds on top */}
    <path d="M 32,45 C 38,42 42,48 48,42" fill="none" stroke="#FFFBEB" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M 48,35 C 55,30 52,40 60,32" fill="none" stroke="#FFFBEB" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M 55,48 C 62,45 60,55 68,50" fill="none" stroke="#FFFBEB" strokeWidth="3.5" strokeLinecap="round" />
    
    {/* Detail outlines for sticks */}
    <path d="M 32,38 L 43,62 M 46,33 L 51,58 M 59,38 L 50,60" fill="none" stroke="#92400E" strokeWidth="1.5" />
  </svg>
);

export const BoluKukusSingkong = ({ width = 100, height = 100, className = "" }) => (
  <svg width={width} height={height} viewBox="0 0 100 100" className={className}>
    {/* Plate */}
    <ellipse cx="50" cy="85" rx="42" ry="10" fill="#E2E8F0" stroke="#92400E" strokeWidth="3" />
    
    {/* Paper Cup base */}
    <path d="M 30,55 L 35,80 L 65,80 L 70,55 Z" fill="#F9FAFB" stroke="#92400E" strokeWidth="3.5" strokeLinejoin="round" />
    {/* Pleats on paper cup */}
    <line x1="38" y1="55" x2="41" y2="80" stroke="#92400E" strokeWidth="2.5" />
    <line x1="50" y1="55" x2="50" y2="80" stroke="#92400E" strokeWidth="2.5" />
    <line x1="62" y1="55" x2="59" y2="80" stroke="#92400E" strokeWidth="2.5" />

    {/* Bolu top (divided dome/flowery steamed top) */}
    <path d="M 30,55 C 20,50 30,30 45,35 C 50,30 58,30 60,38 C 75,32 80,48 70,55 Z" 
      fill="#F472B6" stroke="#92400E" strokeWidth="3.5" strokeLinejoin="round" />
    
    {/* Colorful cracks */}
    <path d="M 45,35 C 40,42 45,55 45,55" fill="none" stroke="#FBBF24" strokeWidth="4" strokeLinecap="round" />
    <path d="M 60,38 C 58,45 55,55 55,55" fill="none" stroke="#4ADE80" strokeWidth="4" strokeLinecap="round" />
    
    {/* Outline details for cracks */}
    <path d="M 45,35 C 40,42 45,55 45,55" fill="none" stroke="#92400E" strokeWidth="1.5" />
    <path d="M 60,38 C 58,45 55,55 55,55" fill="none" stroke="#92400E" strokeWidth="1.5" />
  </svg>
);

export const NuggetSingkong = ({ width = 100, height = 100, className = "" }) => (
  <svg width={width} height={height} viewBox="0 0 100 100" className={className}>
    {/* Plate */}
    <ellipse cx="50" cy="82" rx="45" ry="11" fill="#E2E8F0" stroke="#92400E" strokeWidth="3" />
    
    {/* Stack of Nuggets */}
    {/* Nugget 1 */}
    <path d="M 22,62 C 22,50 48,50 48,60 C 48,70 22,72 22,62 Z" fill="#D97706" stroke="#92400E" strokeWidth="3" strokeLinejoin="round" />
    {/* Nugget 2 */}
    <path d="M 52,65 C 52,55 78,55 78,63 C 78,72 52,73 52,65 Z" fill="#D97706" stroke="#92400E" strokeWidth="3" strokeLinejoin="round" />
    {/* Nugget 3 (Top) */}
    <path d="M 35,48 C 35,38 65,38 65,48 C 65,58 35,58 35,48 Z" fill="#F59E0B" stroke="#92400E" strokeWidth="3.5" strokeLinejoin="round" />
    
    {/* Speckles for crispy texture */}
    <circle cx="42" cy="46" r="1.5" fill="#92400E" />
    <circle cx="50" cy="50" r="1.5" fill="#92400E" />
    <circle cx="58" cy="45" r="1.5" fill="#92400E" />
    <circle cx="30" cy="62" r="1" fill="#78350F" />
    <circle cx="70" cy="63" r="1" fill="#78350F" />
  </svg>
);

export const Whisk = ({ width = 60, height = 60, className = "" }) => (
  <svg width={width} height={height} viewBox="0 0 60 60" className={className} fill="none">
    {/* Handle */}
    <path d="M 15,45 L 25,35" stroke="#92400E" strokeWidth="3.5" strokeLinecap="round" />
    <rect x="8" y="47" width="10" height="7" rx="2" transform="rotate(-45 8 47)" fill="#FBBF24" stroke="#92400E" strokeWidth="3" />
    {/* Wires */}
    <path d="M 25,35 C 28,24 35,28 42,20 C 35,13 32,22 25,35 Z" fill="#E2E8F0" stroke="#92400E" strokeWidth="3" />
    <path d="M 25,35 C 31,18 42,28 48,15 C 38,10 30,22 25,35 Z" stroke="#92400E" strokeWidth="2.5" />
  </svg>
);

export const CookingBowl = ({ width = 70, height = 70, className = "" }) => (
  <svg width={width} height={height} viewBox="0 0 70 70" className={className}>
    {/* Bowl */}
    <path d="M 10,35 C 10,65 60,65 60,35 Z" fill="#4ADE80" stroke="#92400E" strokeWidth="3.5" strokeLinejoin="round" />
    {/* Rim */}
    <ellipse cx="35" cy="35" rx="25" ry="6" fill="#FFF" stroke="#92400E" strokeWidth="3.5" />
    {/* Batter */}
    <ellipse cx="35" cy="36" rx="23" ry="4" fill="#FBBF24" />
  </svg>
);

export const Pan = ({ width = 80, height = 60, className = "" }) => (
  <svg width={width} height={height} viewBox="0 0 80 60" className={className}>
    {/* Handle */}
    <path d="M 10,25 L 30,25" stroke="#92400E" strokeWidth="5" strokeLinecap="round" />
    <path d="M 10,25 L 30,25" stroke="#FBBF24" strokeWidth="2.5" strokeLinecap="round" />
    
    {/* Pan Body */}
    <path d="M 28,15 L 72,15 L 67,45 L 33,45 Z" fill="#64748B" stroke="#92400E" strokeWidth="3.5" strokeLinejoin="round" />
    {/* Lid handle */}
    <path d="M 45,10 C 47,5 53,5 55,10" fill="none" stroke="#92400E" strokeWidth="3.5" strokeLinecap="round" />
    {/* Lid */}
    <path d="M 26,15 Q 50,9 74,15" fill="none" stroke="#92400E" strokeWidth="3.5" strokeLinecap="round" />
  </svg>
);

export const SteamWisp = ({ width = 20, height = 40, className = "" }) => (
  <svg width={width} height={height} viewBox="0 0 20 40" className={`${className} steam-wisp`} fill="none">
    <path d="M 10,38 C 5,30 15,22 10,15 C 5,8 15,2 10,2" stroke="#92400E" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
  </svg>
);

export const SparkleIcon = ({ width = 30, height = 30, className = "" }) => (
  <svg width={width} height={height} viewBox="0 0 30 30" className={className}>
    <path d="M 15,2 Q 15,15 2,15 Q 15,15 15,28 Q 15,15 28,15 Q 15,15 15,2 Z" fill="#FBBF24" stroke="#92400E" strokeWidth="2.5" strokeLinejoin="round" />
  </svg>
);

export const CheckmarkIcon = ({ width = 28, height = 28, className = "" }) => (
  <svg width={width} height={height} viewBox="0 0 28 28" className={className} fill="none">
    <circle cx="14" cy="14" r="12" fill="#4ADE80" stroke="#92400E" strokeWidth="2.5" />
    <path d="M 9,14 L 13,18 L 19,10" stroke="#92400E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const CrossIcon = ({ width = 28, height = 28, className = "" }) => (
  <svg width={width} height={height} viewBox="0 0 28 28" className={className} fill="none">
    <circle cx="14" cy="14" r="12" fill="#EF4444" stroke="#92400E" strokeWidth="2.5" />
    <path d="M 10,10 L 18,18 M 18,10 L 10,18" stroke="#92400E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// Character - Bu Ayu (Teacher, aproned, warm smile)
export const BuAyuImage = ({ width = 160, height = 200, className = "", mood = "smile" }) => (
  <svg width={width} height={height} viewBox="0 0 160 200" className={className} fill="none">
    {/* Body / Shirt */}
    <path d="M 40,150 C 40,110 120,110 120,150 L 120,195 L 40,195 Z" fill="#FBBF24" stroke="#92400E" strokeWidth="3.5" strokeLinejoin="round" />
    
    {/* Apron */}
    <path d="M 60,135 L 100,135 L 110,195 L 50,195 Z" fill="#F4FAF6" stroke="#92400E" strokeWidth="3" strokeLinejoin="round" />
    <path d="M 60,135 Q 80,120 100,135" stroke="#92400E" strokeWidth="3" fill="none" />
    
    {/* Apron logo (little heart or leaf) */}
    <path d="M 75,158 C 75,153 85,153 85,158 C 85,163 75,168 75,168 C 75,168 65,163 65,158 C 65,153 75,153 75,158 Z" fill="#F2722E" />
    
    {/* Neck */}
    <rect x="72" y="102" width="16" height="18" rx="4" fill="#FDBA74" stroke="#92400E" strokeWidth="3.5" />
    
    {/* Head */}
    <circle cx="80" cy="72" r="34" fill="#FDBA74" stroke="#92400E" strokeWidth="3.5" />
    
    {/* Hijab / Hair Frame */}
    {/* Let's make a beautiful warm hijab or friendly hair. The screenshot shows Bu Ayu wearing a peach hijab/headscarf */}
    <path d="M 80,33 C 48,33 42,70 48,94 C 55,108 72,112 80,112 C 88,112 105,108 112,94 C 118,70 112,33 80,33 Z" 
      fill="#FCA5A5" stroke="#92400E" strokeWidth="3.5" strokeLinejoin="round" />
    <path d="M 80,38 C 58,38 52,65 60,82 C 65,88 75,90 80,90 C 85,90 95,88 100,82 C 108,65 102,38 80,38 Z" 
      fill="#FEE2E2" stroke="#92400E" strokeWidth="2.5" strokeLinejoin="round" />
    
    {/* Eyes & Eyebrows */}
    <path d="M 66,66 Q 70,63 74,66" stroke="#92400E" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M 86,66 Q 90,63 94,66" stroke="#92400E" strokeWidth="3" fill="none" strokeLinecap="round" />
    
    <circle cx="70" cy="73" r="3" fill="#92400E" />
    <circle cx="90" cy="73" r="3" fill="#92400E" />
    
    {/* Glasses */}
    <circle cx="70" cy="73" r="9" stroke="#7C3AED" strokeWidth="3.5" fill="none" />
    <circle cx="90" cy="73" r="9" stroke="#7C3AED" strokeWidth="3.5" fill="none" />
    <line x1="79" y1="73" x2="81" y2="73" stroke="#7C3AED" strokeWidth="3.5" />
    
    {/* Smile */}
    {mood === "smile" ? (
      <path d="M 72,83 Q 80,93 88,83" stroke="#92400E" strokeWidth="3.5" fill="none" strokeLinecap="round" />
    ) : (
      <path d="M 74,86 L 86,86" stroke="#92400E" strokeWidth="3.5" fill="none" strokeLinecap="round" />
    )}
    
    {/* Blush cheeks */}
    <circle cx="58" cy="78" r="4.5" fill="#EF4444" opacity="0.3" />
    <circle cx="102" cy="78" r="4.5" fill="#EF4444" opacity="0.3" />
  </svg>
);

// Character - Atri (Teenage girl, curious expression)
export const AtriImage = ({ width = 160, height = 200, className = "", mood = "curious" }) => (
  <svg width={width} height={height} viewBox="0 0 160 200" className={className} fill="none">
    {/* Ponytail Hair (Back) */}
    <path d="M 98,60 C 115,50 130,70 120,95 C 110,105 98,85 98,80 Z" fill="#4B5563" stroke="#92400E" strokeWidth="3.5" />
    <circle cx="98" cy="70" r="5" fill="#EF4444" /> {/* Hairtie */}

    {/* Body / School Shirt */}
    <path d="M 40,150 C 40,120 120,120 120,150 L 120,195 L 40,195 Z" fill="#E0F2FE" stroke="#92400E" strokeWidth="3.5" strokeLinejoin="round" />
    {/* Collar */}
    <path d="M 60,145 L 80,165 L 100,145" stroke="#92400E" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M 70,145 L 80,128 L 90,145" stroke="#92400E" strokeWidth="3" fill="#FFFFFF" />

    {/* Neck */}
    <rect x="72" y="112" width="16" height="20" rx="3" fill="#FED7AA" stroke="#92400E" strokeWidth="3.5" />
    
    {/* Head */}
    <circle cx="80" cy="78" r="34" fill="#FED7AA" stroke="#92400E" strokeWidth="3.5" />
    
    {/* Front Hair / Bangs */}
    <path d="M 48,68 C 55,42 105,42 112,68 C 105,58 92,62 80,58 C 68,62 55,58 48,68 Z" 
      fill="#4B5563" stroke="#92400E" strokeWidth="3.5" strokeLinejoin="round" />
    
    {/* Eyebrows */}
    {mood === "curious" ? (
      <>
        {/* Left eyebrow raised, right normal */}
        <path d="M 60,56 Q 66,50 72,58" stroke="#92400E" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M 88,60 Q 94,57 100,60" stroke="#92400E" strokeWidth="3" fill="none" strokeLinecap="round" />
      </>
    ) : (
      <>
        <path d="M 60,60 Q 66,57 72,60" stroke="#92400E" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M 88,60 Q 94,57 100,60" stroke="#92400E" strokeWidth="3" fill="none" strokeLinecap="round" />
      </>
    )}

    {/* Eyes */}
    {mood === "curious" ? (
      <>
        <circle cx="66" cy="72" r="5" fill="#92400E" />
        <circle cx="94" cy="72" r="5.5" fill="#92400E" />
        {/* white reflection */}
        <circle cx="65" cy="70" r="1.5" fill="#FFFFFF" />
        <circle cx="93" cy="70" r="1.8" fill="#FFFFFF" />
      </>
    ) : (
      <>
        <circle cx="66" cy="72" r="4" fill="#92400E" />
        <circle cx="94" cy="72" r="4" fill="#92400E" />
        <circle cx="65" cy="71" r="1" fill="#FFFFFF" />
        <circle cx="93" cy="71" r="1" fill="#FFFFFF" />
      </>
    )}

    {/* Mouth */}
    {mood === "curious" ? (
      <path d="M 76,86 C 76,82 84,82 84,86 C 84,90 76,90 76,86" fill="#F43F5E" stroke="#92400E" strokeWidth="2.5" />
    ) : (
      <path d="M 74,85 Q 80,90 86,85" stroke="#92400E" strokeWidth="3" fill="none" strokeLinecap="round" />
    )}

    {/* Blush cheeks */}
    <circle cx="58" cy="82" r="3.5" fill="#EF4444" opacity="0.3" />
    <circle cx="102" cy="82" r="3.5" fill="#EF4444" opacity="0.3" />
  </svg>
);
