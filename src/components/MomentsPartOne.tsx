import {useState} from 'react';
import {
  ChevronLeft,
  ChevronRight,
  X,
  ImagePlus,
  Heart,
  Plus,
} from 'lucide-react';
import {LetterData, PhotoMemory} from '../types/letter';
import {FiligreeCorner} from './FiligreeCorner';

/* ---------- 01. The Letter ---------- */
export function LetterMoment({letter}: {letter: LetterData}) {
  return (
    <article className="relative paper-surface border border-[var(--hairline)] rounded-[4px] px-7 sm:px-14 md:px-20 py-12 sm:py-16 md:py-20 max-w-3xl mx-auto shadow-[0_18px_60px_-24px_rgba(0,0,0,0.28)]">
      <FiligreeCorner position="tl" />
      <FiligreeCorner position="tr" />
      <FiligreeCorner position="bl" />
      <FiligreeCorner position="br" />

      <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ink-subtle)] mb-8">
        <span>{letter.writtenDate}</span>
        <span aria-hidden="true">·</span>
        <span>For {letter.recipient}</span>
        <span aria-hidden="true">·</span>
        <span>{letter.sender}</span>
      </div>

      <h2
        className="font-display italic font-medium text-3xl sm:text-4xl text-[var(--ink)] mb-8"
        style={{textWrap: 'balance'}}
      >
        {letter.salutation}
      </h2>

      <div className="space-y-6 font-display text-[19px] sm:text-[21px] leading-[1.78] text-[var(--ink)] max-w-[62ch]">
        {letter.paragraphs.map((para, idx) => (
          <p
            key={idx}
            className={
              idx === 0
                ? 'first-letter:text-6xl first-letter:font-display first-letter:font-medium first-letter:float-left first-letter:mr-3 first-letter:leading-[0.82] first-letter:mt-1.5 first-letter:text-[var(--accent)]'
                : ''
            }
          >
            {para}
          </p>
        ))}
      </div>

      <div className="mt-14 pt-8 border-t border-[var(--hairline)] flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div>
          <p className="font-display italic text-2xl sm:text-3xl text-[var(--ink)]">
            {letter.closing}
          </p>
          <p className="text-sm text-[var(--ink-muted)] mt-2">
            {letter.sender}
          </p>
        </div>

        {/* Quiet wax seal stamp mark */}
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center shrink-0"
          style={{
            background:
              'radial-gradient(circle at 32% 30%, var(--seal-light) 0%, var(--accent) 55%, var(--seal-dark) 100%)',
            boxShadow: 'inset 0 1px 3px rgba(255,255,255,0.28)',
          }}
          aria-hidden="true"
        >
          <span className="font-display font-semibold text-xs tracking-wider text-[#FAF3E8]">
            {letter.sealMonogram}
          </span>
        </div>
      </div>

      {letter.postscript.trim() && (
        <p className="mt-8 pt-6 border-t border-dashed border-[var(--hairline)] font-display italic text-[17px] leading-relaxed text-[var(--ink-muted)]">
          {letter.postscript}
        </p>
      )}
    </article>
  );
}

/* ---------- 02. What I Love About You ---------- */
interface ReasonsMomentProps {
  letter: LetterData;
  onAddReason: (title: string, note: string) => void;
}

