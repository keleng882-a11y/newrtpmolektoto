import type { CSSProperties } from 'react';

interface TileItem {
  left: string;
  rotate: number;
  driftX: string;
  duration: string;
  delay: string;
  opacity: number;
  size: 'xs' | 'sm' | 'md' | 'lg';
  blur?: string;
}

interface OrbItem {
  label: string;
  left: string;
  tone: 'teal' | 'purple' | 'amber' | 'blue' | 'emerald';
  size: 'sm' | 'md' | 'lg';
  driftX: string;
  duration: string;
  delay: string;
  opacity: number;
  blur?: string;
}

interface PillItem {
  top: string;
  rotate: number;
  driftY: string;
  duration: string;
  delay: string;
  opacity: number;
}

type FishVariant = 'gold' | 'cyan' | 'koi' | 'emerald' | 'violet';

interface FishItem {
  top: string;
  dir: 'right' | 'left';
  variant: FishVariant;
  scale: number;
  duration: string;
  delay: string;
  bob: string;
  tailDur: string;
  opacity: number;
}

interface BubbleItem {
  left: string;
  size: number;
  duration: string;
  delay: string;
  drift: string;
  opacity: number;
}

const SCATTER_TILES: TileItem[] = [
  { left: '2%', rotate: -10, driftX: '34px', duration: '17s', delay: '-2s', opacity: 0.56, size: 'md' },
  { left: '7%', rotate: 6, driftX: '-22px', duration: '21s', delay: '-11s', opacity: 0.42, size: 'sm', blur: 'blur-[0.6px]' },
  { left: '12%', rotate: -5, driftX: '28px', duration: '19s', delay: '-6s', opacity: 0.5, size: 'lg' },
  { left: '18%', rotate: 9, driftX: '-30px', duration: '23s', delay: '-16s', opacity: 0.34, size: 'xs', blur: 'blur-[1px]' },
  { left: '24%', rotate: -7, driftX: '18px', duration: '18s', delay: '-9s', opacity: 0.4, size: 'sm', blur: 'blur-[0.5px]' },
  { left: '31%', rotate: 11, driftX: '-24px', duration: '22s', delay: '-4s', opacity: 0.3, size: 'xs', blur: 'blur-[1px]' },
  { left: '39%', rotate: -8, driftX: '22px', duration: '20s', delay: '-14s', opacity: 0.32, size: 'sm', blur: 'blur-[0.8px]' },
  { left: '47%', rotate: 5, driftX: '-20px', duration: '19s', delay: '-7s', opacity: 0.34, size: 'md', blur: 'blur-[0.7px]' },
  { left: '55%', rotate: -12, driftX: '30px', duration: '24s', delay: '-18s', opacity: 0.28, size: 'xs', blur: 'blur-[1px]' },
  { left: '63%', rotate: 7, driftX: '-18px', duration: '17.5s', delay: '-3s', opacity: 0.38, size: 'sm', blur: 'blur-[0.5px]' },
  { left: '72%', rotate: -6, driftX: '26px', duration: '20.5s', delay: '-12s', opacity: 0.44, size: 'md' },
  { left: '79%', rotate: 8, driftX: '-28px', duration: '16.5s', delay: '-8s', opacity: 0.52, size: 'sm' },
  { left: '85%', rotate: -4, driftX: '20px', duration: '22.5s', delay: '-15s', opacity: 0.46, size: 'lg' },
  { left: '91%', rotate: 10, driftX: '-32px', duration: '18.5s', delay: '-5s', opacity: 0.55, size: 'md' },
  { left: '96%', rotate: -9, driftX: '-18px', duration: '21s', delay: '-13s', opacity: 0.4, size: 'sm', blur: 'blur-[0.6px]' },
];

