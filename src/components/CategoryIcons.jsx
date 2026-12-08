import React from 'react';

/**
 * Duotone SVG icons matching the reference image style:
 * Slate outlines (#1e293b / #334155), vibrant cyan/sky-blue accents (#00a8e8 / #38bdf8),
 * and subtle decorative sparkle/dot accents.
 */

export function BodyGlassIcon({ className = '', size = 72 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Decorative sparkles */}
      <circle cx="16" cy="18" r="1.5" fill="#38bdf8" />
      <path d="M56 16L57 19L60 20L57 21L56 24L55 21L52 20L55 19L56 16Z" fill="#38bdf8" />
      <circle cx="63" cy="28" r="1" fill="#94a3b8" />
      
      {/* Car Body Silhouette */}
      <path 
        d="M10 46L14 36C15.5 32 19 30 23 30H47C51 30 54.5 32 56 36L60 46C62 46.5 63 48.5 63 51V55C63 56 62 57 61 57H57M9 57H11M9 57C8 57 7 56 7 55V51C7 48.5 8 46.5 10 46" 
        stroke="#1e293b" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" 
      />
      {/* Car Base & Bumpers */}
      <path d="M11 57H17M27 57H43M53 57H61" stroke="#1e293b" strokeWidth="2.2" strokeLinecap="round" />
      
      {/* Front Windshield & Glass (Cyan accent highlight) */}
      <path 
        d="M20 33L16 43H33V33H20Z" 
        fill="#38bdf8" fillOpacity="0.25" stroke="#0284c7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" 
      />
      <path 
        d="M37 33V43H54L50 33H37Z" 
        fill="#38bdf8" fillOpacity="0.25" stroke="#0284c7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" 
      />
      
      {/* Windshield Wiper line */}
      <line x1="22" y1="42" x2="30" y2="36" stroke="#0284c7" strokeWidth="2" strokeLinecap="round" />
      
      {/* Headlights */}
      <path d="M10 48H15" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M55 48H60" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" />
      
      {/* Wheels */}
      <circle cx="22" cy="57" r="5" stroke="#1e293b" strokeWidth="2.2" fill="#ffffff" />
      <circle cx="22" cy="57" r="2" fill="#38bdf8" />
      <circle cx="48" cy="57" r="5" stroke="#1e293b" strokeWidth="2.2" fill="#ffffff" />
      <circle cx="48" cy="57" r="2" fill="#38bdf8" />
    </svg>
  );
}

