import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, Search, X, Clock, Layers } from 'lucide-react';
import type { GameWithRtp } from '../data/games';

interface UpdateIdModalProps {
  open: boolean;
  currentId: string;
  recentIds: string[];
  onClose: () => void;
  onSave: (newId: string) => void;
}

export function UpdateIdModal({
  open,
  currentId,
  recentIds,
  onClose,
  onSave,
}: UpdateIdModalProps) {
  const [value, setValue] = useState(currentId);

  useEffect(() => {
    if (open) setValue(currentId);
  }, [open, currentId]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = value.trim().toUpperCase();
    if (!cleaned) return;
    onSave(cleaned);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="update-id-title"
    >
      <div
        className="relative w-full max-w-md rounded-2xl border border-[#1a325f] bg-gradient-to-b from-[#0d1d38] to-[#071122] p-6 shadow-[0_24px_64px_rgba(0,0,0,0.65)]"
        onClick={(e) => e.stopPropagation()}
      >
        <span
          aria-hidden="true"
          className="panel-top-glow pointer-events-none absolute -top-px left-6 right-6 h-[2px] rounded-full"
        />

        <div className="flex items-center justify-between gap-4">
          <h3 id="update-id-title" className="text-base font-extrabold text-white">
            Update Username / ID
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal"
            className="cursor-pointer rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-white/5 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-1.5 text-xs text-slate-400">
          Masukkan Username atau ID aktif untuk memperbarui persentase RTP yang ditampilkan.
        </p>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label
              htmlFor="modal-user-id"
              className="mb-1.5 block text-xs font-semibold text-slate-200"
            >
              Username / ID Baru
            </label>
            <input
              id="modal-user-id"
              type="text"
              autoFocus
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              value={value}
              onChange={(e) => setValue(e.target.value.toUpperCase())}
              placeholder="Contoh: WDPARAH17"
              maxLength={32}
              className="w-full rounded-xl border border-[#1e355e] bg-[#060d1d] px-4 py-3 text-sm font-bold tracking-wide text-white uppercase placeholder:font-medium placeholder:normal-case placeholder:text-slate-500 focus:border-[#38bdf8] focus:outline-none"
            />
          </div>

          {recentIds.length > 0 && (
            <div>
              <span className="text-[11px] font-semibold text-slate-400">Riwayat ID</span>
              <div className="mt-2 flex flex-wrap gap-2">
                {recentIds.map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      onSave(id);
                      onClose();
                    }}
                    className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-bold tracking-wide transition-colors whitespace-nowrap ${
                      id === currentId
                        ? 'border-[#fbbf24]/70 bg-[#fbbf24]/10 text-[#fbbf24]'
                        : 'border-[#1e355e] bg-[#060d1d] text-slate-300 hover:border-sky-500/60 hover:text-white'
                    }`}
                  >
                    {id}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center justify-end gap-2.5 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-xl border border-[#1e355e] bg-transparent px-4 py-2.5 text-xs font-bold text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
            >
              Batal
            </button>
            <button
              type="submit"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-gradient-to-b from-[#ffd24d] via-[#fbbf24] to-[#f0a500] px-5 py-2.5 text-xs font-extrabold text-[#0b1120] shadow-[0_0_20px_rgba(251,191,36,0.28)] transition-all hover:brightness-105 active:scale-[0.98]"
            >
              <Search className="h-3.5 w-3.5 stroke-[2.5]" />
              Simpan &amp; Cek ID
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface RtpSummaryModalProps {
  open: boolean;
  activeId: string;
  updatedAt: string;
  games: GameWithRtp[];
  onClose: () => void;
  onPlay: (game: GameWithRtp) => void;
}

export function RtpSummaryModal({
  open,
  activeId,
  updatedAt,
  games,
  onClose,
  onPlay,
}: RtpSummaryModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="rtp-summary-title"
    >
      <div
        className="relative w-full max-w-lg rounded-2xl border border-[#1a325f] bg-gradient-to-b from-[#0d1d38] to-[#071122] p-6 shadow-[0_24px_64px_rgba(0,0,0,0.65)]"
        onClick={(e) => e.stopPropagation()}
      >
        <span
          aria-hidden="true"
          className="panel-top-glow pointer-events-none absolute -top-px left-6 right-6 h-[2px] rounded-full"
        />

        <div className="flex items-center justify-between gap-4">
          <div>
            <h3 id="rtp-summary-title" className="text-base font-extrabold text-white">
              Ringkasan RTP Molektoto
            </h3>
            <p className="mt-0.5 text-xs text-slate-400">
              ID Aktif: <span className="font-bold text-[#fbbf24]">{activeId}</span>
              <span className="mx-1.5 text-slate-600">·</span>
              Update: <span className="font-semibold text-slate-200">{updatedAt}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal"
            className="cursor-pointer rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-white/5 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 divide-y divide-[#172a4f] rounded-xl border border-[#172a4f] bg-[#060d1d]/80">
          {games.map((game) => {
            const isBlue = game.theme === 'blue';
            return (
              <div
                key={game.id}
                className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-3.5">
                  <img
                    src={game.image}
                    alt={game.title}
                    className="h-14 w-14 shrink-0 rounded-lg border border-white/10 object-cover"
                  />
                  <div>
                    <div className="text-sm font-extrabold text-white">{game.title}</div>
                    <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-slate-400">
                      <span>{game.provider}</span>
                      <span aria-hidden="true">·</span>
                      <span>Volatilitas {game.volatility}</span>
                    </div>
                    <div className="mt-1 flex items-center gap-1.5 text-[11px] text-slate-300">
                      <Clock className="h-3 w-3 text-slate-400" />
                      <span>{game.jamGacor}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end sm:gap-2">
                  <span
                    className={`text-lg font-extrabold tabular-nums ${
                      isBlue ? 'text-[#38bdf8]' : 'text-[#fbbf24]'
                    }`}
                  >
                    {game.rtp.toFixed(1)}%
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onPlay(game);
                    }}
                    className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-extrabold whitespace-nowrap transition-all active:scale-[0.98] ${
                      isBlue
                        ? 'bg-[#1b9ce2] text-[#04111f] hover:bg-[#38bdf8]'
                        : 'bg-[#f7b726] text-[#140e02] hover:bg-[#ffd147]'
                    }`}
                  >
                    Mainkan
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

interface PlayGameModalProps {
  game: GameWithRtp | null;
  activeId: string;
  updatedAt: string;
  onClose: () => void;
}

export function PlayGameModal({ game, activeId, updatedAt, onClose }: PlayGameModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
  }, [game]);

  useEffect(() => {
    if (!game) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [game, onClose]);

  if (!game) return null;

  const isBlue = game.theme === 'blue';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="play-game-title"
    >
      <div
        className={`relative w-full max-w-sm rounded-2xl border bg-gradient-to-b p-5 shadow-[0_24px_64px_rgba(0,0,0,0.7)] ${
          isBlue
            ? 'border-[#115a8f] from-[#0a1c38] to-[#060f1e]'
            : 'border-[#7a5815] from-[#131a29] to-[#080e1c]'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -top-px left-6 right-6 h-[2px] rounded-full ${
            isBlue ? 'card-blue-glow' : 'card-gold-glow'
          }`}
        />

        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src={game.image}
              alt={game.title}
              className="h-14 w-14 rounded-xl border border-white/10 object-cover"
            />
            <div>
              <h3 id="play-game-title" className="text-base font-extrabold text-white">
                {game.title}
              </h3>
              <p className="text-xs font-semibold text-slate-400">
                {game.provider} · Volatilitas {game.volatility}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal"
            className="cursor-pointer rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-white/5 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-3 rounded-xl border border-white/10 bg-[#050b17]/80 p-3.5 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-slate-400">Persentase RTP</span>
            <span
              className={`text-sm font-extrabold tabular-nums ${
                isBlue ? 'text-[#38bdf8]' : 'text-[#fbbf24]'
              }`}
            >
              {game.rtp.toFixed(1)}%
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-400">ID Aktif</span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex cursor-pointer items-center gap-1.5 font-bold text-[#fbbf24] hover:underline"
            >
              {activeId}
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            </button>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-400">Update</span>
            <span className="font-semibold text-slate-200">{updatedAt}</span>
          </div>
        </div>

        <div className="mt-4">
          <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-slate-200">
            <Layers className="h-3.5 w-3.5 text-slate-400" />
            <span>Rekomendasi Pola</span>
          </div>
          <ul className="space-y-1.5 text-xs text-slate-300">
            {game.pola.map((step, idx) => (
              <li
                key={step}
                className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.03] px-3 py-2"
              >
                <span className="font-semibold text-slate-400">Step {idx + 1}</span>
                <span className="font-bold text-white">{step}</span>
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          onClick={onClose}
          className={`mt-5 w-full cursor-pointer rounded-xl py-2.5 text-xs font-extrabold transition-all active:scale-[0.98] ${
            isBlue
              ? 'bg-gradient-to-b from-[#39b8ff] to-[#0f83c7] text-[#04111f] hover:brightness-105'
              : 'bg-gradient-to-b from-[#ffd147] to-[#eba30d] text-[#140e02] hover:brightness-105'
          }`}
        >
          Tutup Preview
        </button>
      </div>
    </div>
  );
}