const MULTIPLIER_ORBS: OrbItem[] = [
  { label: 'x50', left: '4%', tone: 'teal', size: 'md', driftX: '28px', duration: '15s', delay: '-3s', opacity: 0.68 },
  { label: 'x250', left: '9%', tone: 'amber', size: 'lg', driftX: '-24px', duration: '19s', delay: '-12s', opacity: 0.5, blur: 'blur-[0.8px]' },
  { label: 'x20', left: '15%', tone: 'blue', size: 'sm', driftX: '22px', duration: '14s', delay: '-7s', opacity: 0.62 },
  { label: 'x500', left: '20%', tone: 'purple', size: 'lg', driftX: '-30px', duration: '20s', delay: '-15s', opacity: 0.44, blur: 'blur-[1.2px]' },
  { label: 'x100', left: '26%', tone: 'emerald', size: 'md', driftX: '20px', duration: '16.5s', delay: '-5s', opacity: 0.46, blur: 'blur-[0.6px]' },
  { label: 'x25', left: '34%', tone: 'blue', size: 'sm', driftX: '-18px', duration: '18s', delay: '-11s', opacity: 0.42, blur: 'blur-[0.8px]' },
  { label: 'x1000', left: '42%', tone: 'amber', size: 'lg', driftX: '24px', duration: '22s', delay: '-17s', opacity: 0.32, blur: 'blur-[1.2px]' },
  { label: 'x50', left: '49%', tone: 'teal', size: 'md', driftX: '-22px', duration: '15.5s', delay: '-4s', opacity: 0.52, blur: 'blur-[0.7px]' },
  { label: 'x15', left: '57%', tone: 'blue', size: 'sm', driftX: '18px', duration: '17s', delay: '-13s', opacity: 0.44, blur: 'blur-[0.7px]' },
  { label: 'x100', left: '66%', tone: 'purple', size: 'lg', driftX: '-26px', duration: '18.5s', delay: '-8s', opacity: 0.56, blur: 'blur-[0.9px]' },
  { label: 'x20', left: '74%', tone: 'teal', size: 'sm', driftX: '24px', duration: '14.5s', delay: '-10s', opacity: 0.6 },
  { label: 'x250', left: '82%', tone: 'purple', size: 'md', driftX: '-20px', duration: '17.5s', delay: '-2s', opacity: 0.72 },
  { label: 'x50', left: '88%', tone: 'amber', size: 'md', driftX: '-28px', duration: '16s', delay: '-14s', opacity: 0.58 },
  { label: 'x20', left: '94%', tone: 'blue', size: 'md', driftX: '-24px', duration: '15s', delay: '-6s', opacity: 0.7 },
  { label: 'x100', left: '1%', tone: 'purple', size: 'sm', driftX: '30px', duration: '19.5s', delay: '-16s', opacity: 0.54 },
  { label: 'x25', left: '70%', tone: 'emerald', size: 'sm', driftX: '-16px', duration: '21s', delay: '-19s', opacity: 0.48, blur: 'blur-[0.6px]' },
];

const SCATTER_PILLS: PillItem[] = [
  { top: '12%', rotate: -8, driftY: '18px', duration: '24s', delay: '-4s', opacity: 0.34 },
  { top: '34%', rotate: 6, driftY: '-20px', duration: '29s', delay: '-15s', opacity: 0.28 },
  { top: '58%', rotate: -11, driftY: '22px', duration: '26s', delay: '-9s', opacity: 0.32 },
  { top: '76%', rotate: 5, driftY: '-14px', duration: '22s', delay: '-18s', opacity: 0.36 },
  { top: '88%', rotate: -6, driftY: '-26px', duration: '27s', delay: '-2s', opacity: 0.3 },
];

