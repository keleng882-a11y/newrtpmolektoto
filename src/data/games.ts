export type GameTheme = 'blue' | 'gold';

export interface CatalogItem {
  id: number;
  provider: string;
  providerBadge: string;
  name: string;
  image: string;
}

export interface GameWithRtp {
  id: string;
  title: string;
  provider: string;
  providerFull: string;
  image: string;
  theme: GameTheme;
  rtp: number;
  volatility: string;
  jamGacor: string;
  pola: string[];
}

interface CompactCatalog {
  b: string;
  p: string[];
  g: [number, number, string, string][];
}

export const DEFAULT_USER_ID = 'WDPARAH17';
export const DEFAULT_UPDATE_LABEL = '24 Des, 05.58 WIB';

const PROVIDER_BADGE_MAP: Record<string, string> = {
  'Pragmatic Play': 'PRAGMATIC',
  PGSoft: 'PG SOFT',
  JILI: 'JILI',
  Megawin: 'MEGAWIN',
  'Prime Sigma': 'PRIME SIGMA',
  'ATG Games': 'ATG',
  PopOK: 'POPOK',
  AskMeSlot: 'ASKMESLOT',
  ShadyLady: 'SHADYLADY',
  Habanero: 'HABANERO',
  Spadegaming: 'SPADEGAMING',
  'NoLimit City': 'NOLIMIT',
  FastSpin: 'FASTSPIN',
  'Joker Gaming': 'JOKER',
  Microgaming: 'MICROGAMING',
  '5G Gaming': '5G GAMING',
  'Hacksaw Gaming': 'HACKSAW',
  NextSpin: 'NEXTSPIN',
  PlayStar: 'PLAYSTAR',
  'Play Tech': 'PLAYTECH',
  'Advant Play': 'ADVANTPLAY',
  CosmoPlay: 'COSMOPLAY',
  CQ9: 'CQ9',
  'Wow Gaming': 'WOW GAMING',
  Live22: 'LIVE22',
  'SBO Slot': 'SBO SLOT',
  NetEnt: 'NETENT',
  'TopTrend Gaming': 'TTG',
};

export function formatProviderBadge(provider: string): string {
  return PROVIDER_BADGE_MAP[provider] || provider.toUpperCase();
}

export const DEFAULT_GAMES: GameWithRtp[] = [
  {
    id: 'default-golden-week',
    title: 'GOLDEN WEEK',
    provider: 'PLAYSTAR',
    providerFull: 'PlayStar',
    image: '/assets/golden-week.png',
    theme: 'blue',
    rtp: 96.8,
    volatility: 'Tinggi',
    jamGacor: '05.30 - 08.15 WIB',
    pola: ['10x Manual · Turbo Off', '20x Auto · Turbo On', '15x Auto · DC Off'],
  },
  {
    id: 'default-chilli-gold',
    title: 'Chilli Gold',
    provider: 'TTG',
    providerFull: 'TopTrend Gaming',
    image: '/assets/chilli-gold.png',
    theme: 'gold',
    rtp: 94.8,
    volatility: 'Sedang - Tinggi',
    jamGacor: '05.45 - 09.00 WIB',
    pola: ['15x Auto · Turbo Off', '25x Auto · Fast Spin', '10x Manual · Bet Naik 1 Step'],
  },
];

const VOLATILITY_OPTIONS = ['Tinggi', 'Sedang - Tinggi', 'Sangat Tinggi', 'Sedang'];

const POLA_POOL = [
  '10x Manual · Turbo Off',
  '15x Auto · Turbo On',
  '20x Auto · Turbo Off',
  '25x Auto · Fast Spin',
  '30x Auto · DC On',
  '10x Manual · Bet Naik 1 Step',
  '15x Auto · DC Off',
  '50x Auto · Quick Spin',
];

const ID_MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
  'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des',
];

function getJakartaParts(date = new Date()): {
  day: number;
  monthIndex: number;
  hour: number;
  minute: number;
} {
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta',
    day: '2-digit',
    month: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  });
  const parts = formatter.formatToParts(date);
  const read = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0);
  return {
    day: read('day'),
    monthIndex: Math.max(0, Math.min(11, read('month') - 1)),
    hour: read('hour'),
    minute: read('minute'),
  };
}

