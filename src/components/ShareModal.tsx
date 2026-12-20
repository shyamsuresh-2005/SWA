import {useEffect, useMemo, useState} from 'react';
import QRCode from 'qrcode';
import {Check, Copy, Printer, X} from 'lucide-react';
import {LetterData} from '../types/letter';
import {buildShareUrl} from '../data/defaultLetter';
import {FiligreeCorner} from './FiligreeCorner';

interface ShareModalProps {
  open: boolean;
  letter: LetterData;
  onClose: () => void;
}

export function ShareModal({open, letter, onClose}: ShareModalProps) {
  const [embedPayload, setEmbedPayload] = useState(true);
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [copied, setCopied] = useState(false);

  const shareUrl = useMemo(
    () => buildShareUrl(letter, embedPayload),
    [letter, embedPayload]
  );

  useEffect(() => {
    if (!open) return;
    let active = true;
    QRCode.toDataURL(shareUrl, {
      width: 320,
      margin: 1,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#221E1B',
        light: '#FCFAF5',
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });
    return () => {
      active = false;
    };
  }, [open, shareUrl]);

  if (!open) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Share this letter"
    >
      <div
        className="w-full max-w-lg paper-surface border border-[var(--hairline-strong)] rounded-[4px] p-6 sm:p-8 relative shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close share dialog"
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-[var(--accent-soft)] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4 text-[var(--ink)]" />
        </button>

        <h2 className="font-display text-3xl font-medium text-[var(--ink)]">
          Share this letter
        </h2>
        <p className="text-xs text-[var(--ink-subtle)] mt-1">
          Send the private link or print the keepsake QR card to tuck inside a bouquet.
        </p>

        {/* Printable heirloom QR card */}
        <div
          id="printable-qr-card"
          className="mt-6 bg-[#FCFAF5] text-[#221E1B] border border-[#D4CBB9] rounded-[4px] p-6 text-center relative"
        >
          <FiligreeCorner position="tl" className="!w-6 !h-6 !top-2 !left-2" />
          <FiligreeCorner position="tr" className="!w-6 !h-6 !top-2 !right-2" />
          <FiligreeCorner position="bl" className="!w-6 !h-6 !bottom-2 !left-2" />
          <FiligreeCorner position="br" className="!w-6 !h-6 !bottom-2 !right-2" />

          <p className="text-[11px] tracking-widest uppercase text-[#786E66]">
            A letter for {letter.recipient}
          </p>
          <h3 className="font-display italic text-2xl mt-1 text-[#221E1B]">
            {letter.title}
          </h3>

          <div className="w-40 h-40 mx-auto my-5 rounded-[2px] overflow-hidden border border-[#E4DDD0] p-1.5 bg-[#FCFAF5] flex items-center justify-center">
            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt={`QR code for letter ${letter.id}`}
                className="w-full h-full object-contain"
              />
            ) : (
              <span className="text-xs text-[#786E66]">Preparing QR…</span>
            )}
          </div>

          <p className="font-display text-sm text-[#5C534C]">
            Scan to open this birthday letter
          </p>
          <p className="text-[11px] tabular-nums text-[#8B8075] mt-1">
            {letter.writtenDate} · For {letter.recipient}
          </p>
        </div>

        <label className="mt-5 flex items-center justify-between gap-3 text-xs text-[var(--ink-muted)] cursor-pointer">
          <span>Include custom letter text inside link URL</span>
          <input
            type="checkbox"
            checked={embedPayload}
            onChange={(e) => setEmbedPayload(e.target.checked)}
            className="w-4 h-4 accent-[var(--accent)] cursor-pointer"
          />
        </label>

        <div className="mt-4 flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={handleCopy}
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-medium cursor-pointer"
            style={{backgroundColor: 'var(--accent)', color: '#FAF6F2'}}
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Link copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy share link</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-medium border border-[var(--hairline-strong)] hover:bg-[var(--accent-soft)] transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print QR card</span>
          </button>
        </div>
      </div>
    </div>
  );
}
