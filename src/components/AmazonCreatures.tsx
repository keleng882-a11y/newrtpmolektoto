import type { CSSProperties } from 'react';

function ArapaimaSvg({ gradId, flipped }: { gradId: string; flipped: boolean }) {
  return (
    <svg
      width="228"
      height="78"
      viewBox="0 0 228 78"
      fill="none"
      className="overflow-visible"
      style={{
        filter: 'drop-shadow(0 0 18px rgba(239,68,68,0.48)) drop-shadow(0 8px 18px rgba(0,0,0,0.42))',
        transform: flipped ? 'scaleX(-1)' : undefined,
      }}
    >
      <defs>
        <linearGradient id={gradId} x1="210" y1="20" x2="26" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#94a3b8" />
          <stop offset="48%" stopColor="#3f6212" />
          <stop offset="82%" stopColor="#b91c1c" />
          <stop offset="100%" stopColor="#ef4444" />
        </linearGradient>
      </defs>

      {/* Rounded prehistoric crimson tail */}
      <g
        className="animate-fish-tail"
        style={{ '--tail-dur': '0.78s', transformBox: 'view-box', transformOrigin: '36px 40px' } as CSSProperties}
      >
        <path
          d="M42 28 C16 20 8 30 8 40 C8 50 16 60 42 52 Z"
          fill="#dc2626"
          stroke="#fca5a5"
          strokeOpacity="0.65"
          strokeWidth="1.4"
        />
        <path d="M36 32 C22 28 16 34 16 40 C16 46 22 52 36 48" stroke="#fef08a" strokeOpacity="0.45" strokeWidth="1.5" />
      </g>

      {/* Long dorsal & anal fins with red edges */}
      <path d="M44 26 Q84 18 118 28 Z" fill="#b91c1c" fillOpacity="0.88" stroke="#fca5a5" strokeOpacity="0.5" strokeWidth="1" />
      <path d="M46 54 Q84 62 114 52 Z" fill="#b91c1c" fillOpacity="0.88" stroke="#fca5a5" strokeOpacity="0.5" strokeWidth="1" />

      {/* Long muscular Arapaima body */}
      <path
        d="M32 40 C48 20 156 16 216 34 C224 38 224 44 214 49 C158 64 48 60 32 40 Z"
        fill={`url(#${gradId})`}
        stroke="#fecaca"
        strokeOpacity="0.5"
        strokeWidth="1.4"
      />

      {/* Glowing red-rimmed scales near tail */}
      <g fill="#f87171" fillOpacity="0.65">
        <circle cx="58" cy="36" r="4" />
        <circle cx="72" cy="40" r="4.2" />
        <circle cx="86" cy="36" r="3.8" />
        <circle cx="64" cy="46" r="3.6" />
        <circle cx="78" cy="48" r="3.6" />
        <circle cx="96" cy="44" r="3.2" />
      </g>

      {/* Armored gill plate & bright eye */}
      <path d="M174 26 Q180 40 172 54" stroke="#e2e8f0" strokeOpacity="0.45" strokeWidth="2" />
      <path d="M196 42 L220 38" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
      <circle cx="201" cy="34" r="3" fill="#fef08a" />
      <circle cx="202" cy="34" r="1.5" fill="#0f172a" />
    </svg>
  );
}

