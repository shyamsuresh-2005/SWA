import {useState} from 'react';
import {Sun, Moon, SlidersHorizontal, ArrowRight} from 'lucide-react';
import {
  BACKDROP_IMAGES,
  FLOWER_PALETTES,
  FlowerThemeId,
  LetterData,
  LightingMode,
} from '../types/letter';
import {FiligreeCorner} from './FiligreeCorner';

interface EnvelopeCoverProps {
  letter: LetterData;
  onOpen: () => void;
  onChangeFlower: (flower: FlowerThemeId) => void;
  onChangeLighting: (lighting: LightingMode) => void;
  onOpenCustomizer: () => void;
}

const FLOWER_ORDER: FlowerThemeId[] = [
  'roses',
  'peonies',
  'sunflowers',
  'lavender',
  'sakura',
];

export function EnvelopeCover({
  letter,
  onOpen,
  onChangeFlower,
  onChangeLighting,
  onOpenCustomizer,
}: EnvelopeCoverProps) {
  const [opening, setOpening] = useState(false);
  const [backdropFailed, setBackdropFailed] = useState(false);

  const palette = FLOWER_PALETTES[letter.flower];
  const isNight = letter.lighting === 'night';
  const backdropSrc =
    letter.flower === 'roses' && isNight
      ? BACKDROP_IMAGES.roses
      : isNight && letter.flower !== 'peonies'
        ? BACKDROP_IMAGES.roses
        : BACKDROP_IMAGES.peonies;

  const handleBreakSeal = () => {
    if (opening) return;
    setOpening(true);
    window.setTimeout(() => {
      onOpen();
    }, 980);
  };

  return (
    <div
      className={`relative min-h-screen w-full overflow-hidden flex flex-col justify-between transition-colors duration-500 ${
        isNight ? 'text-[#F3ECE2]' : 'text-[#221E1B]'
      }`}
    >
      {/* Full-bleed botanical table photograph */}
      {!backdropFailed ? (
        <img
          src={backdropSrc}
          alt={`${palette.label} arranged on a ${
            isNight ? 'dark walnut table by candlelight' : 'sunlit flax linen cloth'
          }`}
          referrerPolicy="no-referrer"
          onError={() => setBackdropFailed(true)}
          className="fixed inset-0 w-full h-full object-cover transition-all duration-700"
          style={{
            filter: `${palette.backdropFilter} ${
              isNight ? 'brightness(0.72) contrast(1.06)' : 'brightness(0.98)'
            }`,
          }}
        />
      ) : (
        <div
          className="fixed inset-0"
          style={{
            background: isNight
              ? 'radial-gradient(circle at 30% 20%, #3b2820 0%, #181311 70%)'
              : 'radial-gradient(circle at 30% 20%, #fcfaf5 0%, #e9e2d6 100%)',
          }}
        />
      )}

      {/* Atmospheric vignette overlay */}
      <div
        className={`fixed inset-0 pointer-events-none transition-opacity duration-700 ${
          isNight ? 'candle-vignette candle-breath' : 'linen-vignette'
        }`}
      />

      {/* Minimal top utility bar */}
      <header className="relative z-20 w-full px-6 md:px-10 py-5 flex items-center justify-between gap-8">
        <span className="font-display text-2xl font-semibold tracking-tight whitespace-nowrap shrink-0">
          2luv
        </span>

        <div className="flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={() => onChangeLighting(isNight ? 'day' : 'night')}
            aria-label={isNight ? 'Switch to daylight linen table' : 'Switch to candlelit walnut table'}
            className={`inline-flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isNight
                ? 'bg-black/35 hover:bg-black/55 text-[#F3ECE2] border border-[#D2B278]/30'
                : 'bg-white/70 hover:bg-white/90 text-[#221E1B] border border-[#221E1B]/15'
            }`}
          >
            {isNight ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{isNight ? 'Day Linen' : 'Night Walnut'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenCustomizer}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isNight
                ? 'bg-[#F3ECE2] text-[#1F1A17] hover:bg-white'
                : 'bg-[#221E1B] text-[#FAF7F2] hover:bg-[#38312C]'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Customize</span>
          </button>
        </div>
      </header>

      {/* Center focal anchor: The Sealed Envelope */}
      <main className="relative z-20 flex-1 flex flex-col items-center justify-center px-6 py-8">
        <div className="text-center mb-8 max-w-lg">
          <p
            className={`text-xs tracking-widest mb-2 ${
              isNight ? 'text-[#E3D3BA]' : 'text-[#544A42]'
            }`}
          >
            A birthday letter for {letter.recipient} · {letter.writtenDate}
          </p>
          <h1
            className="font-display font-medium leading-tight tracking-tight"
            style={{
              fontSize: 'clamp(2.15rem, 4.4vw, 3.6rem)',
              textWrap: 'balance',
            }}
          >
            {letter.title}
          </h1>
        </div>

        {/* Interactive 3D Envelope */}
        <div className="envelope-stage w-full max-w-[440px] sm:max-w-[500px]">
          <div
            onClick={handleBreakSeal}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleBreakSeal();
              }
            }}
            role="button"
            tabIndex={0}
            aria-label={`Break the wax seal and open the letter from ${letter.sender} to ${letter.recipient}`}
            className={`relative w-full aspect-[16/10.5] cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-4 ${
              opening ? '' : 'envelope-float'
            }`}
          >
            {/* Soft contact shadow on the table */}
            <div
              className="absolute -inset-x-4 -bottom-5 h-10 rounded-full blur-2xl pointer-events-none"
              style={{
                background: isNight ? 'rgba(0,0,0,0.68)' : 'rgba(34,30,27,0.22)',
              }}
            />

            {/* Envelope back body */}
            <div
              className="absolute inset-0 rounded-[4px] overflow-hidden border"
              style={{
                backgroundColor: isNight ? '#E7DDD0' : '#F4EEE2',
                borderColor: 'rgba(130,104,70,0.28)',
              }}
            >
              {/* Inner gold-lined pocket background */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, #D9CEBC 0%, #EFE8DA 45%, #E4DACA 100%)',
                }}
              />
            </div>

            {/* Inner peeking letter card */}
            <div
              className={`envelope-card absolute inset-x-[6%] top-[8%] bottom-[8%] rounded-[2px] flex flex-col items-center justify-start pt-5 px-6 text-center shadow-sm border border-[#A6854C]/25 ${
                opening ? 'envelope-card-open opacity-100' : 'opacity-95'
              }`}
              style={{backgroundColor: '#FCF9F2', color: '#221E1B'}}
            >
              <FiligreeCorner position="tl" className="!w-5 !h-5 !top-1.5 !left-1.5" />
              <FiligreeCorner position="tr" className="!w-5 !h-5 !top-1.5 !right-1.5" />
              <p className="text-[11px] tracking-widest uppercase text-[#7A6F64]">
                Three Moments
              </p>
              <p className="font-display italic text-2xl sm:text-3xl mt-1 text-[#221E1B]">
                {letter.salutation}
              </p>
              <p className="font-display text-sm text-[#5C534C] mt-1 line-clamp-2 max-w-[260px]">
                {letter.paragraphs[0]}
              </p>
            </div>

            {/* Left, right, and bottom envelope folded flaps (SVG) */}
            <svg
              viewBox="0 0 500 328"
              className="absolute inset-0 w-full h-full pointer-events-none z-10 rounded-[4px]"
              preserveAspectRatio="none"
            >
              {/* Left wing */}
              <polygon
                points="0,0 250,174 0,328"
                fill="#F0E8DA"
                stroke="rgba(130,104,70,0.18)"
                strokeWidth="1"
              />
              {/* Right wing */}
              <polygon
                points="500,0 250,174 500,328"
                fill="#EBE2D2"
                stroke="rgba(130,104,70,0.18)"
                strokeWidth="1"
              />
              {/* Bottom fold */}
              <polygon
                points="0,328 250,152 500,328"
                fill="#F6F0E4"
                stroke="rgba(130,104,70,0.22)"
                strokeWidth="1"
              />
            </svg>

            {/* Subtle address label on the bottom-right corner of envelope */}
            <div className="absolute bottom-4 left-6 right-6 z-10 flex items-end justify-between pointer-events-none">
              <span className="font-display italic text-sm sm:text-base text-[#5E5247]">
                For {letter.recipient}
              </span>
              <span className="text-[11px] tabular-nums tracking-wider text-[#7A6D60]">
                {letter.writtenDate}
              </span>
            </div>

            {/* Top triangular flap that opens in 3D */}
            <div
              className={`envelope-flap absolute inset-x-0 top-0 h-[62%] z-20 ${
                opening ? 'envelope-flap-open !z-0' : ''
              }`}
            >
              <svg
                viewBox="0 0 500 205"
                className="w-full h-full drop-shadow-md"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="flapGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FAF5EB" />
                    <stop offset="100%" stopColor="#EAE0CF" />
                  </linearGradient>
                </defs>
                <polygon
                  points="0,0 500,0 250,196"
                  fill="url(#flapGrad)"
                  stroke="rgba(130,104,70,0.26)"
                  strokeWidth="1.2"
                />
                {/* Delicate inner gold trim along the V flap */}
                <polyline
                  points="18,8 250,182 482,8"
                  fill="none"
                  stroke="var(--gold)"
                  strokeOpacity="0.45"
                  strokeWidth="1"
                />
              </svg>
            </div>

            {/* Interactive Embossed Wax Seal */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleBreakSeal();
              }}
              aria-label="Break wax seal"
              className={`absolute left-1/2 top-[57%] -translate-x-1/2 -translate-y-1/2 z-30 w-18 h-18 sm:w-20 sm:h-20 rounded-full flex items-center justify-center transition-all duration-500 cursor-pointer ${
                opening
                  ? 'scale-125 opacity-0'
                  : 'group-hover:scale-105 active:scale-95'
              }`}
              style={{
                background: `radial-gradient(circle at 34% 30%, ${palette.sealLight} 0%, var(--accent) 46%, ${palette.sealDark} 100%)`,
                boxShadow:
                  '0 10px 24px rgba(0,0,0,0.34), inset 0 2px 4px rgba(255,255,255,0.28), inset 0 -4px 8px rgba(0,0,0,0.32)',
              }}
            >
              {/* Inner debossed wax ring */}
              <span
                className="w-[74%] h-[74%] rounded-full border flex items-center justify-center"
                style={{
                  borderColor: 'rgba(255,244,225,0.42)',
                  boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.28)',
                }}
              >
                <span className="font-display font-semibold text-base sm:text-lg tracking-wider text-[#FAF3E8]">
                  {letter.sealMonogram}
                </span>
              </span>
            </button>
          </div>
        </div>

        {/* Clean single primary CTA */}
        <div className="mt-10 flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={handleBreakSeal}
            className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full text-sm font-medium transition-all cursor-pointer shadow-sm"
            style={{
              backgroundColor: 'var(--accent)',
              color: '#FAF6F2',
            }}
          >
            <span>{opening ? 'Opening letter…' : 'Open letter'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <p
            className={`text-xs ${
              isNight ? 'text-[#C8B9A4]' : 'text-[#5C534C]'
            }`}
          >
            Tap the wax seal to unfold all three moments
          </p>
        </div>
      </main>

      {/* Quiet botanical flower picker strip along bottom */}
      <footer className="relative z-20 w-full px-6 pb-6 pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div
          className={`inline-flex items-center gap-1 p-1 rounded-full border backdrop-blur-sm overflow-x-auto max-w-full ${
            isNight
              ? 'bg-black/35 border-[#D2B278]/25'
              : 'bg-white/65 border-[#221E1B]/12'
          }`}
          role="tablist"
          aria-label="Choose flower table theme"
        >
          {FLOWER_ORDER.map((id) => {
            const p = FLOWER_PALETTES[id];
            const active = letter.flower === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onChangeFlower(id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? isNight
                      ? 'bg-[#F3ECE2] text-[#1E1916]'
                      : 'bg-[#221E1B] text-[#FAF7F2]'
                    : isNight
                      ? 'text-[#D9CBB6] hover:text-white'
                      : 'text-[#544A42] hover:text-[#221E1B]'
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{backgroundColor: p.petals[0]}}
                  aria-hidden="true"
                />
                <span>{p.label}</span>
              </button>
            );
          })}
        </div>

        <p
          className={`text-xs whitespace-nowrap shrink-0 ${
            isNight ? 'text-[#C8B9A4]' : 'text-[#5C534C]'
          }`}
        >
          Bloom edition · Crafted to keep
        </p>
      </footer>
    </div>
  );
}