export function formatWibNow(date = new Date()): string {
  const { day, monthIndex, hour, minute } = getJakartaParts(date);
  const dayStr = String(day).padStart(2, '0');
  const monthStr = ID_MONTHS[monthIndex];
  const hourStr = String(hour).padStart(2, '0');
  const minStr = String(minute).padStart(2, '0');
  return `${dayStr} ${monthStr}, ${hourStr}.${minStr} WIB`;
}

let cachedCatalogPromise: Promise<CatalogItem[]> | null = null;

export function loadGameCatalog(): Promise<CatalogItem[]> {
  if (cachedCatalogPromise) return cachedCatalogPromise;

  cachedCatalogPromise = fetch('/data/games.json')
    .then((res) => {
      if (!res.ok) throw new Error('Gagal memuat katalog game');
      return res.json() as Promise<CompactCatalog>;
    })
    .then((compact) => {
      const base = compact.b;
      const providers = compact.p;
      return compact.g.map(([id, providerIdx, name, relImg]) => {
        const provider = providers[providerIdx] || 'Unknown';
        return {
          id,
          provider,
          providerBadge: formatProviderBadge(provider),
          name,
          image: relImg.startsWith('http') ? relImg : `${base}${relImg}`,
        };
      });
    })
    .catch(() => {
      cachedCatalogPromise = null;
      return [];
    });

  return cachedCatalogPromise;
}

function buildRandomJamGacor(): string {
  const { hour: startHour } = getJakartaParts();
  const startMin = Math.floor(Math.random() * 6) * 10;
  const endHour = (startHour + 2 + Math.floor(Math.random() * 2)) % 24;
  const endMin = Math.floor(Math.random() * 6) * 10;
  return `${String(startHour).padStart(2, '0')}.${String(startMin).padStart(2, '0')} - ${String(
    endHour
  ).padStart(2, '0')}.${String(endMin).padStart(2, '0')} WIB`;
}

function pickRandomPola(): string[] {
  const pool = [...POLA_POOL];
  const chosen: string[] = [];
  for (let i = 0; i < 3; i++) {
    const idx = Math.floor(Math.random() * pool.length);
    chosen.push(pool.splice(idx, 1)[0]);
  }
  return chosen;
}

function pickRandomRtp(): number {
  // Realistic high-RTP band between 89.2% and 98.7%
  return Number((89.2 + Math.floor(Math.random() * 96) / 10).toFixed(1));
}

export function pickRandomGamePair(
  catalog: CatalogItem[],
  excludeTitles: string[] = []
): GameWithRtp[] {
  if (catalog.length < 2) {
    return DEFAULT_GAMES.map((g) => ({
      ...g,
      rtp: pickRandomRtp(),
      jamGacor: buildRandomJamGacor(),
      pola: pickRandomPola(),
    }));
  }

  const excluded = new Set(excludeTitles.map((t) => t.toLowerCase()));
  const eligible = catalog.filter((item) => !excluded.has(item.name.toLowerCase()));
  const source = eligible.length >= 2 ? eligible : catalog;

  const first = source[Math.floor(Math.random() * source.length)];

  // Prefer a second game from a different provider for better visual variety
  const differentProvider = source.filter(
    (item) => item.id !== first.id && item.provider !== first.provider
  );
  const secondPool =
    differentProvider.length > 0
      ? differentProvider
      : source.filter((item) => item.id !== first.id);
  const second = secondPool[Math.floor(Math.random() * secondPool.length)];

  // Make the blue (left) card have a slightly higher RTP more often like the reference look
  const rtpA = pickRandomRtp();
  const rtpB = pickRandomRtp();
  const [highRtp, lowRtp] = rtpA >= rtpB ? [rtpA, rtpB] : [rtpB, rtpA];

  const toCardGame = (item: CatalogItem, theme: GameTheme, rtp: number): GameWithRtp => ({
    id: `${item.id}-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    title: item.name,
    provider: item.providerBadge,
    providerFull: item.provider,
    image: item.image,
    theme,
    rtp,
    volatility: VOLATILITY_OPTIONS[Math.floor(Math.random() * VOLATILITY_OPTIONS.length)],
    jamGacor: buildRandomJamGacor(),
    pola: pickRandomPola(),
  });

  return [toCardGame(first, 'blue', highRtp), toCardGame(second, 'gold', lowRtp)];
}