export function FiltersIcon({ className = '', size = 72 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Decorative sparkles */}
      <path d="M16 19L17 21L19 22L17 23L16 25L15 23L13 22L15 21L16 19Z" fill="#38bdf8" />
      <circle cx="58" cy="20" r="1.5" fill="#38bdf8" />
      <circle cx="14" cy="52" r="1" fill="#94a3b8" />
      
      {/* Outer Filter Cartridge Frame */}
      <rect x="20" y="18" width="32" height="38" rx="3" stroke="#1e293b" strokeWidth="2.2" fill="#ffffff" />
      
      {/* Top and Bottom Cyan Caps / Seals */}
      <rect x="18" y="15" width="36" height="5" rx="2" fill="#38bdf8" stroke="#0284c7" strokeWidth="1.8" />
      <rect x="18" y="54" width="36" height="5" rx="2" fill="#38bdf8" stroke="#0284c7" strokeWidth="1.8" />
      
      {/* Pleated Filter Paper Zigzag / Accordion Slats */}
      <path d="M26 21V53" stroke="#1e293b" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="3 2" />
      <path d="M31 21V53" stroke="#0284c7" strokeWidth="2" strokeLinecap="round" />
      <path d="M36 21V53" stroke="#1e293b" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="3 2" />
      <path d="M41 21V53" stroke="#0284c7" strokeWidth="2" strokeLinecap="round" />
      <path d="M46 21V53" stroke="#1e293b" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="3 2" />

      {/* Airflow / Particle ripples */}
      <path d="M23 26L29 32" stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M23 38L29 44" stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M43 26L49 32" stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M43 38L49 44" stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function BrakeSystemIcon({ className = '', size = 72 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Decorative sparkles */}
      <circle cx="16" cy="48" r="1.5" fill="#38bdf8" />
      <path d="M57 17L58 19L60 20L58 21L57 23L56 21L54 20L56 19L57 17Z" fill="#38bdf8" />
      <circle cx="20" cy="22" r="1" fill="#94a3b8" />
      
      {/* Outer Ventilated Rotor Disc */}
      <circle cx="36" cy="38" r="22" stroke="#1e293b" strokeWidth="2.2" fill="#ffffff" />
      <circle cx="36" cy="38" r="17" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="2 3" />
      
      {/* Rotor Drilled Holes */}
      <circle cx="36" cy="24" r="1.5" fill="#1e293b" />
      <circle cx="46" cy="28" r="1.5" fill="#1e293b" />
      <circle cx="48" cy="42" r="1.5" fill="#1e293b" />
      <circle cx="42" cy="51" r="1.5" fill="#1e293b" />
      <circle cx="30" cy="51" r="1.5" fill="#1e293b" />
      <circle cx="24" cy="42" r="1.5" fill="#1e293b" />
      <circle cx="26" cy="28" r="1.5" fill="#1e293b" />

      {/* Center Hub */}
      <circle cx="36" cy="38" r="8" stroke="#1e293b" strokeWidth="2" fill="#f8fafc" />
      <circle cx="36" cy="38" r="3.5" fill="#38bdf8" />
      <circle cx="36" cy="34" r="1" fill="#1e293b" />
      <circle cx="40" cy="38" r="1" fill="#1e293b" />
      <circle cx="36" cy="42" r="1" fill="#1e293b" />
      <circle cx="32" cy="38" r="1" fill="#1e293b" />

      {/* Brake Caliper (Top-right with cyan highlight) */}
      <path 
        d="M40 18C44 19 48 21 51 24C55 28 57 32 58 37L51 38C50 35 48 32 46 30C43 27 41 26 38 25L40 18Z" 
        fill="#38bdf8" fillOpacity="0.3" stroke="#0284c7" strokeWidth="2.2" strokeLinejoin="round" 
      />
      {/* Caliper Mounting Bracket */}
      <path d="M49 22L54 18" stroke="#0284c7" strokeWidth="2" strokeLinecap="round" />
      <circle cx="53" cy="20" r="1.5" fill="#0284c7" />
    </svg>
  );
}