function PiranhaSvg({ gradId, flipped }: { gradId: string; flipped: boolean }) {
  return (
    <svg
      width="118"
      height="86"
      viewBox="0 0 118 86"
      fill="none"
      className="overflow-visible"
      style={{
        filter: 'drop-shadow(0 0 14px rgba(249,115,22,0.58))',
        transform: flipped ? 'scaleX(-1)' : undefined,
      }}
    >
      <defs>
        <linearGradient id={gradId} x1="94" y1="16" x2="32" y2="70" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#94a3b8" />
          <stop offset="48%" stopColor="#334155" />
          <stop offset="76%" stopColor="#ea580c" />
          <stop offset="100%" stopColor="#dc2626" />
        </linearGradient>
      </defs>

      <g
        className="animate-fish-tail"
        style={{ '--tail-dur': '0.42s', transformBox: 'view-box', transformOrigin: '28px 44px' } as CSSProperties}
      >
        <path d="M32 44 L8 22 Q16 44 8 66 Z" fill="#dc2626" stroke="#fed7aa" strokeOpacity="0.6" strokeWidth="1.2" />
      </g>

      {/* Spiky dorsal & red belly fin */}
      <path d="M44 20 L62 6 L78 20 Z" fill="#475569" stroke="#cbd5e1" strokeOpacity="0.5" strokeWidth="1" />
      <path d="M44 68 L62 80 L76 66 Z" fill="#dc2626" />

      {/* Deep-bodied piranha */}
      <path
        d="M26 44 C38 14 82 14 106 38 C110 46 106 58 96 64 C74 74 38 72 26 44 Z"
        fill={`url(#${gradId})`}
        stroke="#fed7aa"
        strokeOpacity="0.55"
        strokeWidth="1.4"
      />

      {/* Metallic glitter flecks */}
      <circle cx="52" cy="36" r="1.8" fill="#fef08a" fillOpacity="0.7" />
      <circle cx="62" cy="44" r="1.6" fill="#fef08a" fillOpacity="0.6" />
      <circle cx="48" cy="48" r="1.5" fill="#e2e8f0" fillOpacity="0.6" />

      {/* Iconic toothy grin */}
      <path d="M84 52 L106 46" stroke="#0f172a" strokeWidth="3.2" strokeLinecap="round" />
      <g fill="#ffffff">
        <path d="M88 50 L90 54 L92 49 Z" />
        <path d="M93 48 L95 53 L97 48 Z" />
        <path d="M98 47 L100 51 L102 46 Z" />
      </g>

      {/* Fierce glowing red eye */}
      <circle cx="91" cy="35" r="4.2" fill="#f97316" stroke="#fef08a" strokeWidth="1" />
      <circle cx="92.2" cy="35" r="2" fill="#0f172a" />
    </svg>
  );
}

function AnacondaSvg({ gradId, flipped }: { gradId: string; flipped: boolean }) {
  return (
    <svg
      width="236"
      height="74"
      viewBox="0 0 236 74"
      fill="none"
      className="overflow-visible"
      style={{
        filter: 'drop-shadow(0 0 15px rgba(132,204,22,0.48))',
        transform: flipped ? 'scaleX(-1)' : undefined,
      }}
    >
      <defs>
        <linearGradient id={gradId} x1="210" y1="36" x2="12" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#84cc16" />
          <stop offset="50%" stopColor="#4d7c0f" />
          <stop offset="100%" stopColor="#14532d" />
        </linearGradient>
      </defs>

      {/* Undulating giant body */}
      <path
        d="M8 42 Q36 16 66 40 T126 38 T186 38 L210 34"
        stroke={`url(#${gradId})`}
        strokeWidth="16"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M8 42 Q36 16 66 40 T126 38 T186 38 L210 34"
        stroke="#bef264"
        strokeOpacity="0.32"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />

      {/* Signature dark oval spots */}
      <g fill="#0f172a" fillOpacity="0.62">
        <ellipse cx="40" cy="30" rx="5" ry="3.5" />
        <ellipse cx="68" cy="40" rx="5.5" ry="3.8" />
        <ellipse cx="96" cy="47" rx="5" ry="3.6" />
        <ellipse cx="126" cy="38" rx="5.5" ry="3.8" />
        <ellipse cx="156" cy="30" rx="5.5" ry="3.8" />
        <ellipse cx="182" cy="38" rx="5" ry="3.6" />
      </g>

      {/* Forked red tongue */}
      <path d="M222 35 L234 34 L236 30 M234 34 L236 38" stroke="#ef4444" strokeWidth="1.8" strokeLinecap="round" />

      {/* Snake head */}
      <ellipse cx="212" cy="34" rx="14" ry="9" fill="#65a30d" stroke="#d9f99d" strokeOpacity="0.55" strokeWidth="1.2" />
      <circle cx="217" cy="30" r="2.6" fill="#facc15" />
      <circle cx="217.5" cy="30" r="1.2" fill="#0f172a" />
    </svg>
  );
}

