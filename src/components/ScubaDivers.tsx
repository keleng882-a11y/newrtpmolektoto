import type { CSSProperties } from 'react';

interface DiverPalette {
  suit: string;
  trim: string;
  tank: string;
  beam: string;
  glow: string;
}

const DIVER_PALETTES: Record<'cyan' | 'gold' | 'emerald', DiverPalette> = {
  cyan: {
    suit: '#0f172a',
    trim: '#38bdf8',
    tank: '#facc15',
    beam: 'rgba(186,230,253,0.38)',
    glow: 'drop-shadow(0 0 14px rgba(56,189,248,0.52))',
  },
  gold: {
    suit: '#1e293b',
    trim: '#fbbf24',
    tank: '#38bdf8',
    beam: 'rgba(254,240,138,0.38)',
    glow: 'drop-shadow(0 0 14px rgba(251,191,36,0.5))',
  },
  emerald: {
    suit: '#0f172a',
    trim: '#34d399',
    tank: '#fb923c',
    beam: 'rgba(167,243,208,0.38)',
    glow: 'drop-shadow(0 0 14px rgba(52,211,153,0.5))',
  },
};

function ScubaDiverSvg({
  variant,
  gradPrefix,
  flipped,
}: {
  variant: 'cyan' | 'gold' | 'emerald';
  gradPrefix: string;
  flipped: boolean;
}) {
  const palette = DIVER_PALETTES[variant];

  return (
    <svg
      width="178"
      height="78"
      viewBox="0 0 178 78"
      fill="none"
      className="overflow-visible"
      style={{
        filter: palette.glow,
        transform: flipped ? 'scaleX(-1)' : undefined,
      }}
    >
      <defs>
        <linearGradient id={`${gradPrefix}-beam`} x1="126" y1="42" x2="176" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={palette.beam} />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </linearGradient>
      </defs>

      {/* Soft underwater flashlight beam */}
      <path d="M126 42 L176 22 L176 62 Z" fill={`url(#${gradPrefix}-beam)`} />

      {/* Rising bubbles from diving regulator */}
      <g fill="#e0f2fe" fillOpacity="0.72">
        <circle cx="108" cy="22" r="2.2" />
        <circle cx="103" cy="14" r="3" />
        <circle cx="111" cy="7" r="2" />
        <circle cx="100" cy="4" r="1.4" />
      </g>

      {/* Animated kicking flippers */}
      <g
        className="animate-fish-tail"
        style={{ '--tail-dur': '0.88s', transformBox: 'view-box', transformOrigin: '42px 44px' } as CSSProperties}
      >
        <path d="M44 38 L22 33 L8 28 L10 37 L22 40 L44 43 Z" fill={palette.suit} stroke={palette.trim} strokeWidth="1.2" />
        <path d="M44 46 L22 50 L6 54 L9 61 L24 55 L44 50 Z" fill={palette.suit} stroke={palette.trim} strokeWidth="1.2" />
      </g>

      {/* Scuba oxygen tank strapped on back */}
      <rect x="52" y="18" width="38" height="14" rx="7" fill={palette.tank} stroke="#ffffff" strokeOpacity="0.45" strokeWidth="1.2" />
      <rect x="86" y="21" width="6" height="8" rx="2" fill="#94a3b8" />
      {/* Air hose to mask */}
      <path d="M90 25 Q102 24 106 34" stroke="#cbd5e1" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* Wetsuit torso & bright trim stripe */}
      <path
        d="M42 38 C56 30 82 28 96 36 L94 50 C78 52 56 50 42 46 Z"
        fill={palette.suit}
        stroke={palette.trim}
        strokeWidth="1.5"
      />
      <path d="M50 41 H88" stroke={palette.trim} strokeWidth="2.8" strokeLinecap="round" />

      {/* Belt weight straps */}
      <line x1="60" y1="30" x2="60" y2="50" stroke="#475569" strokeWidth="2.4" />
      <line x1="78" y1="30" x2="78" y2="50" stroke="#475569" strokeWidth="2.4" />

      {/* Head & scuba hood */}
      <circle cx="106" cy="36" r="11" fill={palette.suit} stroke={palette.trim} strokeWidth="1.3" />
      {/* Glowing glass diving mask visor */}
      <rect x="108" y="30" width="9" height="8" rx="3" fill="#7dd3fc" fillOpacity="0.9" stroke="#ffffff" strokeWidth="1.2" />
      <circle cx="111.5" cy="32.5" r="1.4" fill="#ffffff" fillOpacity="0.85" />
      {/* Mouth regulator */}
      <rect x="111" y="40" width="6" height="4" rx="1.5" fill={palette.tank} />

      {/* Extended arm holding flashlight */}
      <path d="M92 42 L116 46 L124 44" stroke={palette.suit} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M92 42 L116 46" stroke={palette.trim} strokeWidth="1.8" strokeLinecap="round" />
      <rect x="118" y="40" width="10" height="5" rx="1.5" fill="#e2e8f0" />
      <circle cx="128" cy="42.5" r="2.2" fill="#fef08a" />
    </svg>
  );
}

export function ScubaDiversLayer() {
  return (
    <>
      {/* 3 Scuba divers swimming calmly through the ocean */}
      <div
        style={{ top: '26%', left: 0, '--swim-dur': '28s', '--swim-bob': '-20px', '--fish-opacity': '0.92', animationDelay: '-5s' } as CSSProperties}
        className="animate-swim-right absolute select-none"
      >
        <div className="origin-center scale-[0.82] sm:scale-[1.14]">
          <ScubaDiverSvg variant="cyan" gradPrefix="diver-cyan" flipped={false} />
        </div>
      </div>

      <div
        style={{ top: '55%', left: 0, '--swim-dur': '32s', '--swim-bob': '22px', '--fish-opacity': '0.9', animationDelay: '-17s' } as CSSProperties}
        className="animate-swim-left absolute select-none"
      >
        <div className="origin-center scale-[0.8] sm:scale-[1.1]">
          <ScubaDiverSvg variant="gold" gradPrefix="diver-gold" flipped={true} />
        </div>
      </div>

      <div
        style={{ top: '78%', left: 0, '--swim-dur': '30s', '--swim-bob': '-18px', '--fish-opacity': '0.88', animationDelay: '-11s' } as CSSProperties}
        className="animate-swim-right absolute select-none"
      >
        <div className="origin-center scale-[0.76] sm:scale-[1.06]">
          <ScubaDiverSvg variant="emerald" gradPrefix="diver-emerald" flipped={false} />
        </div>
      </div>
    </>
  );
}