export function SuspensionSteeringIcon({ className = '', size = 72 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Decorative sparkles */}
      <path d="M17 19L18 21L20 22L18 23L17 25L16 23L14 22L16 21L17 19Z" fill="#38bdf8" />
      <circle cx="56" cy="51" r="1.5" fill="#38bdf8" />
      <circle cx="54" cy="20" r="1" fill="#94a3b8" />
      
      {/* Shock Absorber Top Mount */}
      <circle cx="28" cy="18" r="4" stroke="#1e293b" strokeWidth="2" fill="#ffffff" />
      <circle cx="28" cy="18" r="1.5" fill="#38bdf8" />
      <path d="M28 22V27" stroke="#1e293b" strokeWidth="2.2" strokeLinecap="round" />

      {/* Shock Piston Rod */}
      <line x1="28" y1="27" x2="28" y2="46" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />

      {/* Helical Coil Spring around shock */}
      <path 
        d="M23 28C28 27 34 29 33 32C32 35 22 34 23 37C24 40 34 39 33 42C32 45 22 44 23 47C24 50 34 49 33 52" 
        stroke="#0284c7" strokeWidth="2.2" strokeLinecap="round" fill="none" 
      />

      {/* Shock Cylinder Body */}
      <rect x="24" y="44" width="8" height="15" rx="2" fill="#38bdf8" fillOpacity="0.35" stroke="#1e293b" strokeWidth="2" />
      {/* Bottom Mount */}
      <circle cx="28" cy="62" r="3" stroke="#1e293b" strokeWidth="2" fill="#ffffff" />

      {/* Steering Wheel / Tie Rod Accent on the Right */}
      <circle cx="50" cy="34" r="13" stroke="#1e293b" strokeWidth="2.2" fill="none" />
      <circle cx="50" cy="34" r="4" stroke="#0284c7" strokeWidth="2" fill="#38bdf8" fillOpacity="0.3" />
      <line x1="50" y1="30" x2="50" y2="21" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
      <line x1="47" y1="37" x2="39" y2="43" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
      <line x1="53" y1="37" x2="61" y2="43" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function WheelsHubsBearingsIcon({ className = '', size = 72 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Decorative sparkles */}
      <circle cx="15" cy="24" r="1.5" fill="#38bdf8" />
      <path d="M58 48L59 50L61 51L59 52L58 54L57 52L55 51L57 50L58 48Z" fill="#38bdf8" />
      <circle cx="55" cy="18" r="1" fill="#94a3b8" />
      
      {/* Main Wheel Bearing Outer Ring */}
      <circle cx="40" cy="40" r="20" stroke="#1e293b" strokeWidth="2.2" fill="#ffffff" />
      <circle cx="40" cy="40" r="16" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="3 3" />

      {/* Bearing Cage / Cyan Raceway */}
      <circle cx="40" cy="40" r="12" fill="#38bdf8" fillOpacity="0.25" stroke="#0284c7" strokeWidth="1.8" />

      {/* Steel Ball Bearings */}
      <circle cx="40" cy="28" r="2.8" stroke="#1e293b" strokeWidth="1.8" fill="#ffffff" />
      <circle cx="48.5" cy="31.5" r="2.8" stroke="#1e293b" strokeWidth="1.8" fill="#ffffff" />
      <circle cx="52" cy="40" r="2.8" stroke="#1e293b" strokeWidth="1.8" fill="#ffffff" />
      <circle cx="48.5" cy="48.5" r="2.8" stroke="#1e293b" strokeWidth="1.8" fill="#ffffff" />
      <circle cx="40" cy="52" r="2.8" stroke="#1e293b" strokeWidth="1.8" fill="#ffffff" />
      <circle cx="31.5" cy="48.5" r="2.8" stroke="#1e293b" strokeWidth="1.8" fill="#ffffff" />
      <circle cx="28" cy="40" r="2.8" stroke="#1e293b" strokeWidth="1.8" fill="#ffffff" />
      <circle cx="31.5" cy="31.5" r="2.8" stroke="#1e293b" strokeWidth="1.8" fill="#ffffff" />

      {/* Inner Hub Bore */}
      <circle cx="40" cy="40" r="6" stroke="#1e293b" strokeWidth="2.2" fill="#f8fafc" />

      {/* Second Bearing / Hub Assy behind on top-left */}
      <circle cx="25" cy="25" r="13" stroke="#1e293b" strokeWidth="2" fill="#ffffff" />
      <circle cx="25" cy="25" r="9" stroke="#0284c7" strokeWidth="1.5" fill="#38bdf8" fillOpacity="0.2" />
      <circle cx="25" cy="25" r="4" stroke="#1e293b" strokeWidth="1.8" fill="#ffffff" />
      <circle cx="25" cy="18" r="1.5" fill="#1e293b" />
      <circle cx="32" cy="25" r="1.5" fill="#1e293b" />
      <circle cx="18" cy="25" r="1.5" fill="#1e293b" />
    </svg>
  );
}