// Lively school of 26 colorful glowing ornamental koi & tropical fish swimming both ways
const FISH_SCHOOL: FishItem[] = [
  { top: '4%', dir: 'right', variant: 'gold', scale: 0.92, duration: '16s', delay: '-2s', bob: '-14px', tailDur: '0.48s', opacity: 0.85 },
  { top: '8%', dir: 'left', variant: 'cyan', scale: 0.76, duration: '19s', delay: '-11s', bob: '16px', tailDur: '0.52s', opacity: 0.78 },
  { top: '11%', dir: 'right', variant: 'koi', scale: 1.08, duration: '21s', delay: '-6s', bob: '-18px', tailDur: '0.62s', opacity: 0.82 },
  { top: '15%', dir: 'left', variant: 'violet', scale: 0.68, duration: '14.5s', delay: '-9s', bob: '12px', tailDur: '0.44s', opacity: 0.72 },
  { top: '19%', dir: 'right', variant: 'emerald', scale: 0.86, duration: '17.5s', delay: '-14s', bob: '-16px', tailDur: '0.55s', opacity: 0.8 },
  { top: '23%', dir: 'left', variant: 'gold', scale: 1.15, duration: '22s', delay: '-4s', bob: '20px', tailDur: '0.65s', opacity: 0.88 },
  { top: '27%', dir: 'right', variant: 'cyan', scale: 0.64, duration: '13.5s', delay: '-8s', bob: '-12px', tailDur: '0.4s', opacity: 0.75 },
  { top: '31%', dir: 'left', variant: 'koi', scale: 0.95, duration: '18.5s', delay: '-15s', bob: '15px', tailDur: '0.54s', opacity: 0.82 },
  { top: '35%', dir: 'right', variant: 'gold', scale: 0.78, duration: '15.5s', delay: '-1s', bob: '-14px', tailDur: '0.46s', opacity: 0.84 },
  { top: '39%', dir: 'left', variant: 'emerald', scale: 0.88, duration: '20s', delay: '-12s', bob: '18px', tailDur: '0.58s', opacity: 0.76 },
  { top: '43%', dir: 'right', variant: 'violet', scale: 0.74, duration: '16.5s', delay: '-7s', bob: '-15px', tailDur: '0.49s', opacity: 0.72 },
  { top: '47%', dir: 'left', variant: 'cyan', scale: 1.05, duration: '19.5s', delay: '-16s', bob: '14px', tailDur: '0.56s', opacity: 0.82 },
  { top: '51%', dir: 'right', variant: 'koi', scale: 0.82, duration: '15s', delay: '-10s', bob: '-18px', tailDur: '0.45s', opacity: 0.86 },
  { top: '55%', dir: 'left', variant: 'gold', scale: 0.7, duration: '14s', delay: '-3s', bob: '12px', tailDur: '0.42s', opacity: 0.84 },
  { top: '59%', dir: 'right', variant: 'cyan', scale: 1.12, duration: '23s', delay: '-17s', bob: '-20px', tailDur: '0.64s', opacity: 0.78 },
  { top: '63%', dir: 'left', variant: 'violet', scale: 0.9, duration: '17s', delay: '-5s', bob: '16px', tailDur: '0.52s', opacity: 0.74 },
  { top: '67%', dir: 'right', variant: 'emerald', scale: 0.72, duration: '13.8s', delay: '-11.5s', bob: '-13px', tailDur: '0.43s', opacity: 0.78 },
  { top: '71%', dir: 'left', variant: 'koi', scale: 1.18, duration: '24s', delay: '-8.5s', bob: '20px', tailDur: '0.68s', opacity: 0.88 },
  { top: '75%', dir: 'right', variant: 'gold', scale: 0.96, duration: '17.2s', delay: '-13s', bob: '-16px', tailDur: '0.5s', opacity: 0.86 },
  { top: '79%', dir: 'left', variant: 'cyan', scale: 0.74, duration: '15.2s', delay: '-2.5s', bob: '14px', tailDur: '0.44s', opacity: 0.8 },
  { top: '83%', dir: 'right', variant: 'violet', scale: 0.84, duration: '18.8s', delay: '-14.5s', bob: '-14px', tailDur: '0.54s', opacity: 0.75 },
  { top: '87%', dir: 'left', variant: 'emerald', scale: 1.02, duration: '21.5s', delay: '-6.5s', bob: '16px', tailDur: '0.6s', opacity: 0.82 },
  { top: '90%', dir: 'right', variant: 'gold', scale: 0.88, duration: '16.2s', delay: '-10.5s', bob: '-12px', tailDur: '0.48s', opacity: 0.88 },
  { top: '17%', dir: 'right', variant: 'koi', scale: 0.62, duration: '13s', delay: '-4.2s', bob: '-10px', tailDur: '0.38s', opacity: 0.7 },
  { top: '53%', dir: 'left', variant: 'gold', scale: 0.65, duration: '13.4s', delay: '-12.8s', bob: '11px', tailDur: '0.4s', opacity: 0.78 },
  { top: '77%', dir: 'right', variant: 'cyan', scale: 0.68, duration: '14.2s', delay: '-6.2s', bob: '-12px', tailDur: '0.42s', opacity: 0.82 },
];

