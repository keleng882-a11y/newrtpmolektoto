import { useEffect, useState, type CSSProperties } from 'react';
import { Gamepad2 } from 'lucide-react';
import type { GameWithRtp } from '../data/games';

interface GameCardProps {
  game: GameWithRtp;
  isSwapping?: boolean;
  onPlay: (game: GameWithRtp) => void;
}

const SPARKLES = [
  { top: '10%', left: '11%', size: 'w-4 h-4', delay: '0s', duration: '2.1s' },
  { top: '14%', right: '13%', size: 'w-3.5 h-3.5', delay: '0.7s', duration: '2.4s' },
  { top: '42%', left: '6%', size: 'w-3 h-3', delay: '1.3s', duration: '1.9s' },
  { top: '38%', right: '8%', size: 'w-4 h-4', delay: '0.4s', duration: '2.3s' },
  { bottom: '20%', left: '14%', size: 'w-3.5 h-3.5', delay: '1.0s', duration: '2.2s' },
  { top: '6%', left: '48%', size: 'w-3 h-3', delay: '1.6s', duration: '2.0s' },
];

const COINS = [
  { left: '12%', bottom: '12%', delay: '0.2s', duration: '3.1s', x: '-10px' },
  { left: '28%', bottom: '8%', delay: '1.4s', duration: '3.5s', x: '8px' },
  { left: '68%', bottom: '10%', delay: '0.9s', duration: '3.0s', x: '12px' },
  { left: '84%', bottom: '14%', delay: '2.1s', duration: '3.4s', x: '-8px' },
  { left: '48%', bottom: '6%', delay: '1.8s', duration: '3.3s', x: '6px' },
];

