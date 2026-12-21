import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import ArtWorldTitle from './ArtWorldTitle';
import { ArtworkItem, GlowTheme } from '../config/artworks';
import { triggerSparkleBurst } from './SparkleAndCursorLayer';

interface HeroSectionProps {
  featuredPainting: ArtworkItem;
  theme: GlowTheme;
  entered: boolean;
  onSelectArtwork: (artwork: ArtworkItem) => void;
}

interface SunDust {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  twinkle: number;
  tint: 'yellow' | 'pink' | 'blue' | 'white';
}

export default function HeroSection({
  featuredPainting,
  entered,
  onSelectArtwork,
}: HeroSectionProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const dustCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, px: 0, py: 0 });
  const [imgError, setImgError] = useState(false);

  // Soft falling sunlit yellow, blush pink & baby blue box-glitter dust in Hero
  useEffect(() => {
    const canvas = dustCanvasRef.current;
    const container = heroRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;

    let width = (canvas.width = container.clientWidth);
    let height = (canvas.height = container.clientHeight);

    const count = prefersReducedMotion ? 18 : isMobile ? 42 : 95;
    const dust: SunDust[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: 0.32 + Math.random() * 0.72,
      size: 1.4 + Math.random() * 2.5,
      alpha: 0.42 + Math.random() * 0.55,
      twinkle: Math.random() * Math.PI * 2,
      tint:
        i % 4 === 0
          ? 'yellow'
          : i % 4 === 1
            ? 'pink'
            : i % 4 === 2
              ? 'blue'
              : 'white',
    }));

    const onResize = () => {
      if (!container || !canvas) return;
      width = canvas.width = container.clientWidth;
      height = canvas.height = container.clientHeight;
    };

    window.addEventListener('resize', onResize, { passive: true });
    let rafId = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < dust.length; i++) {
        const d = dust[i];
        if (!prefersReducedMotion) {
          d.x += d.vx + Math.sin(d.twinkle * 0.6) * 0.2;
          d.y += d.vy;
          d.twinkle += 0.04;
          if (d.y > height + 10) {
            d.y = -10;
            d.x = Math.random() * width;
          }
          if (d.x < -10) d.x = width + 10;
          if (d.x > width + 10) d.x = -10;
        }
        const a = d.alpha * (0.55 + 0.45 * Math.sin(d.twinkle));
        ctx.fillStyle =
          d.tint === 'yellow'
            ? `rgba(250, 204, 21, ${a.toFixed(3)})`
            : d.tint === 'pink'
              ? `rgba(255, 143, 196, ${a.toFixed(3)})`
              : d.tint === 'blue'
                ? `rgba(110, 193, 255, ${a.toFixed(3)})`
                : `rgba(255, 255, 255, ${a.toFixed(3)})`;
        ctx.shadowColor =
          d.tint === 'yellow'
            ? 'rgba(250, 204, 21, 0.85)'
            : d.tint === 'pink'
              ? 'rgba(255, 158, 199, 0.8)'
              : 'rgba(142, 201, 255, 0.8)';
        ctx.shadowBlur = 7;
        ctx.save();
        ctx.translate(d.x, d.y);
        ctx.rotate(d.twinkle * 0.5);
        ctx.fillRect(-d.size * 0.6, -d.size * 0.6, d.size * 1.2, d.size * 1.2);
        ctx.restore();
      }
      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    render();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -ny * 10,
      ry: nx * 12,
      px: nx * 24,
      py: ny * 18,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, px: 0, py: 0 });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 [perspective:1400px]"
    >
      {/* Falling Sunlit Yellow, Blush Pink & Sky Blue Dust Sprinkle Layer */}
      <canvas
        ref={dustCanvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] h-full w-full"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-8 lg:grid-cols-12">
        {/* Left Column: Giant Pearly ART WORLD Title + Curatorial Intro + Fill-Slide CTA */}
        <div
          className="lg:col-span-7 transition-transform duration-300 ease-out"
          style={{
            transform: `translate3d(${(tilt.px * -0.45).toFixed(1)}px, ${(tilt.py * -0.45).toFixed(1)}px, 0)`,
          }}
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.32em] text-[#5c5775] dark:text-[#ffe58f]">
            Season IV · Contemporary Paintings &amp; Ink Studies
          </p>

          <h1 className="sr-only">ART WORLD — Pastel Luxury Contemporary Art Gallery</h1>
          <ArtWorldTitle size="xl" showReflection revealed={entered} />

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5c5775] dark:text-[#c4bdd8] sm:text-lg">
            Where golden-yellow light meets blush pearl impasto. Wander through floating architectural
            light boxes, spatial glass chambers, and hand-drawn anime folios.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <a
              href="#paintings"
              onClick={(e) => triggerSparkleBurst(e.clientX, e.clientY, 24)}
              className="group relative inline-flex min-h-[48px] items-center gap-3 overflow-hidden rounded-full border border-white/85 bg-gradient-to-r from-[#ffe58f] via-[#ffd1e3] to-[#cfe8ff] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-[#2a2540] transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--glow-color)] whitespace-nowrap"
              style={{
                boxShadow:
                  '0 10px 30px rgba(var(--glow-rgb), 0.35), 0 0 22px rgba(var(--glow-secondary-rgb), 0.25)',
              }}
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 -translate-x-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0"
                style={{
                  background:
                    'linear-gradient(90deg, var(--glow-color) 0%, var(--glow-secondary) 52%, #6ec1ff 100%)',
                }}
              />
              <span className="relative z-10">Explore Collection</span>
              <ArrowUpRight
                className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href="#story"
              className="text-xs font-semibold uppercase tracking-[0.22em] text-[#2a2540] transition-colors hover:text-[var(--glow-color)] dark:text-[#ffe58f] whitespace-nowrap"
            >
              Enter 3D Story
            </a>
          </div>
        </div>

        {/* Right Column: Floating 3D Box-Framed Painting + Orbiting Glowing Yellow/Pink/Blue Boxes */}
        <div className="relative flex items-center justify-center lg:col-span-5">
          <div
            className="relative flex h-[430px] w-[320px] items-center justify-center transition-transform duration-300 ease-out sm:h-[510px] sm:w-[390px]"
            style={{
              transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
              transformStyle: 'preserve-3d',
            }}
          >
            {/* Outer Glowing Orbiting Glass Box Frames */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 rounded-3xl border-2 opacity-85 animate-[spin_26s_linear_infinite]"
              style={{
                borderColor: 'rgba(250, 204, 21, 0.72)',
                boxShadow: '0 0 40px rgba(250, 204, 21, 0.35)',
                transform: 'translateZ(-30px) rotate(-10deg)',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-2 rounded-3xl border-2 border-dashed opacity-75 animate-[spin_20s_linear_infinite_reverse]"
              style={{
                borderColor: 'rgba(var(--glow-secondary-rgb), 0.72)',
                transform: 'translateZ(20px) rotate(8deg)',
              }}
            />

            {/* Floating 3D Box Artwork Frame */}
            <button
              type="button"
              onClick={(e) => {
                triggerSparkleBurst(e.clientX, e.clientY, 26);
                onSelectArtwork(featuredPainting);
              }}
              aria-label={`Inspect featured painting ${featuredPainting.title}`}
              className="group relative h-full w-full overflow-hidden rounded-3xl border-2 border-white/90 bg-[#fff3b0] text-left transition-transform duration-700 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--glow-color)] dark:bg-[#141c38]"
              style={{
                boxShadow:
                  '0 28px 70px rgba(250, 204, 21, 0.28), 0 0 42px rgba(var(--glow-secondary-rgb), 0.28)',
                transform: 'translateZ(35px)',
              }}
            >
              {!imgError ? (
                <img
                  src={featuredPainting.src}
                  alt={featuredPainting.alt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="ken-burns h-full w-full object-cover transition-transform duration-700"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#ffe58f] via-[#ffd1e3] to-[#cfe8ff] p-8 text-center">
                  <span className="font-display text-2xl font-bold text-[#2a2540]">
                    {featuredPainting.title}
                  </span>
                </div>
              )}

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#2a2540]/75 via-[#2a2540]/10 to-transparent transition-opacity duration-500 group-hover:opacity-25"
              />

              <div className="absolute bottom-7 left-0 right-0 px-8 text-center">
                <span className="block font-mono-num text-[11px] uppercase tracking-[0.22em] text-[#ffe58f]">
                  {featuredPainting.edition} · {featuredPainting.price}
                </span>
                <span className="mt-1 block font-display text-xl font-bold text-white">
                  {featuredPainting.title}
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Animated Box Scroll Indicator */}
      <a
        href="#marquee"
        aria-label="Scroll down to gallery"
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#5c5775] transition-colors hover:text-[var(--glow-color)] dark:text-[#ffe58f]"
      >
        <span>Scroll</span>
        <span
          className="flex h-9 w-7 items-center justify-center rounded-lg border border-[rgba(var(--glow-rgb),0.65)] bg-white/80 backdrop-blur-md dark:bg-[#141c38]/80"
          style={{ boxShadow: '0 0 16px rgba(var(--glow-rgb), 0.35)' }}
        >
          <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[var(--glow-color)]" aria-hidden="true" />
        </span>
      </a>
    </section>
  );
}
