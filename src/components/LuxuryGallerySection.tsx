import { useEffect, useRef, useState } from 'react';
import { Expand } from 'lucide-react';
import { ArtworkItem } from '../config/artworks';
import { triggerSparkleBurst } from './SparkleAndCursorLayer';

interface LuxuryGallerySectionProps {
  paintings: ArtworkItem[];
  onSelectArtwork: (artwork: ArtworkItem) => void;
}

interface PaintingCardProps {
  artwork: ArtworkItem;
  index: number;
  onSelect: (artwork: ArtworkItem) => void;
}

function PaintingCard({ artwork, index, onSelect }: PaintingCardProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, sx: 50, sy: 50 });
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 12,
      ry: (px - 0.5) * 14,
      sx: px * 100,
      sy: py * 100,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, sx: 50, sy: 50 });
  };

  return (
    <button
      type="button"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={(e) => {
        triggerSparkleBurst(e.clientX, e.clientY, 26);
        onSelect(artwork);
      }}
      aria-label={`Open ${artwork.title} by ${artwork.artist} in fullscreen`}
      className="group relative flex h-[470px] w-[320px] shrink-0 flex-col justify-between overflow-hidden rounded-2xl border border-[#ffe58f]/85 bg-white/80 p-4 text-left backdrop-blur-md transition-[border-color,box-shadow] duration-300 hover:border-[var(--glow-color)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--glow-color)] dark:border-[#ffe58f]/25 dark:bg-[#141c38]/80 sm:h-[520px] sm:w-[390px]"
      style={{
        transform: `perspective(1100px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
        transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1), border-color 300ms ease',
        boxShadow:
          '0 22px 52px rgba(250, 204, 21, 0.16), 0 0 26px rgba(255, 143, 196, 0.14)',
        willChange: 'transform',
      }}
    >
      {/* Corner 3D Box Accent Markers */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-2.5 top-2.5 z-30 h-2.5 w-2.5 border-l-2 border-t-2 border-[#facc15] opacity-60 transition-opacity group-hover:opacity-100"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 right-2.5 z-30 h-2.5 w-2.5 border-b-2 border-r-2 border-[#ff8fc4] opacity-60 transition-opacity group-hover:opacity-100"
      />

      {/* Cursor-following yellow-pink-blue spotlight + reflection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle 220px at ${tilt.sx}% ${tilt.sy}%, rgba(250, 204, 21, 0.25), rgba(var(--glow-secondary-rgb), 0.16) 44%, transparent 74%)`,
        }}
      />

      {/* Shine sweep */}
      <div
        aria-hidden="true"
        className="card-shine-effect pointer-events-none absolute inset-y-0 left-0 z-20 w-1/3 bg-gradient-to-r from-transparent via-white/55 to-transparent -translate-x-full"
      />

      {/* Frosted Pastel Artwork Frame */}
      <div className="relative h-[340px] w-full overflow-hidden rounded-xl border border-[#ffe58f]/90 bg-[#fff3b0]/40 dark:border-[#ffe58f]/25 dark:bg-[#0f1630] sm:h-[385px]">
        {!loaded && !errored && (
          <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#ffe58f]/70 via-[#ffd1e3]/70 to-[#cfe8ff]" />
        )}

        {!errored ? (
          <img
            src={artwork.src}
            alt={artwork.alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onLoad={() => setLoaded(true)}
            onError={() => setErrored(true)}
            className={`ken-burns h-full w-full object-cover transition-[opacity,filter,transform] duration-700 ${
              loaded ? 'opacity-100 blur-0' : 'opacity-0 blur-md'
            }`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#ffe58f] via-[#ffd1e3] to-[#cfe8ff] p-6 text-center">
            <span className="font-display text-xl font-bold text-[#2a2540]">{artwork.title}</span>
            <span className="mt-2 text-xs text-[#5c5775]">{artwork.medium}</span>
          </div>
        )}

        {/* Gentle veil clearing on hover */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#2a2540]/35 via-transparent to-transparent transition-opacity duration-500 group-hover:opacity-0"
        />

        <span
          aria-hidden="true"
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-lg border border-white/80 bg-white/85 text-[#2a2540] opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100"
        >
          <Expand className="h-4 w-4" />
        </span>
      </div>

      {/* Museum Label Footer (Zero-Pill Unboxed Metadata) */}
      <div className="relative z-10 mt-3 flex flex-col gap-1 px-1">
        <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5c5775] dark:text-[#c4bdd8]">
          <span className="font-mono-num text-[#5c5775] dark:text-[#ffe58f]">
            {String(index + 1).padStart(2, '0')} · {artwork.edition}
          </span>
          <span className="font-mono-num font-bold text-[#2a2540] dark:text-[#ffd1e3]">
            {artwork.price}
          </span>
        </div>

        <h3 className="font-display text-xl font-bold tracking-tight text-[#2a2540] transition-colors group-hover:text-[#b45309] dark:text-[#f8f4fb] dark:group-hover:text-[var(--glow-color)]">
          {artwork.title}
        </h3>

        <p className="text-xs text-[#5c5775] dark:text-[#c4bdd8]">
          {artwork.artist} · {artwork.year}
        </p>
      </div>
    </button>
  );
}

export default function LuxuryGallerySection({
  paintings,
  onSelectArtwork,
}: LuxuryGallerySectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [translateX, setTranslateX] = useState(0);

  useEffect(() => {
    let ticking = false;

    const updateHorizontal = () => {
      ticking = false;
      if (window.innerWidth < 1024) {
        setTranslateX(0);
        return;
      }
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const rect = section.getBoundingClientRect();
      const scrollable = section.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;

      const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
      const maxShift = Math.max(0, track.scrollWidth - window.innerWidth + 128);
      setTranslateX(-progress * maxShift);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateHorizontal);
      }
    };

    updateHorizontal();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [paintings.length]);

  return (
    <section
      id="paintings"
      ref={sectionRef}
      aria-label="Luxury Contemporary Paintings Gallery"
      className="relative z-10 lg:h-[300vh]"
    >
      <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:overflow-hidden py-20 lg:py-0">
        {/* Section Heading */}
        <div className="mx-auto mb-10 w-full max-w-7xl px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#ffd1e3]/75 pb-6 dark:border-[#8ec9ff]/20 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#5c5775] dark:text-[#cfe8ff]">
                Permanent Wing · Pearl &amp; Pastel Oil
              </p>
              <h2 className="glitch-hover reveal-block mt-2 font-display text-4xl font-black tracking-tight text-[#2a2540] dark:text-[#f8f4fb] sm:text-5xl">
                Luxury Paintings
              </h2>
            </div>
            <p className="max-w-sm text-sm text-[#5c5775] dark:text-[#c4bdd8]">
              Hover to illuminate texture and tilt in three dimensions. Click any framed canvas to enter full inspection.
            </p>
          </div>
        </div>

        {/* Horizontal Track */}
        <div className="overflow-x-auto px-4 pb-6 lg:overflow-visible lg:px-16 lg:pb-0">
          <div
            ref={trackRef}
            className="flex gap-7 lg:gap-10"
            style={{
              transform: `translate3d(${translateX.toFixed(1)}px, 0, 0)`,
              transition: 'transform 90ms linear',
              willChange: 'transform',
            }}
          >
            {paintings.map((item, idx) => (
              <PaintingCard
                key={item.id}
                artwork={item}
                index={idx}
                onSelect={onSelectArtwork}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