function CaimanSvg({ gradId, flipped }: { gradId: string; flipped: boolean }) {
  return (
    <svg
      width="232"
      height="66"
      viewBox="0 0 232 66"
      fill="none"
      className="overflow-visible"
      style={{
        filter: 'drop-shadow(0 0 15px rgba(16,185,129,0.48))',
        transform: flipped ? 'scaleX(-1)' : undefined,
      }}
    >
      <defs>
        <linearGradient id={gradId} x1="210" y1="24" x2="20" y2="46" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="55%" stopColor="#047857" />
          <stop offset="100%" stopColor="#064e3b" />
        </linearGradient>
      </defs>

      {/* Scuted tail wag */}
      <g
        className="animate-fish-tail"
        style={{ '--tail-dur': '0.95s', transformBox: 'view-box', transformOrigin: '74px 36px' } as CSSProperties}
      >
        <path d="M76 30 L8 36 L76 46 Z" fill="#065f46" stroke="#6ee7b7" strokeOpacity="0.48" strokeWidth="1.2" />
        <path d="M22 35 L28 28 L34 34 L42 26 L48 33 L56 24 L64 31" stroke="#34d399" strokeOpacity="0.65" strokeWidth="1.8" strokeLinejoin="round" />
      </g>

      {/* Tucked swimming legs */}
      <path d="M98 44 L86 58 L98 58 L108 46 Z" fill="#065f46" />
      <path d="M150 44 L140 58 L152 58 L160 46 Z" fill="#065f46" />

      {/* Armored caiman body + long snout */}
      <path
        d="M70 30 Q120 22 172 30 L226 36 Q228 42 220 44 L170 46 Q120 50 70 44 Z"
        fill={`url(#${gradId})`}
        stroke="#a7f3d0"
        strokeOpacity="0.52"
        strokeWidth="1.2"
      />
      {/* Back ridge spikes */}
      <path d="M84 28 L92 22 L100 28 L108 21 L116 27 L126 21 L134 27 L144 22 L152 28" stroke="#6ee7b7" strokeOpacity="0.65" strokeWidth="1.8" strokeLinejoin="round" />

      {/* Teeth hint & golden eye */}
      <g fill="#fef9c3">
        <path d="M190 43 L192 46 L194 43 Z" />
        <path d="M202 43 L204 46 L206 43 Z" />
        <path d="M214 42 L216 45 L218 42 Z" />
      </g>
      <circle cx="176" cy="30" r="4" fill="#facc15" stroke="#064e3b" strokeWidth="1" />
      <circle cx="177" cy="30" r="1.6" fill="#0f172a" />
    </svg>
  );
}

