import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, Flame, LogIn, Search } from 'lucide-react';
import { FloatingBackground } from './components/FloatingBackground';
import { GameCard } from './components/GameCard';
import { PlayGameModal } from './components/Modals';
import {
  formatWibNow,
  loadGameCatalog,
  pickRandomGamePair,
  type CatalogItem,
  type GameWithRtp,
} from './data/games';

const STORAGE_KEY = 'molektoto_rtp_state_v4';
const RTP_EXTERNAL_URL = 'https://rtpmolek-gacor.vipgg.workers.dev/';
const LOGIN_EXTERNAL_URL = 'https://molektoto01a.com/';
const ID_LOCK_DURATION_MS = 20 * 60 * 1000; // 20 menit
const ID_DISPLAY_TIMEOUT_MS = 60 * 1000; // 1 menit otomatis hilang

interface CachedIdEntry {
  displayId?: string;
  games: GameWithRtp[];
  updatedAt: string;
  generatedAt: number;
}

interface StoredState {
  entries: Record<string, CachedIdEntry>;
}

function loadStoredEntries(): Record<string, CachedIdEntry> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};

    const parsed = JSON.parse(raw) as Partial<StoredState>;
    const entries: Record<string, CachedIdEntry> = {};

    if (parsed.entries && typeof parsed.entries === 'object') {
      for (const [key, value] of Object.entries(parsed.entries)) {
        if (
          value &&
          typeof value === 'object' &&
          Array.isArray(value.games) &&
          value.games.length === 2 &&
          typeof value.updatedAt === 'string' &&
          typeof value.generatedAt === 'number'
        ) {
          entries[key.toLowerCase()] = {
            displayId: typeof value.displayId === 'string' ? value.displayId : key,
            games: value.games as GameWithRtp[],
            updatedAt: value.updatedAt,
            generatedAt: value.generatedAt,
          };
        }
      }
    }

    return entries;
  } catch {
    return {};
  }
}