export function EngineTransmissionIcon({ className = '', size = 72 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Decorative sparkles */}
      <path d="M15 48L16 50L18 51L16 52L15 54L14 52L12 51L14 50L15 48Z" fill="#38bdf8" />
      <circle cx="58" cy="20" r="1.5" fill="#38bdf8" />
      <circle cx="18" cy="19" r="1" fill="#94a3b8" />
      
      {/* Engine Block Main Body */}
      <rect x="22" y="27" width="28" height="25" rx="3" stroke="#1e293b" strokeWidth="2.2" fill="#ffffff" />
      
      {/* Cylinder Head / Valve Cover (Cyan top) */}
      <path d="M25 27V22C25 20.5 26.5 19 28 19H44C45.5 19 47 20.5 47 22V27H25Z" fill="#38bdf8" fillOpacity="0.3" stroke="#0284c7" strokeWidth="2" />
      
      {/* Oil Cap / Pulley on top */}
      <rect x="33" y="16" width="6" height="3" rx="1" fill="#0284c7" />

      {/* Intake / Exhaust Manifold Pipes on Left */}
      <path d="M22 32H14C12.5 32 12 33.5 12 35V39H15" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
      <path d="M22 41H16V47H19" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />

      {/* Alternator / Pulley Belt on Right */}
      <circle cx="55" cy="34" r="5" stroke="#1e293b" strokeWidth="2" fill="#ffffff" />
      <circle cx="55" cy="34" r="2" fill="#38bdf8" />
      <circle cx="55" cy="46" r="4" stroke="#1e293b" strokeWidth="2" fill="#ffffff" />
      <circle cx="55" cy="46" r="1.5" fill="#38bdf8" />
      {/* Belt loop */}
      <line x1="50" y1="34" x2="50" y2="46" stroke="#0284c7" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="60" y1="34" x2="59" y2="46" stroke="#0284c7" strokeWidth="1.8" strokeLinecap="round" />

      {/* Transmission / Gearbox Lines on Engine Block */}
      <path d="M27 34H45" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="2 3" />
      <circle cx="36" cy="42" r="5" stroke="#0284c7" strokeWidth="2" fill="#38bdf8" fillOpacity="0.2" />
      <circle cx="36" cy="42" r="2" fill="#0284c7" />
    </svg>
  );
}

export function GenuineItemsIcon({ className = '', size = 72 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Decorative sparkles */}
      <circle cx="16" cy="22" r="1.5" fill="#38bdf8" />
      <path d="M57 20L58 22L60 23L58 24L57 26L56 24L54 23L56 22L57 20Z" fill="#38bdf8" />
      <path d="M16 48L17 50L19 51L17 52L16 54L15 52L13 51L15 50L16 48Z" fill="#38bdf8" />
      <circle cx="58" cy="48" r="1" fill="#94a3b8" />
      
      {/* Genuine Shield Body */}
      <path 
        d="M36 15L52 21C52 35 44 47 36 53C28 47 20 35 20 21L36 15Z" 
        fill="#ffffff" stroke="#1e293b" strokeWidth="2.2" strokeLinejoin="round" 
      />

      {/* Inner Cyan Ribbon / Shield Glow */}
      <path 
        d="M36 19L48 24C48 35 41 44 36 49C31 44 24 35 24 24L36 19Z" 
        fill="#38bdf8" fillOpacity="0.25" stroke="#0284c7" strokeWidth="1.8" strokeLinejoin="round" 
      />

      {/* Verified OEM Checkmark */}
      <path 
        d="M29 34L34 39L44 28" 
        stroke="#0284c7" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" 
      />

      {/* Certified Quality Star at bottom */}
      <path 
        d="M36 43L37 45.5L39.5 46L37.5 47.5L38 50L36 48.5L34 50L34.5 47.5L32.5 46L35 45.5L36 43Z" 
        fill="#0284c7" 
      />

      {/* Ribbon Tails */}
      <path d="M26 49L21 57L27 55L31 59L31 51" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" fill="#ffffff" />
      <path d="M46 49L51 57L45 55L41 59L41 51" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" fill="#ffffff" />
    </svg>
  );
}

// Icon mapper helper
export function CategoryIcon({ categoryId, size = 72, className = '' }) {
  switch (categoryId) {
    case 'body-glass':
      return <BodyGlassIcon size={size} className={className} />;
    case 'filters':
      return <FiltersIcon size={size} className={className} />;
    case 'brake-system':
      return <BrakeSystemIcon size={size} className={className} />;
    case 'suspension-steering':
      return <SuspensionSteeringIcon size={size} className={className} />;
    case 'wheels-bearings':
      return <WheelsHubsBearingsIcon size={size} className={className} />;
    case 'engine-transmission':
      return <EngineTransmissionIcon size={size} className={className} />;
    case 'genuine-items':
      return <GenuineItemsIcon size={size} className={className} />;
    default:
      return <GenuineItemsIcon size={size} className={className} />;
  }
}

export function DummyPartPlaceholder({ categoryId, label = 'Photo Coming Soon', size = 58, compact = false }) {
  return (
    <div className={`dummy-part-placeholder ${compact ? 'compact' : ''}`}>
      <CategoryIcon categoryId={categoryId} size={size} />
      {!compact && <span className="dummy-part-badge">{label}</span>}
    </div>
  );
}
