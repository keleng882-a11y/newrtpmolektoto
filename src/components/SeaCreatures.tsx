import type { CSSProperties } from 'react';

function WhaleSvg({ gradId, flipped }: { gradId: string; flipped: boolean }) {
  return (
    <svg
      width="250"
      height="112"
      viewBox="0 0 250 112"
      fill="none"
      className="overflow-visible"
      style={{
        filter: 'drop-shadow(0 0 22px rgba(56,189,248,0.48)) drop-shadow(0 10px 24px rgba(0,0,0,0.45))',
        transform: flipped ? 'scaleX(-1)' : undefined,
      }}
    >
      <defs>
        <linearGradient id={gradId} x1="220" y1="24" x2="30" y2="86" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="55%" stopColor="#1d4ed8" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </linearGradient>
      </defs>

      {/* Water spout sparkle */}
      <g stroke="#bae6fd" strokeOpacity="0.65" strokeWidth="2.4" strokeLinecap="round">
        <path d="M188 26 Q182 10 172 6" />
        <path d="M192 26 Q198 10 210 7" />
        <path d="M190 25 L190 4" />
      </g>

      {/* Tail fluke */}
      <g
        className="animate-fish-tail"
        style={{ '--tail-dur': '1.15s', transformBox: 'view-box', transformOrigin: '42px 58px' } as CSSProperties}
      >
        <path
          d="M44 58 L8 28 Q22 46 18 58 Q22 70 10 88 L44 63 Z"
          fill="#1d4ed8"
          stroke="#7dd3fc"
          strokeOpacity="0.55"
          strokeWidth="1.4"
        />
      </g>

      {/* Small dorsal ridge */}
      <path d="M98 34 Q112 22 122 33 Z" fill="#1e40af" stroke="#7dd3fc" strokeOpacity="0.5" strokeWidth="1.2" />

      {/* Massive sleek whale body */}
      <path
        d="M36 58 C68 24 166 18 228 46 C238 52 238 66 226 73 C186 92 86 90 36 62 Z"
        fill={`url(#${gradId})`}
        stroke="#bae6fd"
        strokeOpacity="0.55"
        strokeWidth="1.5"
      />

      {/* Light ribbed belly */}
      <path
        d="M90 73 C136 86 196 82 226 68 C210 73 160 76 90 73 Z"
        fill="#e0f2fe"
        fillOpacity="0.65"
      />
      <g stroke="#bae6fd" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round">
        <path d="M150 74 Q182 78 214 68" />
        <path d="M138 78 Q174 83 206 73" />
      </g>

      {/* Pectoral flipper */}
      <path
        d="M158 64 Q138 92 118 92 Q132 76 142 62 Z"
        fill="#1e3a8a"
        stroke="#7dd3fc"
        strokeOpacity="0.55"
        strokeWidth="1.3"
      />

      {/* Gentle smile & bright eye */}
      <path d="M196 67 Q214 66 229 61" stroke="#0c4a6e" strokeWidth="2" strokeLinecap="round" />
      <circle cx="204" cy="52" r="3.4" fill="#ffffff" />
      <circle cx="205.2" cy="52" r="1.8" fill="#0f172a" />
      <circle cx="205.8" cy="51.2" r="0.7" fill="#ffffff" />
    </svg>
  );
}

function DolphinSvg({ gradId, flipped }: { gradId: string; flipped: boolean }) {
  return (
    <svg
      width="148"
      height="66"
      viewBox="0 0 148 66"
      fill="none"
      className="overflow-visible"
      style={{
        filter: 'drop-shadow(0 0 14px rgba(103,232,249,0.55))',
        transform: flipped ? 'scaleX(-1)' : undefined,
      }}
    >
      <defs>
        <linearGradient id={gradId} x1="138" y1="16" x2="22" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#67e8f9" />
          <stop offset="55%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </linearGradient>
      </defs>

      <g
        className="animate-fish-tail"
        style={{ '--tail-dur': '0.66s', transformBox: 'view-box', transformOrigin: '28px 37px' } as CSSProperties}
      >
        <path d="M30 37 L6 20 Q15 32 13 38 Q15 44 8 54 L30 40 Z" fill="#0284c7" stroke="#bae6fd" strokeOpacity="0.6" strokeWidth="1" />
      </g>

      {/* Curved dorsal fin */}
      <path d="M64 23 Q74 5 84 10 Q80 18 86 24 Z" fill="#0369a1" stroke="#bae6fd" strokeOpacity="0.6" strokeWidth="1" />

      {/* Graceful arched dolphin body + snout */}
      <path
        d="M26 38 C52 14 104 16 126 32 L143 37 Q132 42 122 41 C98 50 54 50 26 40 Z"
        fill={`url(#${gradId})`}
        stroke="#e0f2fe"
        strokeOpacity="0.6"
        strokeWidth="1.2"
      />
      {/* Pale belly */}
      <path d="M46 41 C72 48 104 46 124 39 C104 42 72 43 46 41 Z" fill="#e0f2fe" fillOpacity="0.72" />
      {/* Flipper */}
      <path d="M98 39 L84 56 Q96 50 108 40 Z" fill="#0369a1" stroke="#bae6fd" strokeOpacity="0.55" strokeWidth="1" />
      {/* Eye */}
      <circle cx="118" cy="31" r="2.2" fill="#0f172a" />
      <circle cx="118.7" cy="30.4" r="0.8" fill="#ffffff" />
    </svg>
  );
}