function PinkDolphinSvg({ gradId, flipped }: { gradId: string; flipped: boolean }) {
  return (
    <svg
      width="174"
      height="74"
      viewBox="0 0 174 74"
      fill="none"
      className="overflow-visible"
      style={{
        filter: 'drop-shadow(0 0 16px rgba(244,114,182,0.6))',
        transform: flipped ? 'scaleX(-1)' : undefined,
      }}
    >
      <defs>
        <linearGradient id={gradId} x1="158" y1="18" x2="26" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fbcfe8" />
          <stop offset="52%" stopColor="#f472b6" />
          <stop offset="100%" stopColor="#be185d" />
        </linearGradient>
      </defs>

      <g
        className="animate-fish-tail"
        style={{ '--tail-dur': '0.72s', transformBox: 'view-box', transformOrigin: '34px 40px' } as CSSProperties}
      >
        <path d="M36 40 L8 20 Q18 34 15 41 Q18 48 10 60 L36 44 Z" fill="#ec4899" stroke="#fce7f3" strokeOpacity="0.65" strokeWidth="1.2" />
      </g>

      {/* Low Amazon river-dolphin ridge */}
      <path d="M74 28 Q88 18 102 27 Z" fill="#db2777" />

      {/* Bulbous forehead + iconic long snout */}
      <path
        d="M32 42 C58 14 114 14 142 32 L170 40 Q158 46 144 45 C114 56 62 56 32 44 Z"
        fill={`url(#${gradId})`}
        stroke="#fce7f3"
        strokeOpacity="0.62"
        strokeWidth="1.3"
      />
      <path d="M116 44 L100 64 Q114 56 126 46 Z" fill="#db2777" stroke="#fbcfe8" strokeOpacity="0.55" strokeWidth="1.1" />
      <circle cx="136" cy="34" r="2.6" fill="#0f172a" />
      <circle cx="136.8" cy="33.3" r="0.9" fill="#ffffff" />
    </svg>
  );
}

function ElectricEelSvg({ gradId, flipped }: { gradId: string; flipped: boolean }) {
  return (
    <svg
      width="196"
      height="62"
      viewBox="0 0 196 62"
      fill="none"
      className="overflow-visible"
      style={{
        filter: 'drop-shadow(0 0 16px rgba(34,211,238,0.68))',
        transform: flipped ? 'scaleX(-1)' : undefined,
      }}
    >
      <defs>
        <linearGradient id={gradId} x1="184" y1="30" x2="10" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="35%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#0e7490" />
        </linearGradient>
      </defs>

      {/* Crackling lightning sparks */}
      <g stroke="#fef08a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M44 16 L52 8 L48 16 L58 10" />
        <path d="M108 46 L116 56 L112 48 L122 54" />
        <path d="M150 12 L158 4 L154 14 L164 8" />
      </g>

      {/* Sleek serpentine eel body */}
      <path
        d="M10 34 Q36 16 66 34 T124 32 T178 32"
        stroke={`url(#${gradId})`}
        strokeWidth="12"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M10 34 Q36 16 66 34 T124 32 T178 32"
        stroke="#ecfeff"
        strokeOpacity="0.65"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="174" cy="29" r="2.2" fill="#0f172a" />
      <circle cx="174.6" cy="28.4" r="0.7" fill="#fef08a" />
    </svg>
  );
}

function MacawSvg({ flipped }: { flipped: boolean }) {
  return (
    <svg
      width="112"
      height="78"
      viewBox="0 0 112 78"
      fill="none"
      className="overflow-visible"
      style={{
        filter: 'drop-shadow(0 0 14px rgba(251,191,36,0.52))',
        transform: flipped ? 'scaleX(-1)' : undefined,
      }}
    >
      {/* Long colorful tail */}
      <path d="M42 42 L4 66 L14 54 Z" fill="#2563eb" />
      <path d="M44 40 L8 56 L22 44 Z" fill="#ef4444" />

      {/* Upper flapping wing */}
      <path d="M44 38 Q56 6 88 12 Q74 28 66 38 Z" fill="#ef4444" stroke="#fde047" strokeWidth="1.5" />
      <path d="M56 26 Q66 14 82 16 Q72 24 66 30 Z" fill="#2563eb" />
      <path d="M52 32 Q62 22 76 24" stroke="#facc15" strokeWidth="2.6" strokeLinecap="round" />

      {/* Body & curved beak */}
      <path d="M40 38 Q62 30 88 38 Q74 52 44 48 Z" fill="#dc2626" />
      <path d="M84 36 Q102 36 102 46 Q94 44 86 42 Z" fill="#fef3c7" stroke="#0f172a" strokeWidth="1" />
      <circle cx="84" cy="36" r="2.2" fill="#0f172a" />
      <circle cx="84.6" cy="35.4" r="0.7" fill="#ffffff" />
    </svg>
  );
}