export default function App() {
  const initialEntries = useMemo(() => loadStoredEntries(), []);
  // Always start empty on every page load/refresh until the user searches an ID
  const [activeId, setActiveId] = useState<string | null>(null);
  const [inputId, setInputId] = useState('');
  const [lastSearchedAt, setLastSearchedAt] = useState<number | undefined>(undefined);
  const [entries, setEntries] = useState<Record<string, CachedIdEntry>>(initialEntries);
  const [catalog, setCatalog] = useState<CatalogItem[]>([]);
  const [isSwapping, setIsSwapping] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);
  const [defaultWibTime] = useState(() => formatWibNow());

  const [selectedGame, setSelectedGame] = useState<GameWithRtp | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const swapTimerRef = useRef<number | null>(null);
  const hideIdTimerRef = useRef<number | null>(null);

  const currentEntry = activeId ? entries[activeId.toLowerCase()] : undefined;
  const games = currentEntry?.games ?? [];
  const updatedAt = currentEntry?.updatedAt ?? defaultWibTime;

  useEffect(() => {
    let active = true;
    loadGameCatalog().then((items) => {
      if (active && items.length > 0) {
        setCatalog(items);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    return () => {
      if (swapTimerRef.current !== null) window.clearTimeout(swapTimerRef.current);
      if (hideIdTimerRef.current !== null) window.clearTimeout(hideIdTimerRef.current);
    };
  }, []);

  // Automatically clear input, hide ID Aktif, and clear displayed games 1 minute after a search
  useEffect(() => {
    if (hideIdTimerRef.current !== null) {
      window.clearTimeout(hideIdTimerRef.current);
      hideIdTimerRef.current = null;
    }
    if (!activeId || !lastSearchedAt) return;

    const clearView = () => {
      setInputId((curr) => (curr.trim().toLowerCase() === activeId.toLowerCase() ? '' : curr));
      setActiveId(null);
      setLastSearchedAt(undefined);
      setSelectedGame(null);
    };

    const remaining = ID_DISPLAY_TIMEOUT_MS - (Date.now() - lastSearchedAt);
    if (remaining <= 0) {
      clearView();
      return;
    }

    hideIdTimerRef.current = window.setTimeout(clearView, remaining);

    return () => {
      if (hideIdTimerRef.current !== null) {
        window.clearTimeout(hideIdTimerRef.current);
        hideIdTimerRef.current = null;
      }
    };
  }, [activeId, lastSearchedAt]);

  useEffect(() => {
    try {
      const payload: StoredState = { entries };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [entries]);

  const applyUserId = async (rawId: string) => {
    const cleaned = rawId.trim();
    if (!cleaned) {
      inputRef.current?.focus();
      return;
    }

    const cacheKey = cleaned.toLowerCase();
    const currentTime = Date.now();
    setActiveId(cleaned);
    setInputId(cleaned);
    setLastSearchedAt(currentTime);

    const existing = entries[cacheKey];
    if (existing && currentTime - existing.generatedAt < ID_LOCK_DURATION_MS) {
      return;
    }

    setIsSwapping(true);

    const sourceCatalog = catalog.length >= 2 ? catalog : await loadGameCatalog();
    if (sourceCatalog.length >= 2 && catalog.length === 0) {
      setCatalog(sourceCatalog);
    }

    const excludeTitles = existing ? existing.games.map((g) => g.title) : [];

    if (swapTimerRef.current !== null) {
      window.clearTimeout(swapTimerRef.current);
    }

    swapTimerRef.current = window.setTimeout(() => {
      const freshTime = Date.now();
      const nextGames = pickRandomGamePair(sourceCatalog, excludeTitles);
      const nextUpdatedAt = formatWibNow(new Date(freshTime));

      setEntries((prev) => ({
        ...prev,
        [cacheKey]: {
          displayId: cleaned,
          games: nextGames,
          updatedAt: nextUpdatedAt,
          generatedAt: freshTime,
        },
      }));
      setIsSwapping(false);
    }, 140);
  };

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    void applyUserId(inputId);
  };

  return (
    <div className="relative flex min-h-dvh flex-col overflow-x-hidden bg-[radial-gradient(circle_at_50%_0%,#163873_0%,#0c1f42_45%,#081630_100%)] text-slate-100 selection:bg-sky-400/35 selection:text-white">
      {/* Top Navbar */}
      <header className="relative z-20 border-b border-[#2563c9]/70 bg-[#0c1e40]/92 shadow-[0_6px_28px_rgba(4,12,32,0.42)] backdrop-blur-md">
        <div className="mx-auto flex h-[62px] w-full max-w-[1220px] items-center justify-between gap-2.5 px-3.5 sm:h-[64px] sm:gap-4 sm:px-6">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex shrink-0 items-center whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
            aria-label="MOLEKTOTO Beranda"
          >
            {logoFailed ? (
              <span className="text-lg font-black tracking-tight sm:text-xl">
                <span className="text-[#0ea5e9]">MOLEK</span>
                <span className="text-[#f59e0b]">TOTO</span>
              </span>
            ) : (
              <img
                src="/assets/molektoto-logo.png"
                alt="MOLEKTOTO"
                onError={() => setLogoFailed(true)}
                className="h-[28px] w-auto object-contain select-none sm:h-[38px]"
              />
            )}
          </a>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            {/* Luxury Emerald RTP Link Button */}
            <a
              href={RTP_EXTERNAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex cursor-pointer items-center gap-1 overflow-hidden whitespace-nowrap rounded-xl border border-emerald-400/75 bg-gradient-to-b from-[#0d3b2b]/95 via-[#09281e]/95 to-[#061c15]/95 px-3 py-2 text-[11.5px] font-extrabold tracking-[0.02em] text-emerald-300 shadow-[inset_0_1px_0_rgba(167,243,208,0.35),0_0_20px_rgba(16,185,129,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-300 hover:text-emerald-200 hover:shadow-[inset_0_1px_0_rgba(209,250,229,0.5),0_0_28px_rgba(52,211,153,0.45)] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 sm:gap-1.5 sm:px-5 sm:text-[13px]"
            >
              <span
                aria-hidden="true"
                className="animate-btn-sheen pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-emerald-200/35 to-transparent"
              />
              <Flame className="h-3.5 w-3.5 text-emerald-300 drop-shadow-[0_0_6px_rgba(52,211,153,0.85)]" />
              <span>RTP</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-80 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            {/* Luxury Metallic Gold Login Link Button */}
            <a
              href={LOGIN_EXTERNAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex cursor-pointer items-center gap-1 overflow-hidden whitespace-nowrap rounded-xl border border-[#ffe88a]/80 bg-gradient-to-b from-[#ffe680] via-[#f7b924] to-[#c98406] px-3.5 py-2 text-[11.5px] font-extrabold tracking-[0.015em] text-[#140d01] shadow-[inset_0_1px_0_rgba(255,255,255,0.7),inset_0_-2px_4px_rgba(146,64,14,0.35),0_0_26px_rgba(251,191,36,0.42)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.85),inset_0_-2px_4px_rgba(146,64,14,0.3),0_0_34px_rgba(251,191,36,0.58)] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 sm:gap-1.5 sm:px-5 sm:text-[13px]"
            >
              <span
                aria-hidden="true"
                className="animate-btn-sheen pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-white/60 to-transparent"
                style={{ animationDelay: '1.6s' }}
              />
              <LogIn className="h-3.5 w-3.5 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-0.5" />
              <span>Login</span>
            </a>
          </div>
        </div>
      </header>

      {/* Username / ID Search Panel */}
      <section className="relative z-20 mx-auto w-full max-w-[1220px] px-4 pt-4 sm:px-6">
        <div className="relative rounded-[18px] border border-[#3472cc]/75 bg-gradient-to-b from-[#142e5c]/92 via-[#0f234a]/92 to-[#0b1b3b]/95 p-4.5 shadow-[inset_0_1px_0_rgba(186,230,253,0.34),inset_0_-1px_0_rgba(56,189,248,0.16),0_18px_46px_rgba(2,10,30,0.46),0_0_32px_rgba(37,99,235,0.2)] backdrop-blur-md sm:px-6 sm:py-5">
          {/* Glowing electric blue top & subtle bottom border accents */}
          <span
            aria-hidden="true"
            className="panel-top-glow pointer-events-none absolute -top-px left-6 right-6 h-[2.5px] rounded-full opacity-100"
          />
          <span
            aria-hidden="true"
            className="panel-top-glow pointer-events-none absolute -bottom-px left-14 right-14 h-[1.5px] rounded-full opacity-55"
          />

          <form onSubmit={handleSearchSubmit}>
            <label
              htmlFor="username-id-input"
              className="mb-2 block text-[13px] font-bold text-white"
            >
              Username / ID
            </label>

            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-stretch">
              <input
                ref={inputRef}
                id="username-id-input"
                type="text"
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                value={inputId}
                onChange={(e) => setInputId(e.target.value)}
                placeholder="Masukkan Username / ID"
                maxLength={32}
                className="min-h-[46px] flex-1 rounded-[12px] border border-[#2d5da8]/80 bg-[#091732]/95 px-4 text-[14px] font-extrabold tracking-[0.015em] text-white shadow-[inset_0_2px_6px_rgba(0,0,0,0.35)] placeholder:font-medium placeholder:text-sky-200/45 transition-all focus:border-[#5cd0ff] focus:shadow-[inset_0_2px_6px_rgba(0,0,0,0.35),0_0_18px_rgba(56,189,248,0.28)] focus:outline-none"
              />

              <button
                type="submit"
                className="group relative inline-flex min-h-[46px] shrink-0 cursor-pointer items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-[12px] border border-[#fef08a]/75 bg-gradient-to-b from-[#ffe47a] via-[#f9be2b] to-[#d98e06] px-6 text-[13px] font-extrabold text-[#140d01] shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_0_28px_rgba(251,191,36,0.42)] transition-all hover:-translate-y-0.5 hover:brightness-105 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_0_36px_rgba(251,191,36,0.58)] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
              >
                <span
                  aria-hidden="true"
                  className="animate-btn-sheen pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-white/55 to-transparent"
                  style={{ animationDelay: '0.8s' }}
                />
                <Search className="h-4 w-4 stroke-[2.5]" />
                <span>Cari ID</span>
              </button>
            </div>
          </form>

          <div className="mt-3.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] sm:text-[12.5px]">
            {activeId && (
              <>
                <span className="text-sky-200/75">
                  ID Aktif:{' '}
                  <strong className="font-extrabold tracking-[0.01em] text-[#ffd24d]">
                    {activeId}
                  </strong>
                </span>
                <span aria-hidden="true" className="text-sky-400/40">
                  ·
                </span>
              </>
            )}
            <span className="text-sky-200/75">
              Update: <strong className="font-bold text-white">{updatedAt}</strong>
            </span>
          </div>
        </div>
      </section>

      {/* Centerpiece Cards Area with Floating Scatter/Orb/Fish/Ship/Shark Backdrop */}
      <main className="relative flex flex-1 flex-col items-center justify-center px-4 py-12 sm:px-6 sm:py-16">
        <FloatingBackground />

        {games.length > 0 ? (
          <div className="relative z-10 grid w-full max-w-[706px] min-w-0 grid-cols-1 place-items-center gap-7 sm:grid-cols-2 sm:gap-9">
            {games.map((game, idx) => (
              <GameCard
                key={idx}
                game={game}
                isSwapping={isSwapping}
                onPlay={(item) => setSelectedGame(item)}
              />
            ))}
          </div>
        ) : (
          <div className="relative z-10 w-full max-w-[460px] rounded-[20px] border border-[#3472cc]/70 bg-gradient-to-b from-[#142e5c]/88 via-[#0f234a]/88 to-[#0b1b3b]/92 px-6 py-8 text-center shadow-[inset_0_1px_0_rgba(186,230,253,0.32),0_20px_50px_rgba(2,10,30,0.48),0_0_34px_rgba(37,99,235,0.22)] backdrop-blur-md sm:px-8 sm:py-9">
            <span
              aria-hidden="true"
              className="panel-top-glow pointer-events-none absolute -top-px left-10 right-10 h-[2px] rounded-full"
            />

            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#ffe88a]/45 bg-gradient-to-b from-[#1e407a]/90 to-[#0d2044]/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_0_24px_rgba(251,191,36,0.24)]">
              <Search className="h-6 w-6 text-[#ffd24d] drop-shadow-[0_0_8px_rgba(251,191,36,0.65)]" />
            </div>

            <h1 className="text-[19px] font-extrabold tracking-[-0.01em] text-white sm:text-[21px]">
              Cek Rekomendasi <span className="text-[#ffd24d]">Game RTP</span>
            </h1>

            <p className="mx-auto mt-2.5 max-w-[340px] text-[13.5px] leading-relaxed text-sky-100/80 sm:text-[14px]">
              Masukkan <strong className="font-bold text-white">Username / ID</strong> kamu di atas lalu tekan{' '}
              <strong className="font-bold text-[#ffd24d]">Cari ID</strong> untuk menampilkan 2 game pilihan.
            </p>

            <button
              type="button"
              onClick={() => {
                inputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                inputRef.current?.focus();
              }}
              className="group relative mt-6 inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-xl border border-[#fef08a]/75 bg-gradient-to-b from-[#ffe47a] via-[#f9be2b] to-[#d98e06] px-6 py-2.5 text-[13px] font-extrabold text-[#140d01] shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_0_24px_rgba(251,191,36,0.36)] transition-all hover:-translate-y-0.5 hover:brightness-105 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_0_32px_rgba(251,191,36,0.52)] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
            >
              <span
                aria-hidden="true"
                className="animate-btn-sheen pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-white/55 to-transparent"
              />
              <Search className="h-4 w-4 stroke-[2.5]" />
              <span>Masukkan ID Sekarang</span>
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-20 border-t border-[#1e52a3]/70 bg-[#0b1c3b]/92 backdrop-blur-md">
        <div className="mx-auto flex h-[54px] w-full max-w-[1220px] items-center justify-between gap-4 px-4 text-[12px] sm:px-6">
          <p className="flex items-center gap-1.5 text-slate-400 whitespace-nowrap">
            <span>© 2026</span>
            <span className="font-black tracking-tight">
              <span className="text-[#0ea5e9]">MOLEK</span>
              <span className="text-[#f59e0b]">TOTO</span>
            </span>
          </p>

          <a
            href={RTP_EXTERNAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-emerald-500/35 bg-emerald-950/35 px-3 py-1 font-extrabold text-[#4ade80] shadow-[0_0_16px_rgba(16,185,129,0.16)] transition-all hover:border-emerald-400/70 hover:bg-emerald-900/40 hover:text-emerald-200 hover:shadow-[0_0_22px_rgba(52,211,153,0.3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
          >
            <span>RTP Molektoto</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </footer>

      {/* Interactive Modals */}
      <PlayGameModal
        game={selectedGame}
        activeId={activeId ?? ''}
        updatedAt={updatedAt}
        onClose={() => setSelectedGame(null)}
      />
    </div>
  );
}
