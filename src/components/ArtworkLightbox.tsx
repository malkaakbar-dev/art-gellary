import { useEffect, useState } from 'react';
import { X, ZoomIn, ZoomOut } from 'lucide-react';
import { ArtworkItem } from '../config/artworks';

interface ArtworkLightboxProps {
  artwork: ArtworkItem | null;
  onClose: () => void;
}

export default function ArtworkLightbox({ artwork, onClose }: ArtworkLightboxProps) {
  const [zoomed, setZoomed] = useState(false);
  const [pan, setPan] = useState({ x: 50, y: 50 });

  useEffect(() => {
    setZoomed(false);
    setPan({ x: 50, y: 50 });
  }, [artwork]);

  useEffect(() => {
    if (!artwork) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [artwork, onClose]);

  if (!artwork) return null;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!zoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPan({ x, y });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${artwork.title} Lightbox`}
      className="fixed inset-0 z-[92] flex items-center justify-center bg-[#2a2540]/70 p-4 backdrop-blur-md dark:bg-[#0b1020]/88 sm:p-8"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative grid max-h-[92vh] w-full max-w-6xl grid-cols-1 overflow-hidden rounded-3xl border border-[#ffe58f]/85 bg-[#fffcf2] shadow-[0_32px_100px_rgba(250,204,21,0.3)] dark:border-[#8ec9ff]/30 dark:bg-[#141c38] lg:grid-cols-12"
      >
        {/* Top-Right Close & Zoom Controls */}
        <div className="absolute right-4 top-4 z-30 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setZoomed((z) => !z)}
            aria-label={zoomed ? 'Zoom out artwork' : 'Zoom in artwork'}
            className="flex h-11 items-center gap-2 rounded-full border border-[#ffe58f] bg-white/90 px-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#2a2540] backdrop-blur-md transition-colors hover:border-[var(--glow-color)] dark:border-[#8ec9ff]/30 dark:bg-[#192347]/90 dark:text-[#f8f4fb]"
          >
            {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
            <span>{zoomed ? '1×' : '2× Zoom'}</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close artwork lightbox"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#ffe58f] bg-white/90 text-[#2a2540] backdrop-blur-md transition-colors hover:border-[var(--glow-color)] hover:text-[var(--glow-color)] dark:border-[#8ec9ff]/30 dark:bg-[#192347]/90 dark:text-[#f8f4fb]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Artwork Viewer */}
        <div
          onMouseMove={handleMouseMove}
          onClick={() => setZoomed((z) => !z)}
          className={`relative flex min-h-[340px] items-center justify-center overflow-hidden bg-gradient-to-br from-[#fff3b0]/75 via-[#fffcf2] to-[#ffeaf3] p-6 dark:from-[#0f1630] dark:via-[#141c38] dark:to-[#101834] lg:col-span-8 lg:min-h-[620px] ${
            zoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
          }`}
        >
          <img
            src={artwork.src}
            alt={artwork.alt}
            referrerPolicy="no-referrer"
            className="max-h-[75vh] w-auto rounded-lg object-contain shadow-[0_24px_60px_rgba(42,37,64,0.18)] transition-transform duration-300 ease-out"
            style={{
              transform: zoomed ? 'scale(2)' : 'scale(1)',
              transformOrigin: `${pan.x}% ${pan.y}%`,
            }}
          />
        </div>

        {/* Provenance & Acquisition Panel */}
        <div className="flex flex-col justify-between border-t border-[#ffe58f]/70 bg-white/85 p-6 backdrop-blur-md dark:border-[#8ec9ff]/18 dark:bg-[#141c38]/95 sm:p-8 lg:col-span-4 lg:border-l lg:border-t-0">
          <div>
            <span className="font-mono-num text-xs font-semibold uppercase tracking-[0.24em] text-[#b45309] dark:text-[#ffe58f]">
              {artwork.edition}
            </span>
            <h2 className="mt-3 font-display text-3xl font-black tracking-tight text-[#2a2540] dark:text-[#f8f4fb]">
              {artwork.title}
            </h2>
            <p className="mt-1 text-sm font-medium text-[#5c5775] dark:text-[#cfe8ff]">
              {artwork.artist} · {artwork.year}
            </p>

            <p className="mt-6 text-sm leading-relaxed text-[#5c5775] dark:text-[#c4bdd8]">
              {artwork.description}
            </p>

            <dl className="mt-8 space-y-4 border-t border-[#ffe58f]/70 pt-6 text-xs dark:border-[#8ec9ff]/18">
              <div className="flex justify-between gap-4">
                <dt className="uppercase tracking-[0.18em] text-[#5c5775] dark:text-[#c4bdd8]">
                  Medium
                </dt>
                <dd className="text-right font-semibold text-[#2a2540] dark:text-[#f8f4fb]">
                  {artwork.medium}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="uppercase tracking-[0.18em] text-[#5c5775] dark:text-[#c4bdd8]">
                  Dimensions
                </dt>
                <dd className="font-mono-num font-medium text-[#2a2540] dark:text-[#f8f4fb]">
                  {artwork.dimensions}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="uppercase tracking-[0.18em] text-[#5c5775] dark:text-[#c4bdd8]">
                  Acquisition
                </dt>
                <dd className="font-mono-num text-base font-semibold text-[#2a2540] dark:text-[#ffd1e3]">
                  {artwork.price}
                </dd>
              </div>
            </dl>
          </div>

          <a
            href="#exhibition"
            onClick={onClose}
            className="mt-8 flex min-h-[48px] w-full items-center justify-center rounded-full border border-white/85 text-xs font-bold uppercase tracking-[0.2em] text-[#2a2540] transition-transform hover:scale-[1.02]"
            style={{
              background:
                'linear-gradient(135deg, #ffe58f 0%, #ffd1e3 52%, #cfe8ff 100%)',
              boxShadow:
                '0 10px 26px rgba(var(--glow-rgb), 0.35), 0 0 18px rgba(var(--glow-secondary-rgb), 0.25)',
            }}
          >
            Inquire With Curator
          </a>
        </div>
      </div>
    </div>
  );
}