function ToucanSvg({ flipped }: { flipped: boolean }) {
  return (
    <svg
      width="98"
      height="66"
      viewBox="0 0 98 66"
      fill="none"
      className="overflow-visible"
      style={{
        filter: 'drop-shadow(0 0 12px rgba(251,146,60,0.55))',
        transform: flipped ? 'scaleX(-1)' : undefined,
      }}
    >
      {/* Tail & wing */}
      <path d="M36 36 L6 46 L14 34 Z" fill="#0f172a" />
      <path d="M34 32 Q46 10 68 18 Q56 28 50 36 Z" fill="#1e293b" stroke="#60a5fa" strokeOpacity="0.45" strokeWidth="1.2" />

      {/* Sleek black body & yellow throat */}
      <ellipse cx="48" cy="34" rx="18" ry="12" fill="#0f172a" />
      <path d="M56 26 Q66 32 58 42 Q50 38 56 26 Z" fill="#fde047" />

      {/* Iconic giant orange-gold toucan bill */}
      <path d="M62 24 C78 20 94 26 94 34 C82 34 72 34 62 34 Z" fill="#fb923c" stroke="#fef08a" strokeOpacity="0.6" strokeWidth="1" />
      <path d="M84 26 C89 27 93 30 94 34 L86 33 Z" fill="#0f172a" />
      <circle cx="58" cy="27" r="2.6" fill="#38bdf8" />
      <circle cx="58.6" cy="27" r="1.3" fill="#0f172a" />
    </svg>
  );
}

function PoisonDartFrogSvg({ tint }: { tint: 'blue' | 'gold' | 'emerald' }) {
  const palette =
    tint === 'blue'
      ? { body: '#0284c7', spot: '#0f172a', glow: 'rgba(56,189,248,0.65)' }
      : tint === 'gold'
        ? { body: '#facc15', spot: '#0f172a', glow: 'rgba(250,204,21,0.65)' }
        : { body: '#10b981', spot: '#064e3b', glow: 'rgba(16,185,129,0.65)' };

  return (
    <svg
      width="62"
      height="44"
      viewBox="0 0 62 44"
      fill="none"
      className="overflow-visible"
      style={{ filter: `drop-shadow(0 0 12px ${palette.glow})` }}
    >
      {/* Back legs */}
      <path d="M18 30 Q6 36 12 40 L24 38" stroke={palette.body} strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M44 30 Q56 36 50 40 L38 38" stroke={palette.body} strokeWidth="5" strokeLinecap="round" fill="none" />
      {/* Round bright frog body */}
      <ellipse cx="31" cy="26" rx="18" ry="12" fill={palette.body} stroke="#ffffff" strokeOpacity="0.45" strokeWidth="1" />
      {/* Signature dart-frog spots */}
      <circle cx="24" cy="24" r="2.6" fill={palette.spot} />
      <circle cx="34" cy="22" r="2.2" fill={palette.spot} />
      <circle cx="31" cy="30" r="2.8" fill={palette.spot} />
      {/* Bulging eyes */}
      <circle cx="23" cy="14" r="5" fill={palette.body} />
      <circle cx="39" cy="14" r="5" fill={palette.body} />
      <circle cx="23" cy="14" r="2.4" fill="#0f172a" />
      <circle cx="39" cy="14" r="2.4" fill="#0f172a" />
    </svg>
  );
}