const BUBBLES: BubbleItem[] = [
  { left: '6%', size: 8, duration: '11s', delay: '-2s', drift: '16px', opacity: 0.45 },
  { left: '14%', size: 5, duration: '9s', delay: '-6s', drift: '-12px', opacity: 0.38 },
  { left: '22%', size: 10, duration: '13s', delay: '-9s', drift: '18px', opacity: 0.42 },
  { left: '30%', size: 6, duration: '10.5s', delay: '-4s', drift: '-14px', opacity: 0.34 },
  { left: '44%', size: 7, duration: '12s', delay: '-7s', drift: '10px', opacity: 0.32 },
  { left: '52%', size: 5, duration: '8.5s', delay: '-1s', drift: '-10px', opacity: 0.36 },
  { left: '64%', size: 9, duration: '12.5s', delay: '-10s', drift: '16px', opacity: 0.4 },
  { left: '75%', size: 6, duration: '9.5s', delay: '-3s', drift: '-16px', opacity: 0.44 },
  { left: '83%', size: 11, duration: '13.5s', delay: '-8s', drift: '14px', opacity: 0.46 },
  { left: '92%', size: 7, duration: '10s', delay: '-5s', drift: '-12px', opacity: 0.42 },
  { left: '10%', size: 4, duration: '8s', delay: '-11s', drift: '10px', opacity: 0.4 },
  { left: '88%', size: 5, duration: '9.2s', delay: '-12s', drift: '-10px', opacity: 0.38 },
];

const FISH_PALETTES: Record<
  FishVariant,
  { bodyStart: string; bodyEnd: string; fin: string; stripe: string; glow: string }
> = {
  gold: {
    bodyStart: '#fff2a6',
    bodyEnd: '#f59e0b',
    fin: '#fcd34d',
    stripe: '#b45309',
    glow: 'drop-shadow(0 0 10px rgba(251,191,36,0.58))',
  },
  cyan: {
    bodyStart: '#bae6fd',
    bodyEnd: '#0284c7',
    fin: '#38bdf8',
    stripe: '#0c4a6e',
    glow: 'drop-shadow(0 0 10px rgba(56,189,248,0.58))',
  },
  koi: {
    bodyStart: '#fff7ed',
    bodyEnd: '#f97316',
    fin: '#fdba74',
    stripe: '#dc2626',
    glow: 'drop-shadow(0 0 10px rgba(249,115,22,0.55))',
  },
  emerald: {
    bodyStart: '#a7f3d0',
    bodyEnd: '#059669',
    fin: '#34d399',
    stripe: '#064e3b',
    glow: 'drop-shadow(0 0 10px rgba(16,185,129,0.54))',
  },
  violet: {
    bodyStart: '#e9d5ff',
    bodyEnd: '#7c3aed',
    fin: '#c084fc',
    stripe: '#4c1d95',
    glow: 'drop-shadow(0 0 10px rgba(168,85,247,0.54))',
  },
};

function SwimmingFishSvg({
  variant,
  tailDur,
  gradId,
  flipped,
}: {
  variant: FishVariant;
  tailDur: string;
  gradId: string;
  flipped: boolean;
}) {
  const palette = FISH_PALETTES[variant];

  return (
    <svg
      width="68"
      height="36"
      viewBox="0 0 68 36"
      fill="none"
      className="overflow-visible"
      style={{
        filter: palette.glow,
        transform: flipped ? 'scaleX(-1)' : undefined,
      }}
    >
      <defs>
        <linearGradient id={gradId} x1="62" y1="6" x2="10" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={palette.bodyStart} />
          <stop offset="100%" stopColor={palette.bodyEnd} />
        </linearGradient>
      </defs>

      {/* Animated wagging tail */}
      <g
        className="animate-fish-tail"
        style={{ '--tail-dur': tailDur } as CSSProperties}
      >
        <path
          d="M17 18 L3 7 C6 14 6 22 3 29 Z"
          fill={palette.fin}
          fillOpacity="0.88"
        />
        <path
          d="M15 18 L6 11 C8 15 8 21 6 25 Z"
          fill="#ffffff"
          fillOpacity="0.28"
        />
      </g>

      {/* Dorsal & ventral fins */}
      <path
        d="M27 11 C31 2 43 3 47 10 Z"
        fill={palette.fin}
        fillOpacity="0.72"
      />
      <path
        d="M31 25 C34 32 42 32 44 26 Z"
        fill={palette.fin}
        fillOpacity="0.65"
      />

      {/* Sleek fish body */}
      <path
        d="M16 18 C22 7 44 6 60 18 C44 30 22 29 16 18 Z"
        fill={`url(#${gradId})`}
      />

      {/* Decorative koi/tropical markings */}
      <path
        d="M31 11 C34 15 34 21 31 25"
        stroke={palette.stripe}
        strokeOpacity="0.38"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M42 12 C44 15 44 21 42 24"
        stroke={palette.stripe}
        strokeOpacity="0.28"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Subtle glossy belly highlight */}
      <path
        d="M25 14 C34 10 47 11 54 16"
        stroke="#ffffff"
        strokeOpacity="0.48"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Pectoral side fin */}
      <path
        d="M40 20 C37 24 34 25 32 23 C33 20 37 19 40 20 Z"
        fill="#ffffff"
        fillOpacity="0.4"
      />

      {/* Bright eye */}
      <circle cx="51" cy="16" r="2.6" fill="#ffffff" />
      <circle cx="51.8" cy="16" r="1.4" fill="#0f172a" />
      <circle cx="52.3" cy="15.4" r="0.55" fill="#ffffff" />
    </svg>
  );
}

