import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { ArtworkItem } from '../config/artworks';
import { triggerSparkleBurst } from './SparkleAndCursorLayer';

interface OrbitGallery3DProps {
  artworks: ArtworkItem[];
  onSelectArtwork: (artwork: ArtworkItem) => void;
}

export default function OrbitGallery3D({ artworks, onSelectArtwork }: OrbitGallery3DProps) {
  const [autoSpin, setAutoSpin] = useState(true);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const angleRef = useRef(0);
  const velocityRef = useRef(0);
  const autoSpinRef = useRef(true);
  const dragRef = useRef<{ active: boolean; startX: number; lastX: number; moved: boolean }>({
    active: false,
    startX: 0,
    lastX: 0,
    moved: false,
  });

  useEffect(() => {
    autoSpinRef.current = autoSpin;
  }, [autoSpin]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const count = artworks.length;
    let rafId = 0;

    const updateCards = () => {
      const isSmall = window.innerWidth < 640;
      const rx = isSmall ? 145 : 340;
      const rz = isSmall ? 130 : 260;

      for (let i = 0; i < count; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;
        const theta = ((angleRef.current + (i * 360) / count) * Math.PI) / 180;
        const x = Math.sin(theta) * rx;
        const z = Math.cos(theta) * rz;
        const depthNorm = (z + rz) / (2 * rz);
        const scale = 0.62 + depthNorm * 0.44;
        const opacity = 0.34 + depthNorm * 0.66;
        const zIndex = Math.round(depthNorm * 100);

        el.style.zIndex = String(zIndex);
        el.style.opacity = opacity.toFixed(3);
        el.style.transform = `translate3d(${x.toFixed(1)}px, 0px, ${z.toFixed(1)}px) scale(${scale.toFixed(3)})`;
        el.style.borderColor =
          depthNorm > 0.75 ? 'var(--glow-color)' : 'rgba(207, 232, 255, 0.85)';
        el.style.boxShadow =
          depthNorm > 0.75
            ? '0 22px 52px rgba(169, 184, 255, 0.38), 0 0 34px rgba(var(--glow-rgb), 0.4)'
            : '0 14px 30px rgba(169, 184, 255, 0.22)';
      }
    };

    const loop = () => {
      if (!dragRef.current.active) {
        if (autoSpinRef.current && !prefersReducedMotion) {
          angleRef.current += 0.18;
        }
        angleRef.current += velocityRef.current;
        velocityRef.current *= 0.92;
      }
      updateCards();
      rafId = requestAnimationFrame(loop);
    };

    updateCards();
    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [artworks.length]);

  const stepBy = (deltaDeg: number) => {
    velocityRef.current += deltaDeg * 0.16;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current = {
      active: true,
      startX: e.clientX,
      lastX: e.clientX,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    if (Math.abs(e.clientX - dragRef.current.startX) > 6) {
      dragRef.current.moved = true;
    }
    dragRef.current.lastX = e.clientX;
    angleRef.current += dx * 0.35;
    velocityRef.current = dx * 0.28;
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  return (
    <section
      id="orbit"
      aria-label="3D Orbiting Oval Gallery"
      className="relative z-10 overflow-hidden py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#ffd1e3]/75 pb-6 dark:border-[#8ec9ff]/20 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#5c5775] dark:text-[#cfe8ff]">
              Spatial Ring · Drag to Orbit
            </p>
            <h2 className="glitch-hover reveal-block mt-2 font-display text-4xl font-black tracking-tight text-[#2a2540] dark:text-[#f8f4fb] sm:text-5xl">
              3D Orbit Pavilion
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => stepBy(-48)}
              aria-label="Rotate gallery ring left"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#ffd1e3] bg-white/75 text-[#2a2540] backdrop-blur-md transition-colors hover:border-[var(--glow-color)] hover:text-[var(--glow-color)] dark:border-[#8ec9ff]/30 dark:bg-[#141c38]/80 dark:text-[#f8f4fb]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => setAutoSpin((s) => !s)}
              aria-label={autoSpin ? 'Pause orbit rotation' : 'Resume orbit rotation'}
              className="flex h-11 items-center gap-2 rounded-full border border-[#ffd1e3] bg-white/75 px-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#2a2540] backdrop-blur-md transition-colors hover:border-[var(--glow-color)] dark:border-[#8ec9ff]/30 dark:bg-[#141c38]/80 dark:text-[#f8f4fb] whitespace-nowrap"
            >
              {autoSpin ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span>{autoSpin ? 'Orbiting' : 'Paused'}</span>
            </button>

            <button
              type="button"
              onClick={() => stepBy(48)}
              aria-label="Rotate gallery ring right"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#ffd1e3] bg-white/75 text-[#2a2540] backdrop-blur-md transition-colors hover:border-[var(--glow-color)] hover:text-[var(--glow-color)] dark:border-[#8ec9ff]/30 dark:bg-[#141c38]/80 dark:text-[#f8f4fb]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* 3D Elliptical Stage */}
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className="relative mt-14 flex h-[430px] w-full cursor-grab items-center justify-center select-none active:cursor-grabbing sm:h-[500px]"
          style={{ perspective: '1400px', touchAction: 'pan-y' }}
        >
          {/* Glowing pastel box floor stage */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[220px] w-[300px] rounded-3xl border-2 sm:h-[320px] sm:w-[640px]"
            style={{
              borderColor: 'rgba(var(--glow-rgb), 0.5)',
              boxShadow:
                '0 0 65px rgba(var(--glow-rgb), 0.25), inset 0 0 42px rgba(var(--glow-secondary-rgb), 0.22)',
              transform: 'rotateX(75deg) translateY(90px)',
            }}
          />

          <div
            className="relative h-full w-full"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {artworks.map((art, i) => (
              <button
                key={art.id}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                type="button"
                onClick={(e) => {
                  if (dragRef.current.moved) return;
                  triggerSparkleBurst(e.clientX, e.clientY, 26);
                  onSelectArtwork(art);
                }}
                aria-label={`Inspect ${art.title} in 3D orbit`}
                className="group absolute left-1/2 top-1/2 h-[250px] w-[195px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border-2 bg-[#fff3b0] text-left transition-[border-color] duration-300 hover:border-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--glow-color)] dark:bg-[#141c38] sm:h-[320px] sm:w-[245px]"
                style={{ willChange: 'transform, opacity' }}
              >
                <img
                  src={art.src}
                  alt={art.alt}
                  draggable={false}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#2a2540]/75 via-transparent to-transparent"
                />
                <div className="absolute bottom-5 left-3 right-3 text-center">
                  <span className="block font-display text-sm font-bold text-white sm:text-base">
                    {art.title}
                  </span>
                  <span className="font-mono-num text-[10px] uppercase tracking-[0.18em] text-[#ffe58f]">
                    {art.price}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