export function AmazonCreaturesLayer() {
  return (
    <>
      {/* 2 Massive Arapaima Amazon river giants */}
      <div
        style={{ top: '34%', left: 0, '--sail-dur': '34s', '--vessel-opacity': '0.9', animationDelay: '-6s' } as CSSProperties}
        className="animate-sail-right absolute select-none"
      >
        <div className="origin-left scale-[0.82] sm:scale-[1.28]">
          <ArapaimaSvg gradId="arapaima-grad-1" flipped={false} />
        </div>
      </div>

      <div
        style={{ top: '76%', left: 0, '--sail-dur': '40s', '--vessel-opacity': '0.86', animationDelay: '-22s' } as CSSProperties}
        className="animate-sail-left absolute select-none"
      >
        <div className="origin-left scale-[0.76] sm:scale-[1.18]">
          <ArapaimaSvg gradId="arapaima-grad-2" flipped={true} />
        </div>
      </div>

      {/* 4 Big Fierce Piranhas */}
      {[
        { top: '23%', dir: 'right', dur: '16s', delay: '-2s', scale: 'scale-[0.86] sm:scale-[1.25]', bob: '-16px', op: 0.92 },
        { top: '58%', dir: 'left', dur: '17.5s', delay: '-9s', scale: 'scale-[0.82] sm:scale-[1.18]', bob: '18px', op: 0.9 },
        { top: '69%', dir: 'right', dur: '15s', delay: '-12s', scale: 'scale-[0.8] sm:scale-[1.15]', bob: '-14px', op: 0.9 },
        { top: '45%', dir: 'right', dur: '18.5s', delay: '-5s', scale: 'scale-[0.84] sm:scale-[1.22]', bob: '-18px', op: 0.88 },
      ].map((p, i) => (
        <div
          key={`piranha-${i}`}
          style={{ top: p.top, left: 0, '--swim-dur': p.dur, '--swim-bob': p.bob, '--fish-opacity': String(p.op), animationDelay: p.delay } as CSSProperties}
          className={`absolute select-none ${p.dir === 'right' ? 'animate-swim-right' : 'animate-swim-left'}`}
        >
          <div className={`origin-center ${p.scale}`}>
            <PiranhaSvg gradId={`piranha-grad-${i}`} flipped={p.dir === 'left'} />
          </div>
        </div>
      ))}

      {/* 2 Giant Amazon Anacondas */}
      <div
        style={{ top: '50%', left: 0, '--swim-dur': '30s', '--swim-bob': '16px', '--fish-opacity': '0.88', animationDelay: '-11s' } as CSSProperties}
        className="animate-swim-left absolute select-none"
      >
        <div className="origin-center scale-[0.78] sm:scale-[1.2]">
          <AnacondaSvg gradId="anaconda-grad-1" flipped={true} />
        </div>
      </div>

      <div
        style={{ top: '88%', left: 0, '--swim-dur': '34s', '--swim-bob': '-10px', '--fish-opacity': '0.86', animationDelay: '-25s' } as CSSProperties}
        className="animate-swim-right absolute select-none"
      >
        <div className="origin-center scale-[0.74] sm:scale-[1.12]">
          <AnacondaSvg gradId="anaconda-grad-2" flipped={false} />
        </div>
      </div>

      {/* 2 Armored Amazon Caimans */}
      <div
        style={{ top: '14%', left: 0, '--sail-dur': '44s', '--vessel-opacity': '0.86', animationDelay: '-17s' } as CSSProperties}
        className="animate-sail-left absolute select-none"
      >
        <div className="origin-left scale-[0.76] sm:scale-[1.2]">
          <CaimanSvg gradId="caiman-grad-1" flipped={true} />
        </div>
      </div>

      <div
        style={{ top: '84%', left: 0, '--sail-dur': '38s', '--vessel-opacity': '0.88', animationDelay: '-4s' } as CSSProperties}
        className="animate-sail-right absolute select-none"
      >
        <div className="origin-left scale-[0.8] sm:scale-[1.24]">
          <CaimanSvg gradId="caiman-grad-2" flipped={false} />
        </div>
      </div>

      {/* 2 Iconic Pink Amazon River Dolphins (Boto) */}
      <div
        style={{ top: '38%', left: 0, '--swim-dur': '23s', '--swim-bob': '24px', '--fish-opacity': '0.9', animationDelay: '-7s' } as CSSProperties}
        className="animate-swim-left absolute select-none"
      >
        <div className="origin-center scale-[0.82] sm:scale-[1.22]">
          <PinkDolphinSvg gradId="boto-grad-1" flipped={true} />
        </div>
      </div>

      <div
        style={{ top: '62%', left: 0, '--swim-dur': '25s', '--swim-bob': '-22px', '--fish-opacity': '0.88', animationDelay: '-18s' } as CSSProperties}
        className="animate-swim-right absolute select-none"
      >
        <div className="origin-center scale-[0.78] sm:scale-[1.16]">
          <PinkDolphinSvg gradId="boto-grad-2" flipped={false} />
        </div>
      </div>

      {/* 2 Crackling Electric Eels */}
      <div
        style={{ top: '26%', left: 0, '--swim-dur': '22s', '--swim-bob': '-18px', '--fish-opacity': '0.9', animationDelay: '-14s' } as CSSProperties}
        className="animate-swim-right absolute select-none"
      >
        <div className="origin-center scale-[0.8] sm:scale-[1.18]">
          <ElectricEelSvg gradId="eel-grad-1" flipped={false} />
        </div>
      </div>

      <div
        style={{ top: '72%', left: 0, '--swim-dur': '24s', '--swim-bob': '16px', '--fish-opacity': '0.86', animationDelay: '-3s' } as CSSProperties}
        className="animate-swim-left absolute select-none"
      >
        <div className="origin-center scale-[0.76] sm:scale-[1.12]">
          <ElectricEelSvg gradId="eel-grad-2" flipped={true} />
        </div>
      </div>

      {/* 2 Flying Amazon Macaws near the top */}
      <div
        style={{ top: '4%', left: 0, '--swim-dur': '19s', '--swim-bob': '-18px', '--fish-opacity': '0.9', animationDelay: '-6s' } as CSSProperties}
        className="animate-swim-right absolute select-none"
      >
        <div className="origin-center scale-[0.78] sm:scale-[1.1]">
          <MacawSvg flipped={false} />
        </div>
      </div>

      <div
        style={{ top: '9%', left: 0, '--swim-dur': '22s', '--swim-bob': '14px', '--fish-opacity': '0.86', animationDelay: '-15s' } as CSSProperties}
        className="animate-swim-left absolute select-none"
      >
        <div className="origin-center scale-[0.74] sm:scale-[1.04]">
          <MacawSvg flipped={true} />
        </div>
      </div>

      {/* 2 Amazon Toucans soaring high */}
      <div
        style={{ top: '2%', left: 0, '--swim-dur': '21s', '--swim-bob': '12px', '--fish-opacity': '0.88', animationDelay: '-11s' } as CSSProperties}
        className="animate-swim-left absolute select-none"
      >
        <div className="origin-center scale-[0.76] sm:scale-[1.06]">
          <ToucanSvg flipped={true} />
        </div>
      </div>

      <div
        style={{ top: '7%', left: 0, '--swim-dur': '24s', '--swim-bob': '-14px', '--fish-opacity': '0.84', animationDelay: '-2s' } as CSSProperties}
        className="animate-swim-right absolute select-none"
      >
        <div className="origin-center scale-[0.74] sm:scale-[1.02]">
          <ToucanSvg flipped={false} />
        </div>
      </div>

      {/* 3 Glowing Amazon Poison Dart Frogs along the bottom */}
      {[
        { left: '22%', bottom: '12px', tint: 'blue' as const, dur: '4.4s', delay: '-1s' },
        { left: '58%', bottom: '14px', tint: 'gold' as const, dur: '5.1s', delay: '-2.6s' },
        { left: '76%', bottom: '10px', tint: 'emerald' as const, dur: '4.8s', delay: '-0.5s' },
      ].map((f, i) => (
        <div
          key={`frog-${i}`}
          style={{ left: f.left, bottom: f.bottom, '--creature-dur': f.dur, animationDelay: f.delay } as CSSProperties}
          className="animate-seahorse-bob absolute select-none opacity-92"
        >
          <div className="scale-[0.82] sm:scale-105">
            <PoisonDartFrogSvg tint={f.tint} />
          </div>
        </div>
      ))}
    </>
  );
}