function ShipSvg({ gradPrefix, flipped }: { gradPrefix: string; flipped: boolean }) {
  return (
    <svg
      width="170"
      height="112"
      viewBox="0 0 170 112"
      fill="none"
      className="overflow-visible"
      style={{
        filter: 'drop-shadow(0 0 18px rgba(251,191,36,0.35)) drop-shadow(0 10px 22px rgba(0,0,0,0.45))',
        transform: flipped ? 'scaleX(-1)' : undefined,
      }}
    >
      <defs>
        <linearGradient id={`${gradPrefix}-hull`} x1="20" y1="68" x2="145" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#92400e" />
          <stop offset="50%" stopColor="#78350f" />
          <stop offset="100%" stopColor="#451a03" />
        </linearGradient>
        <linearGradient id={`${gradPrefix}-sail`} x1="48" y1="18" x2="115" y2="66" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="55%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>

      {/* Subtle glowing water wake beneath hull */}
      <ellipse cx="82" cy="96" rx="68" ry="6" fill="#38bdf8" fillOpacity="0.22" />
      <path
        d="M18 96 Q50 101 86 96 T152 96"
        stroke="#bae6fd"
        strokeOpacity="0.45"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Masts */}
      <rect x="64" y="20" width="4" height="52" rx="2" fill="#d97706" />
      <rect x="102" y="10" width="4.5" height="62" rx="2" fill="#d97706" />

      {/* Fluttering flags */}
      <path d="M106 11 L126 16 L106 21 Z" fill="#ef4444" />
      <path d="M68 21 L82 25 L68 29 Z" fill="#38bdf8" />

      {/* Billowing sails */}
      <path
        d="M68 28 Q94 34 86 64 L68 62 Q73 45 68 28 Z"
        fill={`url(#${gradPrefix}-sail)`}
        fillOpacity="0.92"
      />
      <path
        d="M107 20 Q138 30 128 65 L106 63 Q114 42 107 20 Z"
        fill={`url(#${gradPrefix}-sail)`}
        fillOpacity="0.95"
      />
      {/* Front jib sail */}
      <path
        d="M108 32 L154 66 L112 66 Z"
        fill="#fef3c7"
        fillOpacity="0.72"
      />

      {/* Golden bowsprit */}
      <line x1="138" y1="73" x2="164" y2="61" stroke="#fbbf24" strokeWidth="3.2" strokeLinecap="round" />

      {/* Ship hull */}
      <path
        d="M22 69 H142 L134 90 Q128 96 118 96 H44 Q31 96 27 89 Z"
        fill={`url(#${gradPrefix}-hull)`}
        stroke="#fbbf24"
        strokeOpacity="0.72"
        strokeWidth="1.6"
      />
      {/* Raised stern cabin */}
      <path
        d="M22 69 V58 H54 V69 Z"
        fill="#78350f"
        stroke="#fbbf24"
        strokeOpacity="0.65"
        strokeWidth="1.2"
      />
      {/* Glowing gold trim stripe */}
      <path d="M26 75 H139" stroke="#fde047" strokeWidth="2" strokeOpacity="0.85" />

      {/* Glowing golden portholes */}
      <circle cx="38" cy="64" r="2.6" fill="#fef08a" />
      <circle cx="52" cy="83" r="3" fill="#fef08a" />
      <circle cx="72" cy="83" r="3" fill="#fef08a" />
      <circle cx="92" cy="83" r="3" fill="#fef08a" />
      <circle cx="112" cy="83" r="3" fill="#fef08a" />
    </svg>
  );
}