function TurtleSvg({ gradId, flipped }: { gradId: string; flipped: boolean }) {
  return (
    <svg
      width="112"
      height="74"
      viewBox="0 0 112 74"
      fill="none"
      className="overflow-visible"
      style={{
        filter: 'drop-shadow(0 0 14px rgba(52,211,153,0.52))',
        transform: flipped ? 'scaleX(-1)' : undefined,
      }}
    >
      <defs>
        <radialGradient id={gradId} cx="52%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#6ee7b7" />
          <stop offset="55%" stopColor="#059669" />
          <stop offset="100%" stopColor="#064e3b" />
        </radialGradient>
      </defs>

      {/* Rear & front flippers */}
      <path d="M22 44 Q8 54 14 60 Q28 56 32 46 Z" fill="#10b981" fillOpacity="0.85" />
      <path d="M74 44 Q82 62 72 68 Q60 58 58 46 Z" fill="#34d399" fillOpacity="0.92" />
      <path d="M68 24 Q74 10 82 14 Q78 24 72 28 Z" fill="#10b981" fillOpacity="0.72" />

      {/* Head */}
      <path
        d="M80 34 C90 28 106 30 106 38 C106 46 90 48 80 42 Z"
        fill="#34d399"
        stroke="#a7f3d0"
        strokeOpacity="0.6"
        strokeWidth="1.2"
      />
      <circle cx="98" cy="36" r="2" fill="#0f172a" />
      <circle cx="98.6" cy="35.4" r="0.65" fill="#ffffff" />

      {/* Domed patterned shell */}
      <path
        d="M18 42 C24 14 76 12 84 42 C68 52 34 52 18 42 Z"
        fill={`url(#${gradId})`}
        stroke="#fde047"
        strokeOpacity="0.62"
        strokeWidth="1.6"
      />
      {/* Shell hex lines */}
      <g stroke="#d1fae5" strokeOpacity="0.5" strokeWidth="1.4" strokeLinecap="round">
        <path d="M40 24 L62 24 L68 38 L52 44 L34 38 Z" />
        <path d="M40 24 L30 28" />
        <path d="M62 24 L74 28" />
        <path d="M52 24 L52 44" />
      </g>
    </svg>
  );
}

function MantaRaySvg({ gradId, flipped }: { gradId: string; flipped: boolean }) {
  return (
    <svg
      width="156"
      height="78"
      viewBox="0 0 156 78"
      fill="none"
      className="overflow-visible"
      style={{
        filter: 'drop-shadow(0 0 15px rgba(56,189,248,0.5))',
        transform: flipped ? 'scaleX(-1)' : undefined,
      }}
    >
      <defs>
        <linearGradient id={gradId} x1="140" y1="22" x2="36" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="55%" stopColor="#312e81" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
      </defs>

      {/* Long trailing whip tail */}
      <path
        d="M52 42 Q26 48 6 42"
        stroke="#7dd3fc"
        strokeOpacity="0.72"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Sweeping diamond wings */}
      <path
        d="M50 42 C72 20 88 8 106 8 C98 22 106 32 138 38 C114 48 102 58 108 70 C88 68 72 56 50 42 Z"
        fill={`url(#${gradId})`}
        stroke="#bae6fd"
        strokeOpacity="0.65"
        strokeWidth="1.4"
      />
      {/* Head horns */}
      <path d="M132 36 L146 31 L140 40 Z" fill="#38bdf8" fillOpacity="0.85" />
      {/* Glowing spots */}
      <circle cx="96" cy="36" r="2.2" fill="#e0f2fe" fillOpacity="0.7" />
      <circle cx="86" cy="40" r="1.8" fill="#e0f2fe" fillOpacity="0.6" />
      <circle cx="98" cy="44" r="2" fill="#e0f2fe" fillOpacity="0.65" />
      <circle cx="122" cy="39" r="1.8" fill="#0f172a" />
    </svg>
  );
}

