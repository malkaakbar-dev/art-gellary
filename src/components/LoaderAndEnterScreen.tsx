import { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import ArtWorldTitle from './ArtWorldTitle';
import { triggerSparkleBurst } from './SparkleAndCursorLayer';

interface LoaderAndEnterScreenProps {
  onEnter: (withSound: boolean) => void;
}

export default function LoaderAndEnterScreen({ onEnter }: LoaderAndEnterScreenProps) {
  const [progress, setProgress] = useState(0);
  const [curtainOpen, setCurtainOpen] = useState(false);
  const [loaderDone, setLoaderDone] = useState(false);
  const [entering, setEntering] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setProgress(100);
      setCurtainOpen(true);
      setLoaderDone(true);
      return;
    }

    const duration = 1100;
    const start = performance.now();
    let rafId = 0;
    let finished = false;

    const finishLoader = () => {
      if (finished) return;
      finished = true;
      setProgress(100);
      setTimeout(() => {
        setCurtainOpen(true);
        setTimeout(() => {
          setLoaderDone(true);
        }, 780);
      }, 150);
    };

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 2.5);
      const val = Math.round(eased * 100);
      setProgress(val);

      if (t < 1 && !finished) {
        rafId = requestAnimationFrame(tick);
      } else {
        finishLoader();
      }
    };

    rafId = requestAnimationFrame(tick);
    const safetyTimer = window.setTimeout(finishLoader, 1600);
    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(safetyTimer);
    };
  }, []);

  const handleChoice = (withSound: boolean, e: React.MouseEvent<HTMLButtonElement>) => {
    triggerSparkleBurst(e.clientX, e.clientY, 28);
    setEntering(true);
    setTimeout(() => {
      onEnter(withSound);
    }, 520);
  };

  const formattedCount = String(progress).padStart(3, '0');

  return (
    <>
      {/* Enter Screen Overlay */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Enter ART WORLD Exhibition"
        className={`fixed inset-0 z-[85] flex flex-col items-center justify-center bg-[#fffcf2]/95 px-6 text-center transition-all duration-700 dark:bg-[#0b1020]/95 ${
          entering ? 'pointer-events-none scale-105 opacity-0' : 'opacity-100'
        }`}
      >
        {/* Soft sunlit yellow, blush pink & sky blue gradient wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 26% 28%, rgba(255, 229, 143, 0.55), transparent 55%), radial-gradient(circle at 74% 38%, rgba(255, 209, 227, 0.5), transparent 55%), radial-gradient(circle at 50% 80%, rgba(207, 232, 255, 0.55), transparent 55%)',
          }}
        />

        {/* Decorative rotating glowing glass box frame behind enter screen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-[320px] w-[320px] rotate-6 rounded-3xl border-2 bg-white/35 backdrop-blur-sm dark:bg-[#131b36]/40 sm:h-[400px] sm:w-[400px]"
          style={{
            borderColor: 'rgba(var(--glow-rgb), 0.6)',
            boxShadow:
              '0 0 65px rgba(var(--glow-rgb), 0.28), inset 0 0 42px rgba(var(--glow-secondary-rgb), 0.25)',
          }}
        />

        <div className="relative z-10 flex max-w-2xl flex-col items-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.34em] text-[#5c5775] dark:text-[#ffe58f]">
            Step inside
          </p>

          <ArtWorldTitle size="md" revealed={curtainOpen} />

          <p className="mt-6 max-w-md text-sm leading-relaxed text-[#5c5775] dark:text-[#c4bdd8]">
            A sunlit luxury art gallery of luminous pearl canvases, golden-yellow light boxes, and hand-drawn anime studies.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={(e) => handleChoice(true, e)}
              className="group relative flex min-h-[48px] items-center gap-3 overflow-hidden rounded-full border border-white/85 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-[#2a2540] transition-transform duration-200 hover:scale-[1.04] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--glow-color)] whitespace-nowrap"
              style={{
                background:
                  'linear-gradient(135deg, #ffe58f 0%, #ffd1e3 52%, #cfe8ff 100%)',
                boxShadow:
                  '0 10px 30px rgba(var(--glow-rgb), 0.38), 0 0 18px rgba(var(--glow-secondary-rgb), 0.35)',
              }}
            >
              <Volume2 className="h-4 w-4 text-[#2a2540]" aria-hidden="true" />
              <span>With sound</span>
            </button>

            <button
              type="button"
              onClick={(e) => handleChoice(false, e)}
              className="flex min-h-[48px] items-center gap-3 rounded-full border border-[#ffd966]/70 bg-white/80 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#2a2540] backdrop-blur-md transition-all duration-200 hover:border-[var(--glow-color)] hover:bg-white dark:border-[#8ec9ff]/30 dark:bg-[#141c38]/80 dark:text-[#f8f4fb] whitespace-nowrap"
            >
              <VolumeX className="h-4 w-4" aria-hidden="true" />
              <span>Silent</span>
            </button>
          </div>
        </div>
      </div>

      {/* Loader + Sliding Two-Half Sunlit Pastel Gallery Curtain */}
      {!loaderDone && (
        <div
          aria-hidden={curtainOpen}
          className="pointer-events-none fixed inset-0 z-[90] overflow-hidden"
        >
          <div
            className="absolute bottom-0 left-0 top-0 w-1/2 border-r border-[rgba(var(--glow-rgb),0.35)] bg-[#fffcf2] transition-transform duration-[850ms] ease-[cubic-bezier(0.77,0,0.175,1)] dark:bg-[#0b1020]"
            style={{
              backgroundImage:
                'radial-gradient(circle at 100% 50%, rgba(255, 229, 143, 0.5), transparent 72%)',
              transform: curtainOpen ? 'translateX(-100%)' : 'translateX(0%)',
            }}
          />

          <div
            className="absolute bottom-0 right-0 top-0 w-1/2 border-l border-[rgba(var(--glow-secondary-rgb),0.35)] bg-[#fffcf2] transition-transform duration-[850ms] ease-[cubic-bezier(0.77,0,0.175,1)] dark:bg-[#0b1020]"
            style={{
              backgroundImage:
                'radial-gradient(circle at 0% 50%, rgba(255, 209, 227, 0.48), transparent 72%)',
              transform: curtainOpen ? 'translateX(100%)' : 'translateX(0%)',
            }}
          />

          <div
            className={`relative z-10 flex h-full w-full flex-col items-center justify-center px-6 transition-opacity duration-300 ${
              curtainOpen ? 'opacity-0' : 'opacity-100'
            }`}
          >
            <span className="mb-3 text-[11px] font-semibold uppercase tracking-[0.35em] text-[#5c5775] dark:text-[#ffe58f]">
              Curating Exhibition
            </span>
            <div
              className="font-mono-num text-[clamp(4.5rem,14vw,9.5rem)] font-semibold leading-none tracking-tight neon-text-glow"
              style={{
                backgroundImage:
                  'linear-gradient(135deg, #facc15 0%, #ff8fc4 50%, #6ec1ff 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              {formattedCount}
            </div>
            <div className="mt-8 h-[3px] w-64 max-w-[72vw] overflow-hidden rounded-full bg-[#ffe58f]/60 dark:bg-white/15">
              <div
                className="h-full transition-[width] duration-75"
                style={{
                  width: `${progress}%`,
                  background:
                    'linear-gradient(90deg, #facc15 0%, #ff8fc4 50%, #6ec1ff 100%)',
                  boxShadow: '0 0 14px rgba(var(--glow-rgb), 0.75)',
                }}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