function SharkSvg({ gradId, tailDur, flipped }: { gradId: string; tailDur: string; flipped: boolean }) {
  return (
    <svg
      width="176"
      height="74"
      viewBox="0 0 176 74"
      fill="none"
      className="overflow-visible"
      style={{
        filter: 'drop-shadow(0 0 16px rgba(56,189,248,0.45)) drop-shadow(0 8px 18px rgba(0,0,0,0.45))',
        transform: flipped ? 'scaleX(-1)' : undefined,
      }}
    >
      <defs>
        <linearGradient id={gradId} x1="164" y1="20" x2="26" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#64748b" />
          <stop offset="45%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#1e3a5f" />
        </linearGradient>
      </defs>

      {/* Animated crescent shark tail */}
      <g
        className="animate-fish-tail"
        style={{ '--tail-dur': tailDur, transformBox: 'view-box', transformOrigin: '34px 39px' } as CSSProperties}
      >
        <path
          d="M36 39 L8 12 Q18 28 16 39 Q18 50 11 63 L36 42 Z"
          fill="#334155"
          stroke="#7dd3fc"
          strokeOpacity="0.6"
          strokeWidth="1.2"
        />
      </g>

      {/* Iconic tall dorsal fin */}
      <path
        d="M84 26 L104 4 Q112 18 118 28 Z"
        fill="#334155"
        stroke="#7dd3fc"
        strokeOpacity="0.65"
        strokeWidth="1.2"
      />
      {/* Small rear fin */}
      <path d="M51 31 L59 22 L66 31 Z" fill="#334155" />

      {/* Sleek shark body */}
      <path
        d="M32 39 C54 20 120 18 166 38 C154 45 142 48 128 49 C112 52 72 52 32 42 Z"
        fill={`url(#${gradId})`}
        stroke="#bae6fd"
        strokeOpacity="0.55"
        strokeWidth="1.2"
      />

      {/* Lighter underbelly */}
      <path
        d="M46 42 C76 48 122 48 156 40 C132 50 82 52 46 42 Z"
        fill="#e0f2fe"
        fillOpacity="0.55"
      />

      {/* Pectoral fin */}
      <path
        d="M112 44 L94 68 Q106 58 122 47 Z"
        fill="#1e293b"
        stroke="#7dd3fc"
        strokeOpacity="0.55"
        strokeWidth="1.1"
      />

      {/* Sharp mouth grin & teeth hint */}
      <path
        d="M140 44 Q148 42 155 43"
        stroke="#0f172a"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Gill slits */}
      <g stroke="#0f172a" strokeOpacity="0.6" strokeWidth="1.6" strokeLinecap="round">
        <line x1="126" y1="33" x2="124" y2="41" />
        <line x1="131" y1="33" x2="129" y2="41" />
        <line x1="136" y1="34" x2="134" y2="41" />
      </g>

      {/* Piercing glowing eye */}
      <circle cx="150" cy="34" r="2.5" fill="#0f172a" />
      <circle cx="150.8" cy="33.4" r="0.9" fill="#38bdf8" />
    </svg>
  );
}

const TILE_SIZES = {
  xs: { box: 'w-[44px] h-[58px]', glyph: 'text-[18px]', label: 'text-[5.5px]' },
  sm: { box: 'w-[54px] h-[72px]', glyph: 'text-[22px]', label: 'text-[6.5px]' },
  md: { box: 'w-[66px] h-[88px]', glyph: 'text-[28px]', label: 'text-[7px]' },
  lg: { box: 'w-[76px] h-[100px]', glyph: 'text-[32px]', label: 'text-[8px]' },
};