function SwordfishSvg({ gradId, flipped }: { gradId: string; flipped: boolean }) {
  return (
    <svg
      width="156"
      height="56"
      viewBox="0 0 156 56"
      fill="none"
      className="overflow-visible"
      style={{
        filter: 'drop-shadow(0 0 13px rgba(147,197,253,0.55))',
        transform: flipped ? 'scaleX(-1)' : undefined,
      }}
    >
      <defs>
        <linearGradient id={gradId} x1="120" y1="18" x2="26" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="50%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </linearGradient>
      </defs>

      <g
        className="animate-fish-tail"
        style={{ '--tail-dur': '0.42s', transformBox: 'view-box', transformOrigin: '28px 30px' } as CSSProperties}
      >
        <path d="M30 30 L8 12 Q18 24 16 30 Q18 36 8 48 L30 32 Z" fill="#60a5fa" />
      </g>

      {/* Tall sail dorsal fin */}
      <path d="M74 22 L90 4 Q96 14 96 22 Z" fill="#3b82f6" stroke="#bae6fd" strokeOpacity="0.65" strokeWidth="1.2" />

      {/* Long sharp sword */}
      <path d="M116 28 L154 27 L116 32 Z" fill="#e0f2fe" />

      {/* Streamlined body */}
      <path
        d="M26 30 C48 16 96 16 122 29 C96 42 48 42 26 30 Z"
        fill={`url(#${gradId})`}
        stroke="#bfdbfe"
        strokeOpacity="0.55"
        strokeWidth="1.2"
      />
      <circle cx="108" cy="27" r="2.2" fill="#0f172a" />
      <circle cx="108.6" cy="26.4" r="0.8" fill="#ffffff" />
    </svg>
  );
}

function AngelfishSvg({ gradId, flipped }: { gradId: string; flipped: boolean }) {
  return (
    <svg
      width="74"
      height="82"
      viewBox="0 0 74 82"
      fill="none"
      className="overflow-visible"
      style={{
        filter: 'drop-shadow(0 0 12px rgba(251,191,36,0.56))',
        transform: flipped ? 'scaleX(-1)' : undefined,
      }}
    >
      <defs>
        <linearGradient id={gradId} x1="60" y1="16" x2="18" y2="66" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="55%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
      </defs>

      <g
        className="animate-fish-tail"
        style={{ '--tail-dur': '0.52s', transformBox: 'view-box', transformOrigin: '20px 41px' } as CSSProperties}
      >
        <path d="M22 41 L5 28 Q10 41 5 54 Z" fill="#38bdf8" fillOpacity="0.85" />
      </g>

      {/* Tall elegant top & bottom fins */}
      <path d="M20 34 Q30 6 44 2 Q40 20 52 28 Z" fill="#fbbf24" fillOpacity="0.82" />
      <path d="M20 48 Q30 76 44 80 Q40 62 52 54 Z" fill="#38bdf8" fillOpacity="0.82" />

      {/* Diamond body */}
      <path
        d="M18 41 C28 24 50 22 66 41 C50 60 28 58 18 41 Z"
        fill={`url(#${gradId})`}
        stroke="#fef9c3"
        strokeOpacity="0.65"
        strokeWidth="1.2"
      />
      {/* Vertical stripes */}
      <path d="M36 28 L34 54" stroke="#0f172a" strokeOpacity="0.65" strokeWidth="4" strokeLinecap="round" />
      <path d="M48 28 L46 54" stroke="#0f172a" strokeOpacity="0.58" strokeWidth="3.2" strokeLinecap="round" />

      <circle cx="56" cy="39" r="2.6" fill="#ffffff" />
      <circle cx="56.8" cy="39" r="1.4" fill="#0f172a" />
    </svg>
  );
}

