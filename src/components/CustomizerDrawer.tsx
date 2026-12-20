import {useState} from 'react';
import {X, RotateCcw, Sun, Moon} from 'lucide-react';
import {
  FLOWER_PALETTES,
  FlowerThemeId,
  LetterData,
} from '../types/letter';

interface CustomizerDrawerProps {
  open: boolean;
  letter: LetterData;
  onClose: () => void;
  onUpdate: (patch: Partial<LetterData>) => void;
  onReset: () => void;
}

type TabId = 'theme' | 'cover' | 'letter' | 'details';

const FLOWER_IDS: FlowerThemeId[] = [
  'roses',
  'peonies',
  'sunflowers',
  'lavender',
  'sakura',
];

export function CustomizerDrawer({
  open,
  letter,
  onClose,
  onUpdate,
  onReset,
}: CustomizerDrawerProps) {
  const [tab, setTab] = useState<TabId>('theme');

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Customize your letter"
    >
      <aside
        className="w-full max-w-md h-full paper-surface border-l border-[var(--hairline-strong)] flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[var(--hairline)] flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-medium text-[var(--ink)]">
              Customize letter
            </h2>
            <p className="text-xs text-[var(--ink-subtle)] mt-0.5">
              Changes save automatically in your browser
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close customizer"
            className="p-2 rounded-full hover:bg-[var(--accent-soft)] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4 text-[var(--ink)]" />
          </button>
        </div>

        {/* Section tabs */}
        <div className="px-6 pt-4 pb-2 border-b border-[var(--hairline)] flex items-center gap-1 overflow-x-auto">
          {(
            [
              {id: 'theme', label: 'Table & Flowers'},
              {id: 'cover', label: 'Cover'},
              {id: 'letter', label: 'Letter'},
              {id: 'details', label: 'Date & Song'},
            ] as {id: TabId; label: string}[]
          ).map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'bg-[var(--accent)] text-[#FAF6F2]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Scrollable form body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {tab === 'theme' && (
            <>
              <div>
                <p className="text-xs font-medium text-[var(--ink-muted)] mb-3">
                  Table lighting
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => onUpdate({lighting: 'day'})}
                    className={`flex items-center justify-center gap-2 px-4 py-3 rounded-[4px] border text-xs font-medium cursor-pointer transition-colors ${
                      letter.lighting === 'day'
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--ink)]'
                        : 'border-[var(--hairline-strong)] text-[var(--ink-muted)]'
                    }`}
                  >
                    <Sun className="w-3.5 h-3.5" />
                    <span>Day Linen</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onUpdate({lighting: 'night'})}
                    className={`flex items-center justify-center gap-2 px-4 py-3 rounded-[4px] border text-xs font-medium cursor-pointer transition-colors ${
                      letter.lighting === 'night'
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--ink)]'
                        : 'border-[var(--hairline-strong)] text-[var(--ink-muted)]'
                    }`}
                  >
                    <Moon className="w-3.5 h-3.5" />
                    <span>Night Walnut</span>
                  </button>
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-[var(--ink-muted)] mb-3">
                  Botanical arrangement
                </p>
                <div className="space-y-2">
                  {FLOWER_IDS.map((id) => {
                    const p = FLOWER_PALETTES[id];
                    const active = letter.flower === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => onUpdate({flower: id})}
                        className={`w-full flex items-center justify-between px-4 py-3 rounded-[4px] border text-left cursor-pointer transition-colors ${
                          active
                            ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                            : 'border-[var(--hairline)] hover:border-[var(--hairline-strong)]'
                        }`}
                      >
                        <div>
                          <p className="font-display text-lg font-medium text-[var(--ink)] leading-tight">
                            {p.label}
                          </p>
                          <p className="text-xs text-[var(--ink-subtle)] mt-0.5">
                            {p.description}
                          </p>
                        </div>
                        <span
                          className="w-4 h-4 rounded-full shrink-0 border border-white/40"
                          style={{backgroundColor: p.petals[0]}}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-3 pt-2 border-t border-[var(--hairline)]">
                <p className="text-xs font-medium text-[var(--ink-muted)]">
                  Atmosphere
                </p>
                <label className="flex items-center justify-between gap-4 text-sm text-[var(--ink)] cursor-pointer">
                  <span>Drifting petals</span>
                  <input
                    type="checkbox"
                    checked={letter.showPetals}
                    onChange={(e) => onUpdate({showPetals: e.target.checked})}
                    className="w-4 h-4 accent-[var(--accent)] cursor-pointer"
                  />
                </label>
                <label className="flex items-center justify-between gap-4 text-sm text-[var(--ink)] cursor-pointer">
                  <span>Fluttering butterflies</span>
                  <input
                    type="checkbox"
                    checked={letter.showButterflies}
                    onChange={(e) =>
                      onUpdate({showButterflies: e.target.checked})
                    }
                    className="w-4 h-4 accent-[var(--accent)] cursor-pointer"
                  />
                </label>
              </div>
            </>
          )}

          {tab === 'cover' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs text-[var(--ink-muted)] mb-1.5">
                  Recipient name
                </label>
                <input
                  type="text"
                  value={letter.recipient}
                  onChange={(e) => onUpdate({recipient: e.target.value})}
                  className="w-full px-3.5 py-2.5 text-sm bg-transparent border border-[var(--hairline-strong)] rounded-[4px] text-[var(--ink)]"
                />
              </div>
              <div>
                <label className="block text-xs text-[var(--ink-muted)] mb-1.5">
                  Your name (sender)
                </label>
                <input
                  type="text"
                  value={letter.sender}
                  onChange={(e) => onUpdate({sender: e.target.value})}
                  className="w-full px-3.5 py-2.5 text-sm bg-transparent border border-[var(--hairline-strong)] rounded-[4px] text-[var(--ink)]"
                />
              </div>
              <div>
                <label className="block text-xs text-[var(--ink-muted)] mb-1.5">
                  Letter title
                </label>
                <input
                  type="text"
                  value={letter.title}
                  onChange={(e) => onUpdate({title: e.target.value})}
                  className="w-full px-3.5 py-2.5 text-sm bg-transparent border border-[var(--hairline-strong)] rounded-[4px] text-[var(--ink)]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-[var(--ink-muted)] mb-1.5">
                    Wax seal monogram
                  </label>
                  <input
                    type="text"
                    maxLength={4}
                    value={letter.sealMonogram}
                    onChange={(e) =>
                      onUpdate({sealMonogram: e.target.value.toUpperCase()})
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-transparent border border-[var(--hairline-strong)] rounded-[4px] text-[var(--ink)]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[var(--ink-muted)] mb-1.5">
                    Written date
                  </label>
                  <input
                    type="text"
                    value={letter.writtenDate}
                    onChange={(e) => onUpdate({writtenDate: e.target.value})}
                    className="w-full px-3.5 py-2.5 text-sm bg-transparent border border-[var(--hairline-strong)] rounded-[4px] text-[var(--ink)]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs text-[var(--ink-muted)] mb-1.5">
                  Letter link ID
                </label>
                <input
                  type="text"
                  value={letter.id}
                  onChange={(e) =>
                    onUpdate({
                      id: e.target.value.replace(/[^a-zA-Z0-9_-]/g, ''),
                    })
                  }
                  className="w-full px-3.5 py-2.5 text-sm bg-transparent border border-[var(--hairline-strong)] rounded-[4px] text-[var(--ink)] tabular-nums"
                />
              </div>
            </div>
          )}

          {tab === 'letter' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs text-[var(--ink-muted)] mb-1.5">
                  Salutation
                </label>
                <input
                  type="text"
                  value={letter.salutation}
                  onChange={(e) => onUpdate({salutation: e.target.value})}
                  className="w-full px-3.5 py-2.5 text-sm bg-transparent border border-[var(--hairline-strong)] rounded-[4px] text-[var(--ink)]"
                />
              </div>
              <div>
                <label className="block text-xs text-[var(--ink-muted)] mb-1.5">
                  Letter body (blank line starts a new paragraph)
                </label>
                <textarea
                  rows={10}
                  value={letter.paragraphs.join('\n\n')}
                  onChange={(e) =>
                    onUpdate({
                      paragraphs: e.target.value
                        .split(/\n\s*\n/)
                        .map((p) => p.trim())
                        .filter(Boolean),
                    })
                  }
                  className="w-full px-3.5 py-2.5 text-sm leading-relaxed bg-transparent border border-[var(--hairline-strong)] rounded-[4px] text-[var(--ink)]"
                />
              </div>
              <div>
                <label className="block text-xs text-[var(--ink-muted)] mb-1.5">
                  Closing line
                </label>
                <input
                  type="text"
                  value={letter.closing}
                  onChange={(e) => onUpdate({closing: e.target.value})}
                  className="w-full px-3.5 py-2.5 text-sm bg-transparent border border-[var(--hairline-strong)] rounded-[4px] text-[var(--ink)]"
                />
              </div>
              <div>
                <label className="block text-xs text-[var(--ink-muted)] mb-1.5">
                  Postscript (optional)
                </label>
                <textarea
                  rows={2}
                  value={letter.postscript}
                  onChange={(e) => onUpdate({postscript: e.target.value})}
                  className="w-full px-3.5 py-2.5 text-sm bg-transparent border border-[var(--hairline-strong)] rounded-[4px] text-[var(--ink)]"
                />
              </div>
            </div>
          )}

          {tab === 'details' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs text-[var(--ink-muted)] mb-1.5">
                  Birthday date
                </label>
                <input
                  type="date"
                  value={letter.anniversaryDate}
                  onChange={(e) =>
                    onUpdate({anniversaryDate: e.target.value})
                  }
                  className="w-full px-3.5 py-2.5 text-sm bg-transparent border border-[var(--hairline-strong)] rounded-[4px] text-[var(--ink)] tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs text-[var(--ink-muted)] mb-1.5">
                  Date subtitle
                </label>
                <input
                  type="text"
                  value={letter.anniversaryLabel}
                  onChange={(e) =>
                    onUpdate({anniversaryLabel: e.target.value})
                  }
                  className="w-full px-3.5 py-2.5 text-sm bg-transparent border border-[var(--hairline-strong)] rounded-[4px] text-[var(--ink)]"
                />
              </div>

              <div className="pt-4 border-t border-[var(--hairline)] space-y-4">
                <div>
                  <label className="block text-xs text-[var(--ink-muted)] mb-1.5">
                    Song title
                  </label>
                  <input
                    type="text"
                    value={letter.songTitle}
                    onChange={(e) => onUpdate({songTitle: e.target.value})}
                    className="w-full px-3.5 py-2.5 text-sm bg-transparent border border-[var(--hairline-strong)] rounded-[4px] text-[var(--ink)]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[var(--ink-muted)] mb-1.5">
                    Artist / subtitle
                  </label>
                  <input
                    type="text"
                    value={letter.songArtist}
                    onChange={(e) => onUpdate({songArtist: e.target.value})}
                    className="w-full px-3.5 py-2.5 text-sm bg-transparent border border-[var(--hairline-strong)] rounded-[4px] text-[var(--ink)]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[var(--ink-muted)] mb-1.5">
                    Favorite line or quote
                  </label>
                  <textarea
                    rows={2}
                    value={letter.songLyricSnippet}
                    onChange={(e) =>
                      onUpdate({songLyricSnippet: e.target.value})
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-transparent border border-[var(--hairline-strong)] rounded-[4px] text-[var(--ink)]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[var(--ink-muted)] mb-1.5">
                    External Spotify / YouTube link (optional)
                  </label>
                  <input
                    type="url"
                    placeholder="https://open.spotify.com/…"
                    value={letter.songUrl}
                    onChange={(e) => onUpdate({songUrl: e.target.value})}
                    className="w-full px-3.5 py-2.5 text-sm bg-transparent border border-[var(--hairline-strong)] rounded-[4px] text-[var(--ink)]"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="px-6 py-4 border-t border-[var(--hairline)] flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 text-xs text-[var(--ink-subtle)] hover:text-[var(--ink)] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset sample</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-full text-xs font-medium cursor-pointer"
            style={{backgroundColor: 'var(--accent)', color: '#FAF6F2'}}
          >
            Done
          </button>
        </div>
      </aside>
    </div>
  );
}