const ORB_TONES = {
  teal: 'border-teal-400/45 bg-radial from-teal-500/30 via-teal-800/25 to-teal-950/65 text-teal-100/85 shadow-[0_0_28px_rgba(20,184,166,0.3)]',
  purple:
    'border-purple-400/45 bg-radial from-purple-500/35 via-purple-900/30 to-slate-950/70 text-purple-100/90 shadow-[0_0_32px_rgba(168,85,247,0.32)]',
  amber:
    'border-amber-400/45 bg-radial from-amber-500/30 via-amber-900/25 to-slate-950/65 text-amber-100/85 shadow-[0_0_28px_rgba(245,158,11,0.28)]',
  blue: 'border-sky-400/45 bg-radial from-sky-500/28 via-sky-900/28 to-slate-950/65 text-sky-100/85 shadow-[0_0_28px_rgba(56,189,248,0.28)]',
  emerald:
    'border-emerald-400/45 bg-radial from-emerald-500/28 via-emerald-900/28 to-slate-950/65 text-emerald-100/85 shadow-[0_0_28px_rgba(16,185,129,0.28)]',
};

const ORB_SIZES = {
  sm: 'w-[42px] h-[42px] text-[11px]',
  md: 'w-[52px] h-[52px] text-[12px]',
  lg: 'w-[62px] h-[62px] text-[13px]',
};

