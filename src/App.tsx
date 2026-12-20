/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useRef, useState} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Pause,
  Play,
  QrCode,
} from 'lucide-react';
import {
  BACKDROP_IMAGES,
  FLOWER_PALETTES,
  FlowerThemeId,
  LetterData,
  LightingMode,
  MOMENTS,
  MomentId,
} from './types/letter';
import {
  DEFAULT_LETTER,
  getLetterIdFromUrl,
  loadLetter,
  saveLetter,
} from './data/defaultLetter';
import {MusicBoxPlayer} from './audio/musicBox';
import {AmbientOverlay} from './components/AmbientOverlay';
import {EnvelopeCover} from './components/EnvelopeCover';
import {
  LetterMoment,
  ReasonsMoment,
  StoryMoment,
} from './components/MomentsPartOne';
import {CustomizerDrawer} from './components/CustomizerDrawer';
import {ShareModal} from './components/ShareModal';

export default function App() {
  const [letter, setLetter] = useState<LetterData>(() =>
    loadLetter(getLetterIdFromUrl())
  );
  const [isOpened, setIsOpened] = useState(false);
  const [activeMoment, setActiveMoment] = useState<MomentId>('letter');
  const [customizerOpen, setCustomizerOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  // Ambient music-box synthesizer state (keeps playing smoothly across the 3 sections)
  const playerRef = useRef<MusicBoxPlayer | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const player = new MusicBoxPlayer();
    player.setPreset(letter.songMelody);
    player.setVolume(0.55);
    playerRef.current = player;
    return () => {
      player.dispose();
      playerRef.current = null;
    };
    // Initialize once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    saveLetter(letter);
  }, [letter]);

  // Keep Tailwind dark class and dynamic flower CSS variables synced
  useEffect(() => {
    const root = document.documentElement;
    const isNight = letter.lighting === 'night';
    if (isNight) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    const palette = FLOWER_PALETTES[letter.flower];
    root.style.setProperty(
      '--accent',
      isNight ? palette.accentNight : palette.accentDay
    );
    root.style.setProperty(
      '--accent-soft',
      isNight ? palette.accentSoftNight : palette.accentSoftDay
    );
    root.style.setProperty('--seal-light', palette.sealLight);
    root.style.setProperty('--seal-dark', palette.sealDark);
    root.style.setProperty('--petal-1', palette.petals[0]);
    root.style.setProperty('--petal-2', palette.petals[1]);
    root.style.setProperty('--petal-3', palette.petals[2]);

    document.title = `Happiest Birthday ${letter.recipient} — 2luv`;
  }, [letter.flower, letter.lighting, letter.recipient]);

  const updateLetter = (patch: Partial<LetterData>) => {
    setLetter((prev) => ({...prev, ...patch}));
  };

  const resetLetter = () => {
    const fresh = {...DEFAULT_LETTER, id: letter.id};
    setLetter(fresh);
    saveLetter(fresh);
  };

  const togglePlay = () => {
    const player = playerRef.current;
    if (!player) return;
    if (isPlaying) {
      player.stop();
      setIsPlaying(false);
    } else {
      player.setPreset(letter.songMelody);
      player.play();
      setIsPlaying(true);
    }
  };

  const handleSelectMoment = (id: MomentId) => {
    setActiveMoment(id);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleAddReason = (title: string, note: string) => {
    updateLetter({
      reasons: [
        ...letter.reasons,
        {id: `r_${Date.now()}`, title, note},
      ],
    });
  };

  const isNight = letter.lighting === 'night';
  const palette = FLOWER_PALETTES[letter.flower];
  const currentIdx = Math.max(
    0,
    MOMENTS.findIndex((m) => m.id === activeMoment)
  );
  const currentMeta = MOMENTS[currentIdx];
  const prevMeta = currentIdx > 0 ? MOMENTS[currentIdx - 1] : null;
  const nextMeta =
    currentIdx < MOMENTS.length - 1 ? MOMENTS[currentIdx + 1] : null;
  const backdropSrc =
    isNight && letter.flower !== 'peonies'
      ? BACKDROP_IMAGES.roses
      : BACKDROP_IMAGES.peonies;

  return (
    <div className="min-h-screen w-full relative overflow-x-hidden">
      {/* Ambient petals & fluttering butterflies */}
      <AmbientOverlay
        flower={letter.flower}
        showPetals={letter.showPetals}
        showButterflies={letter.showButterflies}
        density={isOpened ? 'reading' : 'cover'}
      />

      {!isOpened ? (
        <EnvelopeCover
          letter={letter}
          onOpen={() => setIsOpened(true)}
          onChangeFlower={(flower: FlowerThemeId) => updateLetter({flower})}
          onChangeLighting={(lighting: LightingMode) => updateLetter({lighting})}
          onOpenCustomizer={() => setCustomizerOpen(true)}
        />
      ) : (
        <div className="relative min-h-screen flex flex-col">
          {/* Quiet blurred botanical table behind the opened stationery */}
          <img
            src={backdropSrc}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="fixed inset-0 w-full h-full object-cover pointer-events-none opacity-28 dark:opacity-22 scale-105 blur-[2px] transition-all duration-700"
            style={{filter: `${palette.backdropFilter} blur(2px)`}}
          />
          <div
            className="fixed inset-0 pointer-events-none"
            style={{
              background: isNight
                ? 'radial-gradient(ellipse 75% 70% at 50% 25%, rgba(33,28,25,0.62) 0%, rgba(22,18,16,0.92) 100%)'
                : 'radial-gradient(ellipse 75% 70% at 50% 25%, rgba(246,244,239,0.66) 0%, rgba(245,242,235,0.94) 100%)',
            }}
            aria-hidden="true"
          />

          {/* Top Bar Contract: [Brand] — [4 clean nav links] — [1 primary CTA] */}
          <header className="sticky top-0 z-30 border-b border-[var(--hairline)] bg-[var(--canvas)]/88 backdrop-blur-md">
            <div className="max-w-6xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-8">
              <button
                type="button"
                onClick={() => setIsOpened(false)}
                className="font-display text-2xl font-semibold tracking-tight text-[var(--ink)] whitespace-nowrap shrink-0 cursor-pointer"
              >
                2luv
              </button>

              <nav
                className="hidden md:flex items-center gap-7 text-sm text-[var(--ink-muted)]"
                aria-label="Letter controls"
              >
                <button
                  type="button"
                  onClick={() => setIsOpened(false)}
                  className="hover:text-[var(--ink)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Envelope
                </button>
                <button
                  type="button"
                  onClick={togglePlay}
                  className="inline-flex items-center gap-1.5 hover:text-[var(--ink)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isPlaying ? (
                    <Pause className="w-3.5 h-3.5" />
                  ) : (
                    <Play className="w-3.5 h-3.5" />
                  )}
                  <span>{isPlaying ? 'Pause song' : 'Play song'}</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    updateLetter({lighting: isNight ? 'day' : 'night'})
                  }
                  className="hover:text-[var(--ink)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isNight ? 'Day linen' : 'Night walnut'}
                </button>
                <button
                  type="button"
                  onClick={() => setCustomizerOpen(true)}
                  className="hover:text-[var(--ink)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Customize
                </button>
              </nav>

              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pause birthday song' : 'Play birthday song'}
                  className="md:hidden inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isPlaying ? (
                    <Pause className="w-3.5 h-3.5" />
                  ) : (
                    <Play className="w-3.5 h-3.5" />
                  )}
                  <span>{isPlaying ? 'Pause' : 'Play'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShareOpen(true)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-opacity hover:opacity-90"
                  style={{backgroundColor: 'var(--accent)', color: '#FAF6F2'}}
                >
                  <QrCode className="w-3.5 h-3.5" />
                  <span>Share QR</span>
                </button>
              </div>
            </div>

            {/* Subtle horizontal reading progress line */}
            <div className="h-[2px] w-full bg-transparent">
              <div
                className="h-full transition-all duration-500"
                style={{
                  width: `${((currentIdx + 1) / MOMENTS.length) * 100}%`,
                  backgroundColor: 'var(--accent)',
                }}
              />
            </div>
          </header>

          {/* 01–03 Section Chapter Rail */}
          <nav
            className="relative z-20 border-b border-[var(--hairline)] bg-[var(--canvas)]/60 backdrop-blur-xs"
            aria-label="Three birthday sections"
          >
            <div className="max-w-3xl mx-auto px-5 md:px-8 flex items-center justify-center gap-2 sm:gap-4 overflow-x-auto py-3">
              {MOMENTS.map((m) => {
                const active = activeMoment === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => handleSelectMoment(m.id)}
                    aria-current={active ? 'step' : undefined}
                    className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[var(--accent-soft)] text-[var(--ink)]'
                        : 'text-[var(--ink-subtle)] hover:text-[var(--ink)]'
                    }`}
                  >
                    <span
                      className={`tabular-nums ${
                        active ? 'text-[var(--accent)]' : 'opacity-70'
                      }`}
                    >
                      {m.index}
                    </span>
                    <span>{m.label}</span>
                  </button>
                );
              })}
            </div>
          </nav>

          {/* Main Reading Canvas */}
          <main className="relative z-20 flex-1 max-w-6xl w-full mx-auto px-5 md:px-8 py-10 sm:py-14">
            {/* Chapter Title */}
            <div className="text-center max-w-2xl mx-auto mb-10">
              <p className="text-xs tabular-nums text-[var(--gold)] mb-2">
                Moment {currentMeta.index} of 03 · {palette.label} edition
              </p>
              <h1
                className="font-display font-medium text-[var(--ink)] leading-tight"
                style={{
                  fontSize: 'clamp(2.1rem, 3.8vw, 3.2rem)',
                  textWrap: 'balance',
                }}
              >
                {currentMeta.label}
              </h1>
              <p className="text-sm text-[var(--ink-muted)] mt-2">
                {currentMeta.subtitle}
              </p>
            </div>

            {/* Active Section Content */}
            <div>
              {activeMoment === 'letter' && <LetterMoment letter={letter} />}
              {activeMoment === 'reasons' && (
                <ReasonsMoment letter={letter} onAddReason={handleAddReason} />
              )}
              {activeMoment === 'story' && <StoryMoment letter={letter} />}
            </div>

            {/* Sequential Section Navigation */}
            <div className="max-w-3xl mx-auto mt-12 pt-6 border-t border-[var(--hairline)] flex items-center justify-between gap-4">
              {prevMeta ? (
                <button
                  type="button"
                  onClick={() => handleSelectMoment(prevMeta.id)}
                  className="inline-flex items-center gap-2 text-sm text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>
                    {prevMeta.index}. {prevMeta.shortLabel}
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsOpened(false)}
                  className="inline-flex items-center gap-2 text-sm text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Seal envelope</span>
                </button>
              )}

              {nextMeta ? (
                <button
                  type="button"
                  onClick={() => handleSelectMoment(nextMeta.id)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-opacity hover:opacity-90 cursor-pointer"
                  style={{backgroundColor: 'var(--accent)', color: '#FAF6F2'}}
                >
                  <span>Next: {nextMeta.shortLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShareOpen(true)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-opacity hover:opacity-90 cursor-pointer"
                  style={{backgroundColor: 'var(--accent)', color: '#FAF6F2'}}
                >
                  <QrCode className="w-4 h-4" />
                  <span>Keep & share</span>
                </button>
              )}
            </div>
          </main>

          {/* Quiet footer */}
          <footer className="relative z-20 border-t border-[var(--hairline)] py-6 px-6 text-center text-xs text-[var(--ink-subtle)]">
            <span>Happiest Birthday {letter.recipient}</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>{letter.writtenDate}</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>{letter.sender}</span>
          </footer>
        </div>
      )}

      {/* Slide-over Live Customizer */}
      <CustomizerDrawer
        open={customizerOpen}
        letter={letter}
        onClose={() => setCustomizerOpen(false)}
        onUpdate={updateLetter}
        onReset={resetLetter}
      />

      {/* Share & Printable QR Card Modal */}
      <ShareModal
        open={shareOpen}
        letter={letter}
        onClose={() => setShareOpen(false)}
      />
    </div>
  );
}
