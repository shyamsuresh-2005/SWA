import {useEffect, useMemo, useState} from 'react';
import {
  Check,
  ExternalLink,
  MapPin,
  Pause,
  Play,
  Plus,
  Trash2,
  Volume2,
} from 'lucide-react';
import {LetterData} from '../types/letter';
import {MelodyPreset} from '../audio/musicBox';
import {FiligreeCorner} from './FiligreeCorner';

/* ---------- 05. Our Date ---------- */
export function DateMoment({letter}: {letter: LetterData}) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const stats = useMemo(() => {
    const startDate = new Date(`${letter.anniversaryDate}T00:00:00`);
    const nowDate = new Date(now);
    const isBirthdayToday =
      nowDate.getMonth() === startDate.getMonth() &&
      nowDate.getDate() === startDate.getDate();

    // Next birthday target
    let nextBday = new Date(
      nowDate.getFullYear(),
      startDate.getMonth(),
      startDate.getDate()
    );
    if (nextBday.getTime() <= now) {
      nextBday = new Date(
        nowDate.getFullYear() + 1,
        startDate.getMonth(),
        startDate.getDate()
      );
    }

    const diffMs = Math.max(0, nextBday.getTime() - now);
    const totalSeconds = Math.floor(diffMs / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const nextBdayLabel = nextBday.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });

    const formattedDay = startDate.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
    });

    return {
      isBirthdayToday,
      days,
      hours,
      minutes,
      seconds,
      nextBdayLabel,
      formattedDay,
    };
  }, [letter.anniversaryDate, now]);

  const cells = [
    {value: stats.days, label: stats.days === 1 ? 'Day' : 'Days'},
    {value: String(stats.hours).padStart(2, '0'), label: 'Hours'},
    {value: String(stats.minutes).padStart(2, '0'), label: 'Minutes'},
    {value: String(stats.seconds).padStart(2, '0'), label: 'Seconds'},
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="paper-surface border border-[var(--hairline)] rounded-[4px] px-6 sm:px-12 py-12 sm:py-16 text-center relative">
        <FiligreeCorner position="tl" />
        <FiligreeCorner position="tr" />
        <FiligreeCorner position="bl" />
        <FiligreeCorner position="br" />

        <p className="text-xs text-[var(--gold)] tracking-wider mb-2">
          {stats.formattedDay} · {letter.anniversaryLabel}
        </p>

        <h2 className="font-display italic text-3xl sm:text-4xl font-medium text-[var(--ink)] mb-8">
          {stats.isBirthdayToday
            ? `Today is your day, ${letter.recipient} ✨`
            : `Counting down to ${letter.recipient}'s next birthday`}
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-4 my-8 max-w-2xl mx-auto">
          {cells.map((c) => (
            <div key={c.label} className="flex flex-col items-center">
              <span className="font-display text-5xl sm:text-6xl font-medium tabular-nums text-[var(--ink)] leading-none">
                {c.value}
              </span>
              <span className="mt-2 text-xs text-[var(--ink-subtle)]">
                {c.label}
              </span>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-[var(--hairline)] grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          <div>
            <p className="font-display text-2xl sm:text-3xl font-medium tabular-nums text-[var(--ink)]">
              365 days
            </p>
            <p className="text-xs text-[var(--ink-subtle)] mt-1">
              Of fresh mornings ahead
            </p>
          </div>
          <div>
            <p className="font-display text-2xl sm:text-3xl font-medium tabular-nums text-[var(--ink)]">
              ∞ smiles
            </p>
            <p className="text-xs text-[var(--ink-subtle)] mt-1">
              Wished for your year
            </p>
          </div>
          <div>
            <p className="font-display text-2xl sm:text-3xl font-medium tabular-nums text-[var(--accent)]">
              {stats.nextBdayLabel}
            </p>
            <p className="text-xs text-[var(--ink-subtle)] mt-1">
              Next celebration date
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- 06. Our Places ---------- */
// Simple equirectangular projection into a 800x400 archival map frame
function projectCoord(lat: number, lng: number): {x: number; y: number} {
  const x = ((lng + 180) / 360) * 800;
  const y = ((90 - lat) / 180) * 400;
  return {x, y};
}

export function PlacesMoment({letter}: {letter: LetterData}) {
  const [activeId, setActiveId] = useState<string>(letter.places[0]?.id ?? '');
  const activePlace =
    letter.places.find((p) => p.id === activeId) ?? letter.places[0];

  return (
    <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8 items-stretch">
      {/* Illustrated Archival Coordinate Graticule */}
      <div className="lg:col-span-3 paper-surface border border-[var(--hairline)] rounded-[4px] p-5 sm:p-7 flex flex-col justify-between">
        <div className="flex items-center justify-between text-xs text-[var(--ink-subtle)] mb-4">
          <span>Horizons & heights ahead</span>
          <span className="tabular-nums">{letter.places.length} pinned coordinates</span>
        </div>

        <div className="relative w-full aspect-[2/1] overflow-hidden rounded-[2px] border border-[var(--hairline)] bg-[var(--canvas)]">
          <svg
            viewBox="0 0 800 400"
            className="w-full h-full"
            role="img"
            aria-label="World coordinate map showing pinned meaningful places"
          >
            {/* Graticule grid */}
            {[100, 200, 300, 400, 500, 600, 700].map((x) => (
              <line
                key={`v-${x}`}
                x1={x}
                y1={0}
                x2={x}
                y2={400}
                stroke="var(--hairline)"
                strokeWidth="0.8"
              />
            ))}
            {[80, 160, 200, 240, 320].map((y) => (
              <line
                key={`h-${y}`}
                x1={0}
                y1={y}
                x2={800}
                y2={y}
                stroke="var(--hairline)"
                strokeWidth="0.8"
                strokeDasharray={y === 200 ? '4 4' : undefined}
              />
            ))}

            {/* Subtle stylized continent silhouettes */}
            <g fill="var(--gold)" fillOpacity="0.14" stroke="var(--gold)" strokeOpacity="0.28" strokeWidth="0.7">
              {/* North America */}
              <path d="M90,70 L210,60 L250,115 L220,165 L195,195 L165,180 L125,140 Z" />
              {/* South America */}
              <path d="M210,215 L265,225 L285,285 L245,350 L215,310 Z" />
              {/* Europe */}
              <path d="M375,75 L465,68 L485,120 L435,140 L375,132 Z" />
              {/* Africa */}
              <path d="M385,155 L465,152 L505,215 L470,305 L425,295 L395,225 Z" />
              {/* Asia */}
              <path d="M475,72 L665,78 L695,165 L615,210 L535,190 L485,140 Z" />
              {/* Australia */}
              <path d="M625,265 L710,260 L725,315 L650,322 Z" />
            </g>

            {/* Connecting delicate journey arc */}
            {letter.places.length > 1 && (
              <path
                d={letter.places
                  .map((p, i) => {
                    const {x, y} = projectCoord(p.lat, p.lng);
                    return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                  })
                  .join(' ')}
                fill="none"
                stroke="var(--accent)"
                strokeOpacity="0.4"
                strokeWidth="1.2"
                strokeDasharray="3 4"
              />
            )}

            {/* Pins */}
            {letter.places.map((p, idx) => {
              const {x, y} = projectCoord(p.lat, p.lng);
              const isSelected = activePlace?.id === p.id;
              return (
                <g
                  key={p.id}
                  transform={`translate(${x}, ${y})`}
                  onClick={() => setActiveId(p.id)}
                  className="cursor-pointer"
                >
                  {isSelected && (
                    <circle
                      r="14"
                      fill="var(--accent)"
                      fillOpacity="0.2"
                    />
                  )}
                  <circle
                    r={isSelected ? 6.5 : 4.5}
                    fill={isSelected ? 'var(--accent)' : 'var(--paper)'}
                    stroke="var(--accent)"
                    strokeWidth="2"
                  />
                  <text
                    y={-12}
                    textAnchor="middle"
                    fontSize="11"
                    fontFamily="var(--font-sans)"
                    fill="var(--ink)"
                    fontWeight={isSelected ? 600 : 400}
                  >
                    {idx + 1}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {activePlace && (
          <div className="mt-6 pt-5 border-t border-[var(--hairline)]">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ink-subtle)] tabular-nums mb-1">
              <span>{activePlace.city}</span>
              <span aria-hidden="true">·</span>
              <span>{activePlace.coordinates}</span>
              <span aria-hidden="true">·</span>
              <span>{activePlace.date}</span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-medium text-[var(--ink)]">
              {activePlace.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
              {activePlace.note}
            </p>
          </div>
        )}
      </div>

      {/* Places list */}
      <div className="lg:col-span-2 flex flex-col gap-3">
        {letter.places.map((p, idx) => {
          const active = activePlace?.id === p.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setActiveId(p.id)}
              className={`text-left p-5 rounded-[4px] border transition-colors cursor-pointer ${
                active
                  ? 'paper-surface border-[var(--accent)]'
                  : 'border-[var(--hairline)] hover:border-[var(--gold-soft)] bg-transparent'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-xs tabular-nums text-[var(--gold)]">
                    0{idx + 1} · {p.city}
                  </span>
                  <h4 className="font-display text-xl font-medium text-[var(--ink)] mt-0.5">
                    {p.name}
                  </h4>
                  <p className="text-xs tabular-nums text-[var(--ink-subtle)] mt-1">
                    {p.coordinates}
                  </p>
                </div>
                <MapPin
                  className={`w-4 h-4 shrink-0 mt-1 ${
                    active ? 'text-[var(--accent)]' : 'text-[var(--ink-subtle)]'
                  }`}
                  aria-hidden="true"
                />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- 07. Our Dreams ---------- */
interface DreamsMomentProps {
  letter: LetterData;
  onToggleDream: (id: string) => void;
  onAddDream: (title: string, season: string) => void;
  onRemoveDream: (id: string) => void;
}

export function DreamsMoment({
  letter,
  onToggleDream,
  onAddDream,
  onRemoveDream,
}: DreamsMomentProps) {
  const [title, setTitle] = useState('');
  const [season, setSeason] = useState('Someday soon');

  const doneCount = letter.dreams.filter((d) => d.completed).length;

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddDream(title.trim(), season.trim() || 'Someday');
    setTitle('');
  };

  return (
    <div className="max-w-3xl mx-auto paper-surface border border-[var(--hairline)] rounded-[4px] px-7 sm:px-12 py-10 sm:py-14 relative">
      <FiligreeCorner position="tl" />
      <FiligreeCorner position="tr" />

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-subtle)] tabular-nums mb-8">
        <span>
          {doneCount} of {letter.dreams.length} wishes fulfilled
        </span>
        <span>Tap any dream to check it off</span>
      </div>

      <ul className="divide-y divide-[var(--hairline)]">
        {letter.dreams.map((dream) => (
          <li
            key={dream.id}
            className="py-4 flex items-start justify-between gap-4 group"
          >
            <button
              type="button"
              onClick={() => onToggleDream(dream.id)}
              className="flex items-start gap-4 text-left flex-1 cursor-pointer"
            >
              <span
                className="mt-1 w-5 h-5 rounded-full border flex items-center justify-center shrink-0 transition-colors"
                style={{
                  borderColor: dream.completed
                    ? 'var(--accent)'
                    : 'var(--hairline-strong)',
                  backgroundColor: dream.completed
                    ? 'var(--accent)'
                    : 'transparent',
                }}
              >
                {dream.completed && (
                  <Check className="w-3 h-3 text-[#FAF6F2]" strokeWidth={2.5} />
                )}
              </span>
              <div>
                <p
                  className={`font-display text-xl sm:text-2xl leading-snug transition-colors ${
                    dream.completed
                      ? 'line-through text-[var(--ink-subtle)]'
                      : 'text-[var(--ink)]'
                  }`}
                >
                  {dream.title}
                </p>
                <p className="text-xs text-[var(--ink-subtle)] mt-1">
                  {dream.season}
                  {dream.completed ? ' · Lived together' : ''}
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onRemoveDream(dream.id)}
              aria-label={`Remove dream: ${dream.title}`}
              className="p-2 text-[var(--ink-subtle)] hover:text-[var(--accent)] opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </li>
        ))}
      </ul>

      <form
        onSubmit={handleAdd}
        className="mt-8 pt-6 border-t border-[var(--hairline)] flex flex-col sm:flex-row gap-3"
      >
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Add another dream for us…"
          className="flex-1 px-4 py-2.5 text-sm bg-transparent border border-[var(--hairline-strong)] rounded-full text-[var(--ink)]"
        />
        <input
          type="text"
          value={season}
          onChange={(e) => setSeason(e.target.value)}
          placeholder="When"
          className="sm:w-36 px-4 py-2.5 text-sm bg-transparent border border-[var(--hairline-strong)] rounded-full text-[var(--ink)]"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-medium cursor-pointer whitespace-nowrap shrink-0"
          style={{backgroundColor: 'var(--accent)', color: '#FAF6F2'}}
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add</span>
        </button>
      </form>
    </div>
  );
}

/* ---------- 08. Our Song ---------- */
interface SongMomentProps {
  letter: LetterData;
  isPlaying: boolean;
  progress: number;
  volume: number;
  onTogglePlay: () => void;
  onChangeVolume: (v: number) => void;
  onChangeMelody: (m: MelodyPreset) => void;
}

const MELODIES: {id: MelodyPreset; label: string}[] = [
  {id: 'birthday', label: 'Happy Birthday'},
  {id: 'nocturne', label: 'Nocturne'},
  {id: 'waltz', label: 'Morning Waltz'},
  {id: 'lullaby', label: 'Rain Lullaby'},
];

export function SongMoment({
  letter,
  isPlaying,
  progress,
  volume,
  onTogglePlay,
  onChangeVolume,
  onChangeMelody,
}: SongMomentProps) {
  return (
    <div className="max-w-3xl mx-auto paper-surface border border-[var(--hairline)] rounded-[4px] px-7 sm:px-14 py-12 sm:py-16 relative">
      <FiligreeCorner position="tl" />
      <FiligreeCorner position="tr" />
      <FiligreeCorner position="bl" />
      <FiligreeCorner position="br" />

      <div className="flex flex-col md:flex-row items-center gap-10">
        {/* Spinning vinyl disc */}
        <div className="relative w-48 h-48 sm:w-56 sm:h-56 shrink-0">
          <div
            className={`w-full h-full rounded-full relative flex items-center justify-center shadow-[0_18px_38px_-14px_rgba(0,0,0,0.45)] ${
              isPlaying ? 'record-spin' : 'record-spin-paused'
            }`}
            style={{
              background:
                'repeating-radial-gradient(circle at center, #181615 0px, #181615 3px, #252220 4px, #181615 6px)',
            }}
          >
            {/* Subtle vinyl sheen */}
            <div
              className="absolute inset-0 rounded-full pointer-events-none"
              style={{
                background:
                  'conic-gradient(from 40deg, transparent 0deg, rgba(255,255,255,0.08) 45deg, transparent 90deg, transparent 180deg, rgba(255,255,255,0.06) 225deg, transparent 270deg)',
              }}
            />
            {/* Center label */}
            <div
              className="w-20 h-20 rounded-full flex flex-col items-center justify-center text-center border border-[#FAF3E8]/35"
              style={{
                background:
                  'radial-gradient(circle at 35% 30%, var(--seal-light) 0%, var(--accent) 65%, var(--seal-dark) 100%)',
              }}
            >
              <span className="font-display font-semibold text-sm tracking-wider text-[#FAF3E8]">
                {letter.sealMonogram}
              </span>
              <span className="w-2 h-2 rounded-full bg-[#161210] mt-1" />
            </div>
          </div>
        </div>

        {/* Song details & playback controls */}
        <div className="flex-1 text-center md:text-left w-full">
          <p className="text-xs text-[var(--ink-subtle)] mb-1">
            Now scoring this letter
          </p>
          <h3 className="font-display text-3xl sm:text-4xl font-medium text-[var(--ink)]">
            {letter.songTitle}
          </h3>
          <p className="text-sm text-[var(--ink-muted)] mt-1">
            {letter.songArtist}
          </p>

          {/* Progress hairline */}
          <div className="mt-6 h-[2px] w-full bg-[var(--hairline-strong)] rounded-full overflow-hidden">
            <div
              className="h-full transition-all duration-150"
              style={{
                width: `${Math.round(progress * 100)}%`,
                backgroundColor: 'var(--accent)',
              }}
            />
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center md:justify-start gap-4">
            <button
              type="button"
              onClick={onTogglePlay}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium cursor-pointer whitespace-nowrap"
              style={{backgroundColor: 'var(--accent)', color: '#FAF6F2'}}
            >
              {isPlaying ? (
                <>
                  <Pause className="w-4 h-4" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  <span>Play melody</span>
                </>
              )}
            </button>

            <label className="inline-flex items-center gap-2 text-xs text-[var(--ink-subtle)]">
              <Volume2 className="w-3.5 h-3.5" />
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={(e) => onChangeVolume(parseFloat(e.target.value))}
                aria-label="Music box volume"
                className="w-20 accent-[var(--accent)] cursor-pointer"
              />
            </label>
          </div>

          {/* Built-in melody switcher */}
          <div className="mt-6 flex flex-wrap items-center justify-center md:justify-start gap-1.5">
            {MELODIES.map((m) => {
              const active = letter.songMelody === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => onChangeMelody(m.id)}
                  className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--ink)]'
                      : 'border-[var(--hairline)] text-[var(--ink-subtle)] hover:text-[var(--ink)]'
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {letter.songLyricSnippet && (
        <blockquote className="mt-10 py-6 border-y border-[var(--hairline)] text-center font-display italic text-xl sm:text-2xl leading-relaxed text-[var(--ink)]">
          {letter.songLyricSnippet}
        </blockquote>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--ink-subtle)]">
        <p className="max-w-md">{letter.songDedication}</p>
        {letter.songUrl && (
          <a
            href={letter.songUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-[var(--accent)] hover:underline whitespace-nowrap"
          >
            <span>Open linked track</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </div>
  );
}