export function FloatingBackground() {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Brighter ambient radial depth behind the two focal cards */}
      <div className="absolute top-[6%] left-1/2 -translate-x-1/2 w-[1080px] max-w-[130vw] h-[600px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.22)_0%,rgba(29,78,216,0.12)_38%,rgba(10,26,56,0)_72%)]" />
      <div className="absolute top-[22%] left-[12%] w-[460px] h-[420px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(14,165,233,0.16)_0%,rgba(10,26,56,0)_70%)]" />
      <div className="absolute bottom-[4%] right-[8%] w-[520px] h-[420px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(251,191,36,0.16)_0%,rgba(10,26,56,0)_70%)]" />

      {/* Horizontal gliding SCATTER badges */}
      {SCATTER_PILLS.map((pill, index) => {
        const style = {
          top: pill.top,
          left: 0,
          '--tile-rotate': `${pill.rotate}deg`,
          '--drift-y': pill.driftY,
          '--drift-dur': pill.duration,
          '--item-opacity': String(pill.opacity),
          animationDelay: pill.delay,
        } as CSSProperties;

        return (
          <div
            key={`pill-${index}`}
            style={style}
            className="animate-drift-pill absolute flex h-[34px] w-[96px] select-none items-center justify-center rounded-xl border border-[#eab949]/60 bg-gradient-to-r from-[#734b12]/80 via-[#966318]/75 to-[#613f0f]/80 blur-[0.6px] shadow-[0_0_26px_rgba(245,158,11,0.28)]"
          >
            <span className="text-[11px] font-extrabold tracking-[0.2em] text-[#fde047]/85">
              SCATTER
            </span>
          </div>
        );
      })}

      {/* Rising Mahjong 發 SCATTER tiles */}
      {SCATTER_TILES.map((tile, index) => {
        const sizing = TILE_SIZES[tile.size];
        const style = {
          top: 0,
          left: tile.left,
          '--tile-rotate': `${tile.rotate}deg`,
          '--drift-x': tile.driftX,
          '--drift-dur': tile.duration,
          '--item-opacity': String(tile.opacity),
          animationDelay: tile.delay,
        } as CSSProperties;

        return (
          <div
            key={`tile-${index}`}
            style={style}
            className={`animate-drift-tile absolute flex select-none flex-col items-center justify-center rounded-xl border border-[#d49e2d]/70 bg-gradient-to-b from-[#1e3259]/92 via-[#152544]/92 to-[#0f1b33]/95 shadow-[0_12px_30px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(254,240,138,0.35)] ${sizing.box} ${tile.blur ?? ''}`}
          >
            <span
              className={`${sizing.glyph} font-bold leading-none text-[#ffd95a] drop-shadow-[0_0_12px_rgba(251,191,36,0.5)]`}
            >
              發
            </span>
            <span
              className={`mt-1.5 font-bold tracking-[0.16em] text-[#f5c852]/90 ${sizing.label}`}
            >
              SCATTER
            </span>
          </div>
        );
      })}

      {/* Rising glowing multiplier orbs */}
      {MULTIPLIER_ORBS.map((orb, index) => {
        const style = {
          top: 0,
          left: orb.left,
          '--drift-x': orb.driftX,
          '--drift-dur': orb.duration,
          '--item-opacity': String(orb.opacity),
          animationDelay: orb.delay,
        } as CSSProperties;

        return (
          <div
            key={`orb-${index}`}
            style={style}
            className={`animate-drift-orb absolute flex select-none items-center justify-center rounded-full border font-extrabold tracking-tight backdrop-blur-[1px] ${ORB_TONES[orb.tone]} ${ORB_SIZES[orb.size]} ${orb.blur ?? ''}`}
          >
            {orb.label}
          </div>
        );
      })}

      {/* Rising tiny shimmering underwater bubbles */}
      {BUBBLES.map((bubble, index) => {
        const style = {
          top: 0,
          left: bubble.left,
          width: `${bubble.size}px`,
          height: `${bubble.size}px`,
          '--bubble-drift': bubble.drift,
          '--bubble-dur': bubble.duration,
          '--bubble-opacity': String(bubble.opacity),
          animationDelay: bubble.delay,
        } as CSSProperties;

        return (
          <span
            key={`bubble-${index}`}
            style={style}
            className="animate-bubble-rise absolute rounded-full border border-sky-200/60 bg-sky-300/15 shadow-[inset_0_1px_2px_rgba(255,255,255,0.65),0_0_8px_rgba(125,211,252,0.35)]"
          />
        );
      })}

      {/* Large lively school of glowing ornamental koi & tropical fish swimming both ways */}
      {FISH_SCHOOL.map((fish, index) => {
        const style = {
          top: fish.top,
          left: 0,
          '--swim-dur': fish.duration,
          '--swim-bob': fish.bob,
          '--fish-opacity': String(fish.opacity),
          animationDelay: fish.delay,
        } as CSSProperties;

        return (
          <div
            key={`fish-${index}`}
            style={style}
            className={`absolute select-none ${
              fish.dir === 'right' ? 'animate-swim-right' : 'animate-swim-left'
            }`}
          >
            <div style={{ transform: `scale(${fish.scale})` }}>
              <SwimmingFishSvg
                variant={fish.variant}
                tailDur={fish.tailDur}
                gradId={`fish-grad-${index}`}
                flipped={fish.dir === 'left'}
              />
            </div>
          </div>
        );
      })}

      {/* Occasional passing golden treasure ships */}
      <div
        style={
          {
            top: '2%',
            left: 0,
            '--sail-dur': '34s',
            '--vessel-opacity': '0.9',
            animationDelay: '-5s',
          } as CSSProperties
        }
        className="animate-sail-right absolute select-none"
      >
        <div className="origin-left scale-75 sm:scale-100">
          <div className="animate-ship-rock">
            <ShipSvg gradPrefix="ship-main" flipped={false} />
          </div>
        </div>
      </div>

      <div
        style={
          {
            top: '14%',
            left: 0,
            '--sail-dur': '46s',
            '--vessel-opacity': '0.62',
            animationDelay: '-26s',
          } as CSSProperties
        }
        className="animate-sail-left absolute select-none"
      >
        <div className="origin-left scale-50 sm:scale-[0.68]">
          <div className="animate-ship-rock">
            <ShipSvg gradPrefix="ship-far" flipped={true} />
          </div>
        </div>
      </div>

      {/* Occasional patrolling glowing sharks */}
      <div
        style={
          {
            top: '64%',
            left: 0,
            '--sail-dur': '28s',
            '--vessel-opacity': '0.88',
            animationDelay: '-3s',
          } as CSSProperties
        }
        className="animate-sail-left absolute select-none"
      >
        <div className="origin-left scale-75 sm:scale-100">
          <SharkSvg gradId="shark-grad-1" tailDur="0.52s" flipped={true} />
        </div>
      </div>

      <div
        style={
          {
            top: '28%',
            left: 0,
            '--sail-dur': '38s',
            '--vessel-opacity': '0.72',
            animationDelay: '-20s',
          } as CSSProperties
        }
        className="animate-sail-right absolute select-none"
      >
        <div className="origin-left scale-[0.62] sm:scale-[0.82]">
          <SharkSvg gradId="shark-grad-2" tailDur="0.58s" flipped={false} />
        </div>
      </div>
    </div>
  );
}
