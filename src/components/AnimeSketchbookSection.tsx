import { useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { ArtworkItem } from '../config/artworks';
import { triggerSparkleBurst } from './SparkleAndCursorLayer';

interface AnimeSketchbookSectionProps {
  sketches: ArtworkItem[];
  onSelectArtwork: (artwork: ArtworkItem) => void;
}

export default function AnimeSketchbookSection({
  sketches,
  onSelectArtwork,
}: AnimeSketchbookSectionProps) {
  const [activePage, setActivePage] = useState(0);
  const [flipDirection, setFlipDirection] = useState<'next' | 'prev' | null>(null);
  const [isColoredPreview, setIsColoredPreview] = useState(false);

  const current = sketches[activePage] || sketches[0];
  if (!current) return null;

  const flipTo = (nextIdx: number, dir: 'next' | 'prev', e: React.MouseEvent<HTMLButtonElement>) => {
    triggerSparkleBurst(e.clientX, e.clientY, 18);
    setFlipDirection(dir);
    setTimeout(() => {
      setActivePage(nextIdx);
      setFlipDirection(null);
    }, 260);
  };

  return (
    <section
      id="sketchbook"
      aria-label="Original Anime Sketchbook Folio"
      className="relative z-10 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#ffd1e3]/75 pb-6 dark:border-[#8ec9ff]/20 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#5c5775] dark:text-[#cfe8ff]">
              Original Manga &amp; Graphite Folios
            </p>
            <h2 className="glitch-hover reveal-block mt-2 font-display text-4xl font-black tracking-tight text-[#2a2540] dark:text-[#f8f4fb] sm:text-5xl">
              Anime Sketchbook
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsColoredPreview((v) => !v)}
              className="flex min-h-[42px] items-center gap-2 rounded-full border border-[#ffd1e3] bg-white/75 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#2a2540] backdrop-blur-md transition-colors hover:border-[var(--glow-color)] dark:border-[#8ec9ff]/30 dark:bg-[#141c38]/80 dark:text-[#f8f4fb] whitespace-nowrap"
            >
              <Sparkles className="h-3.5 w-3.5 text-[var(--glow-color)]" aria-hidden="true" />
              <span>{isColoredPreview ? 'Monochrome Ink' : 'Pastel Wash'}</span>
            </button>

            <button
              type="button"
              onClick={(e) =>
                flipTo((activePage - 1 + sketches.length) % sketches.length, 'prev', e)
              }
              aria-label="Previous sketchbook page"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#ffd1e3] bg-white/75 text-[#2a2540] backdrop-blur-md transition-colors hover:border-[var(--glow-color)] dark:border-[#8ec9ff]/30 dark:bg-[#141c38]/80 dark:text-[#f8f4fb]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => flipTo((activePage + 1) % sketches.length, 'next', e)}
              aria-label="Next sketchbook page"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#ffd1e3] bg-white/75 text-[#2a2540] backdrop-blur-md transition-colors hover:border-[var(--glow-color)] dark:border-[#8ec9ff]/30 dark:bg-[#141c38]/80 dark:text-[#f8f4fb]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Open Sketchbook Desk Spread */}
        <div
          className="mt-12 rounded-3xl border border-[#ffe58f]/85 bg-gradient-to-br from-[#fff3b0]/75 via-[#ffeaf3]/85 to-[#cfe8ff]/85 p-4 backdrop-blur-md shadow-[0_32px_80px_rgba(250,204,21,0.22)] dark:border-[#ffe58f]/20 dark:from-[#121933]/90 dark:via-[#172042]/90 dark:to-[#11172f]/90 sm:p-8 lg:p-10"
          style={{ perspective: '1600px' }}
        >
          <div
            className="grid grid-cols-1 overflow-hidden rounded-2xl border border-white/85 bg-white/90 transition-transform duration-300 ease-out dark:border-[#ffe58f]/20 dark:bg-[#141c38]/95 lg:grid-cols-2"
            style={{
              transform:
                flipDirection === 'next'
                  ? 'rotateY(-14deg) scale(0.98)'
                  : flipDirection === 'prev'
                    ? 'rotateY(14deg) scale(0.98)'
                    : 'rotateY(0deg) scale(1)',
              transformStyle: 'preserve-3d',
            }}
          >
            {/* Left Page: Curatorial Monograph Notes & Folio Tabs */}
            <div className="relative flex flex-col justify-between border-b border-[#ffe58f]/65 bg-gradient-to-br from-[#fffcf2] via-white to-[#fff8fb] p-7 dark:border-[#ffe58f]/15 dark:from-[#161e3c] dark:via-[#141c38] dark:to-[#111832] sm:p-10 lg:border-b-0 lg:border-r">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 hidden w-12 bg-gradient-to-l from-[#ffe58f]/20 to-transparent lg:block"
              />

              <div>
                <div className="flex items-center justify-between font-mono-num text-xs uppercase tracking-[0.24em] text-[#5c5775] dark:text-[#c4bdd8]">
                  <span className="flex items-center gap-2 font-semibold text-[#2a2540] dark:text-[#ffe58f]">
                    <BookOpen className="h-3.5 w-3.5 text-[var(--glow-color)]" aria-hidden="true" />
                    Folio {String(activePage + 1).padStart(2, '0')} / {String(sketches.length).padStart(2, '0')}
                  </span>
                  <span>{current.edition}</span>
                </div>

                <h3 className="mt-8 font-display text-3xl font-black tracking-tight text-[#2a2540] dark:text-[#f8f4fb] sm:text-4xl">
                  {current.title}
                </h3>

                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#5c5775] dark:text-[#ffe58f]">
                  {current.artist} · {current.year}
                </p>

                <p className="mt-6 max-w-md text-sm leading-relaxed text-[#5c5775] dark:text-[#c4bdd8] sm:text-base">
                  {current.description}
                </p>

                <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-[#ffe58f]/65 pt-6 text-xs dark:border-[#ffe58f]/15">
                  <div>
                    <dt className="uppercase tracking-[0.18em] text-[#5c5775] dark:text-[#c4bdd8]">
                      Medium
                    </dt>
                    <dd className="mt-1 font-semibold text-[#2a2540] dark:text-[#f8f4fb]">
                      {current.medium}
                    </dd>
                  </div>
                  <div>
                    <dt className="uppercase tracking-[0.18em] text-[#5c5775] dark:text-[#c4bdd8]">
                      Dimensions &amp; Value
                    </dt>
                    <dd className="mt-1 font-mono-num font-semibold text-[#2a2540] dark:text-[#ffd1e3]">
                      {current.dimensions} · {current.price}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#ffe58f]/60 pt-6 dark:border-[#ffe58f]/15">
                <div className="flex items-center gap-2">
                  {sketches.map((sk, idx) => (
                    <button
                      key={sk.id}
                      type="button"
                      onClick={(e) => flipTo(idx, idx >= activePage ? 'next' : 'prev', e)}
                      className={`min-h-[36px] rounded-md px-3 py-1.5 font-mono-num text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                        idx === activePage
                          ? 'border border-[var(--glow-color)] bg-[rgba(var(--glow-rgb),0.22)] text-[#2a2540] dark:text-[#f8f4fb]'
                          : 'text-[#5c5775] hover:text-[#2a2540] dark:text-[#c4bdd8] dark:hover:text-[#f8f4fb]'
                      }`}
                    >
                      P.{String(idx + 1).padStart(2, '0')}
                    </button>
                  ))}
                </div>
                <span className="text-xs font-medium text-[#5c5775] dark:text-[#c4bdd8]">
                  Hover plate to reveal pastel wash
                </span>
              </div>
            </div>

            {/* Right Page: Pencil Draw-On Reveal + Sketch-to-Yellow-Pink-Blue Hover Plate */}
            <div className="relative flex items-center justify-center bg-[#fffdf5] p-6 dark:bg-[#0f1630] sm:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 hidden w-12 bg-gradient-to-r from-[#ffe58f]/20 to-transparent lg:block"
              />

              <button
                key={current.id}
                type="button"
                onClick={(e) => {
                  triggerSparkleBurst(e.clientX, e.clientY, 26);
                  onSelectArtwork(current);
                }}
                aria-label={`Inspect ${current.title} sketch in fullscreen`}
                className="group sketch-draw-reveal relative aspect-[3/4] w-full max-w-[420px] overflow-hidden rounded-lg border border-[#ffe58f] bg-[#fffcf2] shadow-[0_18px_45px_rgba(250,204,21,0.24)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--glow-color)] dark:border-[#ffe58f]/30"
              >
                <img
                  src={current.src}
                  alt={current.alt}
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.03] ${
                    isColoredPreview
                      ? 'grayscale-0 saturate-125 contrast-105'
                      : 'grayscale contrast-125 group-hover:grayscale-0 group-hover:saturate-125 group-hover:contrast-105'
                  }`}
                />

                {/* Soft Sunlit Yellow, Pink & Baby Blue Watercolor Tint on Hover */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 mix-blend-color transition-opacity duration-700 ${
                    isColoredPreview ? 'opacity-80' : 'opacity-0 group-hover:opacity-80'
                  }`}
                  style={{
                    background:
                      'radial-gradient(circle at 46% 38%, rgba(250, 204, 21, 0.72), rgba(255, 143, 196, 0.58) 48%, rgba(110, 193, 255, 0.5) 85%)',
                  }}
                />

                <svg
                  aria-hidden="true"
                  viewBox="0 0 300 400"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  preserveAspectRatio="none"
                >
                  <rect
                    x="8"
                    y="8"
                    width="284"
                    height="384"
                    fill="none"
                    stroke="rgba(var(--glow-rgb), 0.75)"
                    strokeWidth="1.5"
                    strokeDasharray="1340"
                    strokeDashoffset="1340"
                    className="transition-[stroke-dashoffset] duration-1000 ease-out group-hover:[stroke-dashoffset:0]"
                  />
                </svg>

                <span className="pointer-events-none absolute bottom-3 right-3 rounded-sm bg-white/90 px-2.5 py-1 font-mono-num text-[10px] font-semibold uppercase tracking-[0.2em] text-[#2a2540] backdrop-blur-sm">
                  Click to Inspect
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