export function GameCard({ game, isSwapping = false, onPlay }: GameCardProps) {
  const [imageError, setImageError] = useState(false);
  const isBlue = game.theme === 'blue';

  useEffect(() => {
    setImageError(false);
  }, [game.image]);

  const containerClasses = isBlue
    ? 'bg-gradient-to-b from-[#12305e]/95 via-[#0d2246]/95 to-[#091834]/98 border-[#38bdf8]/75 shadow-[inset_0_1px_0_rgba(186,230,253,0.42),inset_0_-1px_0_rgba(14,165,233,0.2),0_0_42px_rgba(56,189,248,0.28),0_20px_48px_rgba(2,10,28,0.52)] hover:shadow-[inset_0_1px_0_rgba(224,242,254,0.58),0_0_54px_rgba(56,189,248,0.42),0_24px_54px_rgba(2,10,28,0.58)] hover:border-[#7dd3fc]'
    : 'bg-gradient-to-b from-[#1e273d]/95 via-[#131d36]/95 to-[#0d152a]/98 border-[#fbbf24]/75 shadow-[inset_0_1px_0_rgba(254,240,138,0.4),inset_0_-1px_0_rgba(245,158,11,0.22),0_0_42px_rgba(251,191,36,0.26),0_20px_48px_rgba(2,10,28,0.52)] hover:shadow-[inset_0_1px_0_rgba(254,249,195,0.58),0_0_54px_rgba(251,191,36,0.42),0_24px_54px_rgba(2,10,28,0.58)] hover:border-[#fde047]';

  const topGlowClass = isBlue ? 'card-blue-glow' : 'card-gold-glow';
  const rtpLabelColor = isBlue ? 'text-[#5cd0ff]' : 'text-[#ffd04d]';
  const barFillClass = isBlue
    ? 'bg-gradient-to-r from-[#0284c7] via-[#38bdf8] to-[#bae6fd] shadow-[0_0_14px_rgba(56,189,248,0.72)]'
    : 'bg-gradient-to-r from-[#d97706] via-[#fbbf24] to-[#fef08a] shadow-[0_0_14px_rgba(251,191,36,0.68)]';
  const buttonClass = isBlue
    ? 'bg-gradient-to-b from-[#67d2ff] via-[#26abef] to-[#0c85cc] hover:from-[#80dbff] hover:to-[#1392da] text-[#031222] border border-[#bae6fd]/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.68),0_8px_24px_rgba(14,165,233,0.42)]'
    : 'bg-gradient-to-b from-[#ffe47a] via-[#f9be2b] to-[#d98e06] hover:from-[#ffea94] hover:to-[#f5aa14] text-[#140d01] border border-[#fef08a]/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.72),0_8px_24px_rgba(245,158,11,0.42)]';
  const frameBorderClass = isBlue ? 'border-[#38bdf8]/70' : 'border-[#fbbf24]/70';
  const rimGlowClass = isBlue
    ? 'shadow-[inset_0_0_26px_rgba(56,189,248,0.58),0_0_20px_rgba(56,189,248,0.38)] border-[#bae6fd]/75'
    : 'shadow-[inset_0_0_26px_rgba(251,191,36,0.62),0_0_20px_rgba(251,191,36,0.38)] border-[#fef08a]/80';
  const sparkleColor = isBlue ? 'text-[#fde047]' : 'text-[#fef08a]';

  return (
    <article
      className={`group relative w-full min-w-0 max-w-[332px] rounded-[22px] border p-4 pb-5 backdrop-blur-md transition-all duration-200 hover:-translate-y-1 ${
        isSwapping ? 'scale-[0.97] opacity-40' : 'scale-100 opacity-100'
      } ${containerClasses}`}
    >
      {/* Bright glowing accent line centered on the top edge */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -top-px left-5 right-5 h-[2.5px] rounded-full opacity-100 ${topGlowClass}`}
      />
      {/* Subtle matching bottom edge accent */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-px left-10 right-10 h-[1.5px] rounded-full opacity-60 ${topGlowClass}`}
      />

      {/* Game artwork frame with jackpot animation layers */}
      <div
        className={`relative aspect-square w-full overflow-hidden rounded-[14px] border bg-[#060e1d] ${frameBorderClass}`}
      >
        {imageError ? (
          <div
            className={`flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center ${
              isBlue
                ? 'bg-gradient-to-br from-sky-950 via-slate-900 to-blue-950'
                : 'bg-gradient-to-br from-amber-950 via-slate-900 to-yellow-950'
            }`}
          >
            <Gamepad2 className={`h-12 w-12 ${isBlue ? 'text-sky-400' : 'text-amber-400'}`} />
            <span className="text-lg font-bold tracking-tight text-white">{game.title}</span>
          </div>
        ) : (
          <img
            src={game.image}
            alt={game.title}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="animate-jackpot-zoom h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        )}

        {/* Pulsing golden/cyan jackpot rim glow */}
        <span
          aria-hidden="true"
          className={`animate-jackpot-rim pointer-events-none absolute inset-0 rounded-[13px] border ${rimGlowClass}`}
        />

        {/* Diagonal glossy jackpot light sweep */}
        <span
          aria-hidden="true"
          className="animate-jackpot-sweep pointer-events-none absolute inset-y-0 -left-1/3 w-[38%] bg-gradient-to-r from-transparent via-white/45 to-transparent mix-blend-screen"
          style={{ animationDelay: isBlue ? '0s' : '1.2s' }}
        />

        {/* Rising mini golden jackpot coins */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {COINS.map((coin, index) => (
            <span
              key={index}
              className="animate-jackpot-coin absolute h-3.5 w-3.5 rounded-full border border-[#fef08a] bg-gradient-to-br from-[#fef08a] via-[#f59e0b] to-[#b45309] shadow-[0_0_10px_rgba(251,191,36,0.9)]"
              style={
                {
                  left: coin.left,
                  bottom: coin.bottom,
                  '--coin-x': coin.x,
                  animationDelay: isBlue ? coin.delay : `${parseFloat(coin.delay) + 0.6}s`,
                  animationDuration: coin.duration,
                } as CSSProperties
              }
            />
          ))}
        </div>

        {/* Twinkling jackpot star sparkles */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {SPARKLES.map((spark, index) => (
            <svg
              key={index}
              viewBox="0 0 24 24"
              fill="currentColor"
              className={`animate-jackpot-sparkle absolute drop-shadow-[0_0_8px_rgba(254,240,138,0.95)] ${spark.size} ${sparkleColor}`}
              style={{
                top: spark.top,
                left: spark.left,
                right: spark.right,
                bottom: spark.bottom,
                animationDelay: isBlue ? spark.delay : `${parseFloat(spark.delay) + 0.5}s`,
                animationDuration: spark.duration,
              }}
            >
              <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" />
            </svg>
          ))}
        </div>

        {/* Crisp overlapping corner provider label */}
        <span className="absolute -bottom-[1px] -right-[1px] z-10 rounded-tl-[12px] bg-white px-3.5 py-1.5 text-[10px] font-extrabold tracking-[0.04em] text-[#0b1120] shadow-sm select-none whitespace-nowrap">
          {game.provider}
        </span>
      </div>

      {/* Game title */}
      <h2
        title={game.title}
        className="mt-4 truncate px-1 text-center text-[19px] font-extrabold tracking-[-0.01em] text-white"
      >
        {game.title}
      </h2>

      {/* RTP readout & progress bar with shimmer */}
      <div className="mt-3.5">
        <div className="flex items-center justify-between text-[12px]">
          <span className={`font-bold ${rtpLabelColor}`}>Persentase RTP</span>
          <span className="font-extrabold tabular-nums text-white">{game.rtp.toFixed(1)}%</span>
        </div>

        <div
          className="mt-1.5 h-[8px] w-full overflow-hidden rounded-full bg-[#1a2436]"
          role="progressbar"
          aria-valuenow={game.rtp}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Persentase RTP ${game.title}`}
        >
          <div
            className={`relative h-full overflow-hidden rounded-full transition-all duration-500 ease-out ${barFillClass}`}
            style={{ width: `${Math.min(100, Math.max(0, game.rtp))}%` }}
          >
            <span
              aria-hidden="true"
              className="animate-jackpot-bar absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/70 to-transparent"
            />
          </div>
        </div>
      </div>

      {/* Play action button */}
      <button
        type="button"
        onClick={() => onPlay(game)}
        className={`mt-4 w-full cursor-pointer rounded-[11px] py-2.5 px-4 text-[13.5px] font-extrabold tracking-[0.01em] transition-all duration-150 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 ${
          isBlue ? 'focus-visible:outline-sky-400' : 'focus-visible:outline-amber-400'
        } ${buttonClass}`}
      >
        Mainkan
      </button>
    </article>
  );
}