function PufferfishSvg({ gradId, flipped }: { gradId: string; flipped: boolean }) {
  return (
    <svg
      width="74"
      height="66"
      viewBox="0 0 74 66"
      fill="none"
      className="overflow-visible"
      style={{
        filter: 'drop-shadow(0 0 12px rgba(253,224,71,0.52))',
        transform: flipped ? 'scaleX(-1)' : undefined,
      }}
    >
      <defs>
        <radialGradient id={gradId} cx="55%" cy="38%" r="55%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="60%" stopColor="#facc15" />
          <stop offset="100%" stopColor="#d97706" />
        </radialGradient>
      </defs>

      {/* Cute spikes around the round body */}
      <g fill="#fde047">
        <path d="M38 10 L35 2 L41 10 Z" />
        <path d="M26 14 L19 7 L29 12 Z" />
        <path d="M50 14 L57 7 L53 16 Z" />
        <path d="M22 26 L12 22 L21 30 Z" />
        <path d="M24 44 L15 50 L27 48 Z" />
        <path d="M38 56 L36 64 L42 56 Z" />
        <path d="M50 52 L58 58 L53 48 Z" />
      </g>

      <g
        className="animate-fish-tail"
        style={{ '--tail-dur': '0.45s', transformBox: 'view-box', transformOrigin: '18px 34px' } as CSSProperties}
      >
        <path d="M18 34 L5 24 Q8 34 5 44 Z" fill="#f59e0b" />
      </g>

      {/* Round plump body */}
      <circle cx="40" cy="34" r="22" fill={`url(#${gradId})`} stroke="#fef08a" strokeOpacity="0.65" strokeWidth="1.2" />
      <path d="M26 44 C36 53 50 52 57 42 C48 47 35 48 26 44 Z" fill="#fffbeb" fillOpacity="0.72" />

      {/* Spots */}
      <circle cx="32" cy="24" r="2.2" fill="#b45309" fillOpacity="0.4" />
      <circle cx="42" cy="21" r="2" fill="#b45309" fillOpacity="0.35" />
      <circle cx="28" cy="34" r="1.8" fill="#b45309" fillOpacity="0.35" />

      {/* Big adorable eye & puckered lips */}
      <circle cx="52" cy="30" r="4" fill="#ffffff" />
      <circle cx="53.2" cy="30" r="2.2" fill="#0f172a" />
      <circle cx="54" cy="29" r="0.8" fill="#ffffff" />
      <ellipse cx="62" cy="36" rx="2.6" ry="3.2" fill="#b45309" />
    </svg>
  );
}