export function ReasonsMoment({letter, onAddReason}: ReasonsMomentProps) {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>(() => {
    const first = letter.reasons[0]?.id;
    return first ? {[first]: true} : {};
  });
  const [adding, setAdding] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newNote, setNewNote] = useState('');

  const toggle = (id: string) =>
    setExpandedIds((prev) => ({...prev, [id]: !prev[id]}));

  const revealAll = () => {
    const next: Record<string, boolean> = {};
    letter.reasons.forEach((r) => {
      next[r.id] = true;
    });
    setExpandedIds(next);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newNote.trim()) return;
    onAddReason(newTitle.trim(), newNote.trim());
    setNewTitle('');
    setNewNote('');
    setAdding(false);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <p className="text-xs text-[var(--ink-subtle)] tabular-nums">
          {letter.reasons.length} little notes for {letter.recipient}
        </p>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={revealAll}
            className="text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] underline underline-offset-4 cursor-pointer whitespace-nowrap"
          >
            Reveal all
          </button>
          <button
            type="button"
            onClick={() => setAdding((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium border border-[var(--hairline-strong)] hover:bg-[var(--accent-soft)] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add reason</span>
          </button>
        </div>
      </div>

      {adding && (
        <form
          onSubmit={handleSubmit}
          className="paper-surface border border-[var(--hairline-strong)] rounded-[4px] p-6 mb-6 space-y-4"
        >
          <div>
            <label className="block text-xs text-[var(--ink-muted)] mb-1.5">
              Short headline
            </label>
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="The way you laugh at old films"
              className="w-full px-3.5 py-2.5 text-sm bg-transparent border border-[var(--hairline-strong)] rounded-[4px] text-[var(--ink)]"
              required
            />
          </div>
          <div>
            <label className="block text-xs text-[var(--ink-muted)] mb-1.5">
              Why it stays with me
            </label>
            <textarea
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              rows={2}
              placeholder="Write a sentence or two…"
              className="w-full px-3.5 py-2.5 text-sm bg-transparent border border-[var(--hairline-strong)] rounded-[4px] text-[var(--ink)]"
              required
            />
          </div>
          <div className="flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setAdding(false)}
              className="px-4 py-2 text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-full text-xs font-medium cursor-pointer"
              style={{backgroundColor: 'var(--accent)', color: '#FAF6F2'}}
            >
              Save reason
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {letter.reasons.map((item, idx) => {
          const isOpen = !!expandedIds[item.id];
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggle(item.id)}
              className="paper-surface text-left border border-[var(--hairline)] hover:border-[var(--gold-soft)] rounded-[4px] p-6 sm:p-7 transition-colors cursor-pointer flex flex-col justify-between min-h-[156px]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs tabular-nums text-[var(--gold)]">
                    No. {String(idx + 1).padStart(2, '0')}
                  </span>
                  <Heart
                    className={`w-3.5 h-3.5 transition-all ${
                      isOpen
                        ? 'text-[var(--accent)] fill-[var(--accent)]'
                        : 'text-[var(--ink-subtle)]'
                    }`}
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-display text-2xl font-medium text-[var(--ink)] leading-snug">
                  {item.title}
                </h3>
                {isOpen ? (
                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {item.note}
                  </p>
                ) : (
                  <p className="mt-4 text-xs text-[var(--ink-subtle)]">
                    Tap to read this note
                  </p>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- 03. Our Story ---------- */
export function StoryMoment({letter}: {letter: LetterData}) {
  return (
    <div className="max-w-3xl mx-auto paper-surface border border-[var(--hairline)] rounded-[4px] px-7 sm:px-14 py-10 sm:py-14 relative">
      <FiligreeCorner position="tl" />
      <FiligreeCorner position="br" />

      <div className="relative pl-8 sm:pl-10 space-y-10">
        <div
          className="absolute left-[7px] sm:left-[9px] top-2 bottom-2 w-px"
          style={{backgroundColor: 'var(--hairline-strong)'}}
          aria-hidden="true"
        />

        {letter.story.map((entry, idx) => (
          <article key={entry.id} className="relative">
            <span
              className="absolute -left-8 sm:-left-10 top-1.5 w-4 h-4 rounded-full border-2 flex items-center justify-center"
              style={{
                borderColor: 'var(--accent)',
                backgroundColor: idx === 0 ? 'var(--accent)' : 'var(--paper)',
              }}
              aria-hidden="true"
            />
            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ink-subtle)] tabular-nums mb-1.5">
              <span>{entry.date}</span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-medium text-[var(--ink)]">
              {entry.title}
            </h3>
            <p className="mt-2.5 text-[15px] leading-[1.72] text-[var(--ink-muted)] max-w-[60ch]">
              {entry.description}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}

/* ---------- 04. Our Photos ---------- */
interface PhotosMomentProps {
  letter: LetterData;
  onAddPhoto: (photo: Omit<PhotoMemory, 'id'>) => void;
}

export function PhotosMoment({letter, onAddPhoto}: PhotosMomentProps) {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [failedMap, setFailedMap] = useState<Record<string, boolean>>({});

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const today = new Date().toLocaleDateString('en-US', {
          month: 'long',
          year: 'numeric',
        });
        onAddPhoto({
          src: reader.result,
          caption: file.name.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' '),
          date: today,
          location: 'Added memory',
        });
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const activePhoto = selectedIdx !== null ? letter.photos[selectedIdx] : null;

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <p className="text-xs text-[var(--ink-subtle)] tabular-nums">
          {letter.photos.length} framed memories · Tap any photograph to inspect
        </p>

        <label className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium border border-[var(--hairline-strong)] hover:bg-[var(--accent-soft)] transition-colors cursor-pointer whitespace-nowrap">
          <ImagePlus className="w-3.5 h-3.5" />
          <span>Add photograph</span>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            className="sr-only"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {letter.photos.map((photo, idx) => (
          <figure
            key={photo.id}
            onClick={() => setSelectedIdx(idx)}
            className="paper-surface border border-[var(--hairline)] rounded-[4px] p-4 sm:p-5 cursor-pointer group transition-transform duration-200 hover:-translate-y-1 shadow-[0_14px_40px_-20px_rgba(0,0,0,0.22)]"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-[var(--canvas)]">
              {!failedMap[photo.id] ? (
                <img
                  src={photo.src}
                  alt={photo.caption}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedMap((prev) => ({...prev, [photo.id]: true}))
                  }
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-[var(--ink-muted)]">
                  <span className="font-display italic text-xl">
                    {photo.location}
                  </span>
                  <span className="text-xs mt-1">{photo.date}</span>
                </div>
              )}
            </div>

            <figcaption className="mt-4">
              <div className="flex items-center gap-2 text-xs text-[var(--ink-subtle)] tabular-nums mb-1">
                <span>Fig. {String(idx + 1).padStart(2, '0')}</span>
                <span aria-hidden="true">·</span>
                <span>{photo.location}</span>
                <span aria-hidden="true">·</span>
                <span>{photo.date}</span>
              </div>
              <p className="font-display italic text-xl text-[var(--ink)] leading-snug">
                {photo.caption}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Serene lightbox viewer */}
      {activePhoto && selectedIdx !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/88 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedIdx(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Photograph lightbox"
        >
          <div
            className="relative max-w-4xl w-full bg-[#1C1816] text-[#F3ECE2] rounded-[4px] border border-[#D2B278]/25 overflow-hidden p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="text-xs text-[#C8B9A4] tabular-nums">
                Fig. {String(selectedIdx + 1).padStart(2, '0')} · {activePhoto.location} ·{' '}
                {activePhoto.date}
              </div>
              <button
                type="button"
                onClick={() => setSelectedIdx(null)}
                aria-label="Close photograph viewer"
                className="p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-black/40">
              <img
                src={activePhoto.src}
                alt={activePhoto.caption}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="mt-4 flex items-center justify-between gap-4">
              <p className="font-display italic text-xl sm:text-2xl text-[#F3ECE2]">
                {activePhoto.caption}
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIdx(
                      (selectedIdx - 1 + letter.photos.length) %
                        letter.photos.length
                    )
                  }
                  aria-label="Previous photograph"
                  className="p-2 rounded-full border border-white/20 hover:bg-white/10 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIdx((selectedIdx + 1) % letter.photos.length)
                  }
                  aria-label="Next photograph"
                  className="p-2 rounded-full border border-white/20 hover:bg-white/10 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