function JellyfishSvg({ gradId, tint }: { gradId: string; tint: 'pink' | 'cyan' | 'violet' }) {
  const palette =
    tint === 'pink'
      ? { top: '#fbcfe8', mid: '#ec4899', tent: '#f472b6', glow: 'rgba(236,72,153,0.62)' }
      : tint === 'cyan'
        ? { top: '#cffafe', mid: '#06b6d4', tent: '#67e8f9', glow: 'rgba(34,211,238,0.6)' }
        : { top: '#ede9fe', mid: '#8b5cf6', tent: '#c4b5fd', glow: 'rgba(139,92,246,0.6)' };

  return (
    <svg
      width="64"
      height="92"
      viewBox="0 0 64 92"
      fill="none"
      className="overflow-visible"
      style={{ filter: `drop-shadow(0 0 14px ${palette.glow})` }}
    >
      <defs>
        <radialGradient id={gradId} cx="50%" cy="28%" r="65%">
          <stop offset="0%" stopColor={palette.top} stopOpacity="0.95" />
          <stop offset="100%" stopColor={palette.mid} stopOpacity="0.72" />
        </radialGradient>
      </defs>

      {/* Flowing translucent tentacles */}
      <g stroke={palette.tent} strokeOpacity="0.82" strokeWidth="2.2" strokeLinecap="round" fill="none">
        <path d="M18 38 Q12 56 18 72 Q22 82 16 90" />
        <path d="M27 40 Q32 58 24 76 Q22 84 26 91" />
        <path d="M37 40 Q32 58 40 76 Q42 84 38 91" />
        <path d="M46 38 Q52 56 46 72 Q42 82 48 90" />
      </g>

      {/* Bioluminescent bell dome */}
      <path
        d="M8 36 C8 12 56 12 56 36 C48 43 38 36 32 42 C26 36 16 43 8 36 Z"
        fill={`url(#${gradId})`}
        stroke="#ffffff"
        strokeOpacity="0.55"
        strokeWidth="1.2"
      />
      {/* Highlight */}
      <path d="M18 22 Q32 14 46 22" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function OctopusSvg({ gradId }: { gradId: string }) {
  return (
    <svg
      width="84"
      height="88"
      viewBox="0 0 84 88"
      fill="none"
      className="overflow-visible"
      style={{ filter: 'drop-shadow(0 0 15px rgba(244,63,94,0.55))' }}
    >
      <defs>
        <radialGradient id={gradId} cx="48%" cy="32%" r="60%">
          <stop offset="0%" stopColor="#fda4af" />
          <stop offset="60%" stopColor="#e11d48" />
          <stop offset="100%" stopColor="#881337" />
        </radialGradient>
      </defs>

      {/* Curled arms */}
      <g stroke="#fb7185" strokeWidth="6" strokeLinecap="round" fill="none">
        <path d="M26 48 Q12 62 18 76 Q22 82 28 76" />
        <path d="M36 52 Q28 70 36 82" />
        <path d="M48 52 Q56 70 48 82" />
        <path d="M58 48 Q72 62 66 76 Q62 82 56 76" />
      </g>

      {/* Bulbous head */}
      <path
        d="M20 38 C20 10 64 10 64 38 C64 52 54 56 42 56 C30 56 20 52 20 38 Z"
        fill={`url(#${gradId})`}
        stroke="#fecdd3"
        strokeOpacity="0.55"
        strokeWidth="1.2"
      />

      {/* Big expressive eyes */}
      <circle cx="34" cy="40" r="5" fill="#ffffff" />
      <circle cx="35" cy="40" r="2.6" fill="#0f172a" />
      <circle cx="36" cy="39" r="0.9" fill="#ffffff" />
      <circle cx="50" cy="40" r="5" fill="#ffffff" />
      <circle cx="49" cy="40" r="2.6" fill="#0f172a" />
      <circle cx="48" cy="39" r="0.9" fill="#ffffff" />
    </svg>
  );
}

function SeahorseSvg({ gradId, flipped }: { gradId: string; flipped?: boolean }) {
  return (
    <svg
      width="50"
      height="84"
      viewBox="0 0 50 84"
      fill="none"
      className="overflow-visible"
      style={{
        filter: 'drop-shadow(0 0 12px rgba(251,191,36,0.58))',
        transform: flipped ? 'scaleX(-1)' : undefined,
      }}
    >
      <defs>
        <linearGradient id={gradId} x1="16" y1="8" x2="34" y2="76" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="55%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#c2410c" />
        </linearGradient>
      </defs>

      {/* Little fluttering back fin */}
      <path d="M16 36 L5 31 L6 45 Z" fill="#fde047" fillOpacity="0.78" />

      {/* Iconic curled S-shape body */}
      <path
        d="M28 10 C18 8 14 16 18 24 C12 34 14 48 22 58 C26 64 26 72 20 74 C14 76 12 68 18 66 C20 65 20 60 15 62 C8 66 10 80 22 80 C34 80 36 66 30 56 C38 46 38 30 28 24 L42 22 L42 18 L28 18 C32 14 32 11 28 10 Z"
        fill={`url(#${gradId})`}
        stroke="#fef9c3"
        strokeOpacity="0.55"
        strokeWidth="1.2"
      />
      <circle cx="24" cy="17" r="2.2" fill="#0f172a" />
      <circle cx="24.6" cy="16.4" r="0.7" fill="#ffffff" />
    </svg>
  );
}

function CrabSvg({ gradId }: { gradId: string }) {
  return (
    <svg
      width="86"
      height="54"
      viewBox="0 0 86 54"
      fill="none"
      className="overflow-visible"
      style={{ filter: 'drop-shadow(0 0 12px rgba(239,68,68,0.56))' }}
    >
      <defs>
        <radialGradient id={gradId} cx="50%" cy="35%" r="58%">
          <stop offset="0%" stopColor="#fca5a5" />
          <stop offset="55%" stopColor="#ef4444" />
          <stop offset="100%" stopColor="#991b1b" />
        </radialGradient>
      </defs>

      {/* Scuttling legs */}
      <g stroke="#f87171" strokeWidth="3.2" strokeLinecap="round" fill="none">
        <path d="M22 34 L10 38 L6 48" />
        <path d="M26 40 L14 46 L12 52" />
        <path d="M64 34 L76 38 L80 48" />
        <path d="M60 40 L72 46 L74 52" />
      </g>

      {/* Raised claws */}
      <path d="M24 28 Q12 20 14 10 Q20 14 20 20 Q24 12 26 8 Q32 18 26 28 Z" fill="#ef4444" stroke="#fecaca" strokeOpacity="0.55" strokeWidth="1" />
      <path d="M62 28 Q74 20 72 10 Q66 14 66 20 Q62 12 60 8 Q54 18 60 28 Z" fill="#ef4444" stroke="#fecaca" strokeOpacity="0.55" strokeWidth="1" />

      {/* Shell body */}
      <ellipse cx="43" cy="34" rx="22" ry="14" fill={`url(#${gradId})`} stroke="#fecaca" strokeOpacity="0.55" strokeWidth="1.2" />

      {/* Eye stalks */}
      <line x1="35" y1="22" x2="34" y2="14" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
      <line x1="51" y1="22" x2="52" y2="14" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
      <circle cx="34" cy="14" r="3" fill="#ffffff" />
      <circle cx="34" cy="14" r="1.5" fill="#0f172a" />
      <circle cx="52" cy="14" r="3" fill="#ffffff" />
      <circle cx="52" cy="14" r="1.5" fill="#0f172a" />
    </svg>
  );
}

function StarfishSvg({ color }: { color: string }) {
  return (
    <svg
      width="56"
      height="56"
      viewBox="0 0 56 56"
      fill="none"
      className="overflow-visible"
      style={{ filter: `drop-shadow(0 0 12px ${color})` }}
    >
      <path
        d="M28 4 L34 20 L51 20 L37 31 L42 48 L28 38 L14 48 L19 31 L5 20 L22 20 Z"
        fill={color}
        stroke="#fef9c3"
        strokeOpacity="0.65"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="28" cy="27" r="2.2" fill="#ffffff" fillOpacity="0.7" />
      <circle cx="28" cy="16" r="1.4" fill="#ffffff" fillOpacity="0.55" />
      <circle cx="19" cy="24" r="1.4" fill="#ffffff" fillOpacity="0.55" />
      <circle cx="37" cy="24" r="1.4" fill="#ffffff" fillOpacity="0.55" />
      <circle cx="22" cy="36" r="1.4" fill="#ffffff" fillOpacity="0.55" />
      <circle cx="34" cy="36" r="1.4" fill="#ffffff" fillOpacity="0.55" />
    </svg>
  );
}

export function SeaCreaturesLayer() {
  return (
    <>
      {/* 2 Giant Blue Whales */}
      <div
        style={{ top: '20%', left: 0, '--sail-dur': '42s', '--vessel-opacity': '0.88', animationDelay: '-9s' } as CSSProperties}
        className="animate-sail-right absolute select-none"
      >
        <div className="origin-left scale-[0.75] sm:scale-[1.22]">
          <WhaleSvg gradId="whale-grad-1" flipped={false} />
        </div>
      </div>

      <div
        style={{ top: '70%', left: 0, '--sail-dur': '48s', '--vessel-opacity': '0.78', animationDelay: '-30s' } as CSSProperties}
        className="animate-sail-left absolute select-none"
      >
        <div className="origin-left scale-[0.65] sm:scale-[1.08]">
          <WhaleSvg gradId="whale-grad-2" flipped={true} />
        </div>
      </div>

      {/* 3 Graceful Dolphins */}
      {[
        { top: '9%', dir: 'right', dur: '20s', delay: '-4s', scale: 'scale-[0.78] sm:scale-[1.12]', bob: '-26px', op: 0.9 },
        { top: '44%', dir: 'left', dur: '22s', delay: '-13s', scale: 'scale-[0.72] sm:scale-[1.05]', bob: '24px', op: 0.86 },
        { top: '74%', dir: 'right', dur: '24s', delay: '-18s', scale: 'scale-[0.68] sm:scale-[0.98]', bob: '-22px', op: 0.84 },
      ].map((d, i) => (
        <div
          key={`dolphin-${i}`}
          style={{ top: d.top, left: 0, '--swim-dur': d.dur, '--swim-bob': d.bob, '--fish-opacity': String(d.op), animationDelay: d.delay } as CSSProperties}
          className={`absolute select-none ${d.dir === 'right' ? 'animate-swim-right' : 'animate-swim-left'}`}
        >
          <div className={`origin-center ${d.scale}`}>
            <DolphinSvg gradId={`dolphin-grad-${i}`} flipped={d.dir === 'left'} />
          </div>
        </div>
      ))}

      {/* 4 Sea Turtles */}
      {[
        { top: '24%', dir: 'left', dur: '29s', delay: '-7s', scale: 'scale-[0.8] sm:scale-[1.2]', bob: '18px', op: 0.88 },
        { top: '52%', dir: 'right', dur: '31s', delay: '-19s', scale: 'scale-[0.78] sm:scale-[1.15]', bob: '-16px', op: 0.86 },
        { top: '82%', dir: 'left', dur: '27s', delay: '-12s', scale: 'scale-[0.82] sm:scale-[1.25]', bob: '14px', op: 0.9 },
        { top: '37%', dir: 'right', dur: '33s', delay: '-24s', scale: 'scale-[0.66] sm:scale-[0.98]', bob: '-18px', op: 0.8 },
      ].map((t, i) => (
        <div
          key={`turtle-${i}`}
          style={{ top: t.top, left: 0, '--swim-dur': t.dur, '--swim-bob': t.bob, '--fish-opacity': String(t.op), animationDelay: t.delay } as CSSProperties}
          className={`absolute select-none ${t.dir === 'right' ? 'animate-swim-right' : 'animate-swim-left'}`}
        >
          <div className={`origin-center ${t.scale}`}>
            <TurtleSvg gradId={`turtle-grad-${i}`} flipped={t.dir === 'left'} />
          </div>
        </div>
      ))}

      {/* 3 Manta Rays */}
      {[
        { top: '14%', dir: 'right', dur: '26s', delay: '-10s', scale: 'scale-[0.76] sm:scale-[1.15]', bob: '-20px', op: 0.84 },
        { top: '60%', dir: 'left', dur: '28s', delay: '-5s', scale: 'scale-[0.8] sm:scale-[1.24]', bob: '22px', op: 0.86 },
        { top: '33%', dir: 'left', dur: '32s', delay: '-22s', scale: 'scale-[0.68] sm:scale-[1.0]', bob: '16px', op: 0.78 },
      ].map((m, i) => (
        <div
          key={`manta-${i}`}
          style={{ top: m.top, left: 0, '--swim-dur': m.dur, '--swim-bob': m.bob, '--fish-opacity': String(m.op), animationDelay: m.delay } as CSSProperties}
          className={`absolute select-none ${m.dir === 'right' ? 'animate-swim-right' : 'animate-swim-left'}`}
        >
          <div className={`origin-center ${m.scale}`}>
            <MantaRaySvg gradId={`manta-grad-${i}`} flipped={m.dir === 'left'} />
          </div>
        </div>
      ))}

      {/* 2 Fast Swordfish */}
      {[
        { top: '18%', dir: 'right', dur: '14s', delay: '-3s', scale: 'scale-[0.78] sm:scale-[1.14]', bob: '-10px', op: 0.88 },
        { top: '56%', dir: 'left', dur: '15.5s', delay: '-9s', scale: 'scale-[0.76] sm:scale-[1.1]', bob: '12px', op: 0.86 },
      ].map((s, i) => (
        <div
          key={`sword-${i}`}
          style={{ top: s.top, left: 0, '--swim-dur': s.dur, '--swim-bob': s.bob, '--fish-opacity': String(s.op), animationDelay: s.delay } as CSSProperties}
          className={`absolute select-none ${s.dir === 'right' ? 'animate-swim-right' : 'animate-swim-left'}`}
        >
          <div className={`origin-center ${s.scale}`}>
            <SwordfishSvg gradId={`sword-grad-${i}`} flipped={s.dir === 'left'} />
          </div>
        </div>
      ))}

      {/* 3 Tropical Angelfish */}
      {[
        { top: '28%', dir: 'left', dur: '21s', delay: '-6s', scale: 'scale-[0.82] sm:scale-[1.22]', bob: '16px', op: 0.88 },
        { top: '65%', dir: 'right', dur: '19s', delay: '-14s', scale: 'scale-[0.78] sm:scale-[1.15]', bob: '-16px', op: 0.86 },
        { top: '46%', dir: 'right', dur: '23s', delay: '-2s', scale: 'scale-[0.7] sm:scale-[1.05]', bob: '-14px', op: 0.84 },
      ].map((a, i) => (
        <div
          key={`angel-${i}`}
          style={{ top: a.top, left: 0, '--swim-dur': a.dur, '--swim-bob': a.bob, '--fish-opacity': String(a.op), animationDelay: a.delay } as CSSProperties}
          className={`absolute select-none ${a.dir === 'right' ? 'animate-swim-right' : 'animate-swim-left'}`}
        >
          <div className={`origin-center ${a.scale}`}>
            <AngelfishSvg gradId={`angel-grad-${i}`} flipped={a.dir === 'left'} />
          </div>
        </div>
      ))}

      {/* 3 Plump Pufferfish */}
      {[
        { top: '40%', dir: 'left', dur: '24s', delay: '-11s', scale: 'scale-[0.82] sm:scale-[1.18]', bob: '18px', op: 0.9 },
        { top: '72%', dir: 'right', dur: '22s', delay: '-4s', scale: 'scale-[0.78] sm:scale-[1.12]', bob: '-16px', op: 0.88 },
        { top: '12%', dir: 'right', dur: '25s', delay: '-17s', scale: 'scale-[0.72] sm:scale-[1.04]', bob: '-14px', op: 0.86 },
      ].map((p, i) => (
        <div
          key={`puffer-${i}`}
          style={{ top: p.top, left: 0, '--swim-dur': p.dur, '--swim-bob': p.bob, '--fish-opacity': String(p.op), animationDelay: p.delay } as CSSProperties}
          className={`absolute select-none ${p.dir === 'right' ? 'animate-swim-right' : 'animate-swim-left'}`}
        >
          <div className={`origin-center ${p.scale}`}>
            <PufferfishSvg gradId={`puffer-grad-${i}`} flipped={p.dir === 'left'} />
          </div>
        </div>
      ))}

      {/* 6 Bioluminescent Jellyfish drifting upward */}
      {[
        { left: '5%', tint: 'pink' as const, dur: '19s', delay: '-3s', drift: '22px', op: 0.85, scale: 'scale-[0.82] sm:scale-[1.05]' },
        { left: '19%', tint: 'cyan' as const, dur: '23s', delay: '-11s', drift: '-18px', op: 0.8, scale: 'scale-[0.7] sm:scale-[0.95]' },
        { left: '34%', tint: 'violet' as const, dur: '21s', delay: '-16s', drift: '20px', op: 0.72, scale: 'scale-[0.75] sm:scale-[1.0]' },
        { left: '66%', tint: 'pink' as const, dur: '24s', delay: '-7s', drift: '-22px', op: 0.76, scale: 'scale-[0.72] sm:scale-[0.96]' },
        { left: '82%', tint: 'cyan' as const, dur: '18s', delay: '-14s', drift: '18px', op: 0.86, scale: 'scale-[0.85] sm:scale-[1.12]' },
        { left: '93%', tint: 'violet' as const, dur: '22s', delay: '-2s', drift: '-16px', op: 0.82, scale: 'scale-[0.76] sm:scale-[1.04]' },
      ].map((j, i) => (
        <div
          key={`jelly-${i}`}
          style={{ top: 0, left: j.left, '--creature-dur': j.dur, '--drift-x': j.drift, '--creature-opacity': String(j.op), animationDelay: j.delay } as CSSProperties}
          className="animate-jelly-float absolute select-none"
        >
          <div className={j.scale}>
            <JellyfishSvg gradId={`jelly-grad-${i}`} tint={j.tint} />
          </div>
        </div>
      ))}

      {/* 3 Glowing Octopuses rising gently */}
      {[
        { left: '12%', dur: '26s', delay: '-8s', drift: '24px', op: 0.86, scale: 'scale-[0.8] sm:scale-[1.08]' },
        { left: '74%', dur: '28s', delay: '-19s', drift: '-22px', op: 0.84, scale: 'scale-[0.76] sm:scale-[1.02]' },
        { left: '89%', dur: '25s', delay: '-3s', drift: '-18px', op: 0.82, scale: 'scale-[0.72] sm:scale-[0.96]' },
      ].map((o, i) => (
        <div
          key={`octo-${i}`}
          style={{ top: 0, left: o.left, '--creature-dur': o.dur, '--drift-x': o.drift, '--creature-opacity': String(o.op), animationDelay: o.delay } as CSSProperties}
          className="animate-jelly-float absolute select-none"
        >
          <div className={o.scale}>
            <OctopusSvg gradId={`octo-grad-${i}`} />
          </div>
        </div>
      ))}

      {/* 4 Golden Seahorses bobbing gracefully */}
      {[
        { left: '4%', top: '34%', dur: '4.2s', delay: '-1s', flipped: false },
        { left: '16%', top: '66%', dur: '5s', delay: '-2.5s', flipped: true },
        { left: '84%', top: '42%', dur: '4.6s', delay: '-0.8s', flipped: true },
        { left: '94%', top: '70%', dur: '5.2s', delay: '-3.1s', flipped: false },
      ].map((h, i) => (
        <div
          key={`seahorse-${i}`}
          style={{ left: h.left, top: h.top, '--creature-dur': h.dur, animationDelay: h.delay } as CSSProperties}
          className="animate-seahorse-bob absolute select-none opacity-85"
        >
          <div className="scale-[0.72] sm:scale-100">
            <SeahorseSvg gradId={`seahorse-grad-${i}`} flipped={h.flipped} />
          </div>
        </div>
      ))}

      {/* 3 Playful Red Crabs scuttling along the ocean floor */}
      {[
        { left: '6%', bottom: '8px', dur: '10s', delay: '-1s', x: '70px' },
        { left: '46%', bottom: '6px', dur: '12s', delay: '-5s', x: '-64px' },
        { left: '82%', bottom: '8px', dur: '9.5s', delay: '-3s', x: '-58px' },
      ].map((c, i) => (
        <div
          key={`crab-${i}`}
          style={{ left: c.left, bottom: c.bottom, '--creature-dur': c.dur, '--scuttle-x': c.x, animationDelay: c.delay } as CSSProperties}
          className="animate-crab-scuttle absolute select-none opacity-90"
        >
          <div className="scale-[0.76] sm:scale-100">
            <CrabSvg gradId={`crab-grad-${i}`} />
          </div>
        </div>
      ))}

      {/* 4 Glowing Starfish along the seabed */}
      {[
        { left: '14%', bottom: '18px', color: '#fb923c', dur: '6.5s', delay: '-1s' },
        { left: '34%', bottom: '10px', color: '#facc15', dur: '7.2s', delay: '-3s' },
        { left: '64%', bottom: '12px', color: '#f472b6', dur: '6.8s', delay: '-2s' },
        { left: '91%', bottom: '20px', color: '#fbbf24', dur: '7.8s', delay: '-4s' },
      ].map((st, i) => (
        <div
          key={`star-${i}`}
          style={{ left: st.left, bottom: st.bottom, '--creature-dur': st.dur, animationDelay: st.delay } as CSSProperties}
          className="animate-star-sway absolute select-none opacity-85"
        >
          <div className="scale-[0.72] sm:scale-100">
            <StarfishSvg color={st.color} />
          </div>
        </div>
      ))}
    </>
  );
}
