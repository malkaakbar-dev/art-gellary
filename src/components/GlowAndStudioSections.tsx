import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Moon, Palette, Sun } from 'lucide-react';
import { ARTIST_STUDIO_CONFIG, GLOW_THEMES, GlowTheme } from '../config/artworks';
import { triggerSparkleBurst } from './SparkleAndCursorLayer';

interface GlowAndStudioSectionsProps {
  activeTheme: GlowTheme;
  onSelectTheme: (theme: GlowTheme) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export default function GlowAndStudioSections({
  activeTheme,
  onSelectTheme,
  darkMode,
  onToggleDarkMode,
}: GlowAndStudioSectionsProps) {
  const [activeHotspot, setActiveHotspot] = useState(ARTIST_STUDIO_CONFIG.hotspots[0].id);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const [secondsLeft, setSecondsLeft] = useState(3 * 86400 + 14 * 3600 + 22 * 60 + 9);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 3 * 86400));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const days = String(Math.floor(secondsLeft / 86400)).padStart(2, '0');
  const hours = String(Math.floor((secondsLeft % 86400) / 3600)).padStart(2, '0');
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const selectedTool =
    ARTIST_STUDIO_CONFIG.hotspots.find((h) => h.id === activeHotspot) ||
    ARTIST_STUDIO_CONFIG.hotspots[0];

  const handleRsvp = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    const rect = e.currentTarget.getBoundingClientRect();
    triggerSparkleBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 32);
    setSubmitted(true);
    setEmail('');
  };

  return (
    <>
      {/* Section 9: Pick Your Glow + Optional Deep Navy Dark Mode Toggle */}
      <section
        id="glow"
        aria-label="Pick Your Pastel Atmosphere"
        className="relative z-10 border-y border-[#ffd1e3]/75 bg-white/55 py-20 backdrop-blur-md transition-colors duration-500 dark:border-[#8ec9ff]/18 dark:bg-[#111833]/75 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-4">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-[#5c5775] dark:text-[#cfe8ff]">
                  <Palette className="h-4 w-4 text-[var(--glow-color)]" aria-hidden="true" />
                  Atmosphere Synthesizer
                </p>

                <button
                  type="button"
                  onClick={(e) => {
                    triggerSparkleBurst(e.clientX, e.clientY, 20);
                    onToggleDarkMode();
                  }}
                  aria-pressed={darkMode}
                  aria-label={darkMode ? 'Switch to Soft Pearl light mode' : 'Switch to Deep Navy dark mode'}
                  className="inline-flex min-h-[36px] items-center gap-2 rounded-full border border-[#a9b8ff]/50 bg-white/80 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2a2540] transition-colors hover:border-[var(--glow-color)] dark:border-[#8ec9ff]/30 dark:bg-[#192347] dark:text-[#f8f4fb] whitespace-nowrap"
                >
                  {darkMode ? (
                    <>
                      <Sun className="h-3.5 w-3.5 text-[#ffd1e3]" aria-hidden="true" />
                      <span>Pearl Light</span>
                    </>
                  ) : (
                    <>
                      <Moon className="h-3.5 w-3.5 text-[#6ec1ff]" aria-hidden="true" />
                      <span>Navy Night</span>
                    </>
                  )}
                </button>
              </div>

              <h2 className="glitch-hover reveal-block mt-3 font-display text-4xl font-black tracking-tight text-[#2a2540] dark:text-[#f8f4fb] sm:text-5xl">
                Pick Your Glow
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#5c5775] dark:text-[#c4bdd8] sm:text-base">
                Tune the exhibition atmosphere in real time. Selecting a pastel tint shifts every
                drifting oval, sparkle trail, Three.js pearl rim, and holographic sheen across the museum.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:col-span-6">
              {GLOW_THEMES.map((theme) => {
                const isActive = theme.id === activeTheme.id;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={(e) => {
                      triggerSparkleBurst(e.clientX, e.clientY, 26);
                      onSelectTheme(theme);
                    }}
                    aria-pressed={isActive}
                    className={`group flex min-h-[112px] flex-col items-center justify-center gap-3 rounded-2xl border p-4 text-center backdrop-blur-md transition-all duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--glow-color)] ${
                      isActive
                        ? 'bg-white/95 dark:bg-[#1a2448]'
                        : 'bg-white/65 hover:bg-white/90 dark:bg-[#141c38]/75 dark:hover:bg-[#1a2448]'
                    }`}
                    style={{
                      borderColor: isActive ? theme.hex : 'rgba(169, 184, 255, 0.35)',
                      boxShadow: isActive ? `0 12px 30px rgba(${theme.rgb}, 0.32)` : 'none',
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className="h-10 w-10 rounded-xl border-2 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110"
                      style={{
                        backgroundColor: `rgba(${theme.rgb}, 0.28)`,
                        borderColor: theme.hex,
                        boxShadow: `0 0 18px rgba(${theme.rgb}, 0.68)`,
                      }}
                    />
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2a2540] dark:text-[#f8f4fb]">
                      {theme.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section 10: Artist Studio Teaser (Box Frame + Interactive Tool Hotspots) */}
      <section
        id="studio"
        aria-label="Artist Studio Atelier"
        className="relative z-10 py-24 sm:py-32"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-8 lg:grid-cols-12">
          {/* Glowing Glass Box Studio Frame with Tool Hotspots */}
          <div className="flex justify-center lg:col-span-6">
            <div className="relative h-[430px] w-[340px] sm:h-[520px] sm:w-[410px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-3xl border-2 border-[#facc15]/60 -rotate-3"
                style={{ boxShadow: '0 0 36px rgba(250, 204, 21, 0.25)' }}
              />
              <div
                className="relative h-full w-full overflow-hidden rounded-3xl border-2 border-white/90 bg-[#fff3b0] dark:bg-[#141c38]"
                style={{
                  boxShadow:
                    '0 28px 70px rgba(250, 204, 21, 0.25), 0 0 40px rgba(var(--glow-rgb), 0.3)',
                }}
              >
                <img
                  src={ARTIST_STUDIO_CONFIG.src}
                  alt={ARTIST_STUDIO_CONFIG.alt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2a2540]/35 via-transparent to-transparent"
                />

                {/* Interactive Studio Tool Hotspots */}
                {ARTIST_STUDIO_CONFIG.hotspots.map((spot) => {
                  const selected = spot.id === activeHotspot;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={(e) => {
                        triggerSparkleBurst(e.clientX, e.clientY, 16);
                        setActiveHotspot(spot.id);
                      }}
                      onMouseEnter={() => setActiveHotspot(spot.id)}
                      aria-label={`Inspect studio tool: ${spot.label}`}
                      aria-pressed={selected}
                      className="group absolute -translate-x-1/2 -translate-y-1/2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--glow-color)]"
                      style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                    >
                      <span
                        aria-hidden="true"
                        className="absolute -inset-2.5 rounded-lg animate-ping opacity-60"
                        style={{ backgroundColor: 'var(--glow-color)' }}
                      />
                      <span
                        className="relative flex h-7 w-7 items-center justify-center rounded-lg border-2 border-white text-[11px] font-bold transition-transform duration-200 group-hover:scale-110"
                        style={{
                          backgroundColor: selected ? 'var(--glow-color)' : '#2a2540',
                          color: selected ? '#2a2540' : '#ffffff',
                          boxShadow: '0 0 18px rgba(var(--glow-rgb), 0.85)',
                        }}
                      >
                        +
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Studio Monograph + Active Tool Tooltip Detail */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#5c5775] dark:text-[#ffe58f]">
              Inside the Atelier
            </p>
            <h2 className="glitch-hover reveal-block mt-2 font-display text-4xl font-black tracking-tight text-[#2a2540] dark:text-[#f8f4fb] sm:text-5xl">
              {ARTIST_STUDIO_CONFIG.name}
            </h2>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#5c5775] dark:text-[#ffd1e3]">
              {ARTIST_STUDIO_CONFIG.role}
            </p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5c5775] dark:text-[#c4bdd8]">
              {ARTIST_STUDIO_CONFIG.bio}
            </p>

            {/* Tool Selection Buttons & Active Detail */}
            <div className="mt-8 flex flex-wrap gap-2">
              {ARTIST_STUDIO_CONFIG.hotspots.map((spot) => {
                const selected = spot.id === activeHotspot;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveHotspot(spot.id)}
                    className={`min-h-[40px] rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] backdrop-blur-md transition-colors whitespace-nowrap ${
                      selected
                        ? 'border-[var(--glow-color)] bg-[rgba(var(--glow-rgb),0.2)] text-[#2a2540] dark:text-[#f8f4fb]'
                        : 'border-[#ffe58f] bg-white/70 text-[#5c5775] hover:text-[#2a2540] dark:border-[#8ec9ff]/25 dark:bg-[#141c38]/70 dark:text-[#c4bdd8] dark:hover:text-[#f8f4fb]'
                    }`}
                  >
                    {spot.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 rounded-2xl border border-[#ffe58f]/85 bg-white/80 p-6 backdrop-blur-md dark:border-[#8ec9ff]/20 dark:bg-[#141c38]/80">
              <span className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.22em] text-[#b45309] dark:text-[#ffe58f]">
                Studio Instrument
              </span>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#2a2540] dark:text-[#f8f4fb]">
                {selectedTool.label}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5c5775] dark:text-[#c4bdd8]">
                {selectedTool.detail}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 11: Oversized Exhibition CTA + Countdown + Private Preview Input */}
      <section
        id="exhibition"
        aria-label="Enter the Exhibition"
        className="relative z-10 border-t border-[#ffe58f]/75 py-24 text-center dark:border-[#8ec9ff]/18 sm:py-32"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <p className="font-mono-num text-xs font-semibold uppercase tracking-[0.3em] text-[#5c5775] dark:text-[#ffe58f]">
            Next Exhibition in {days} Days · {hours}H : {mins}M : {secs}S
          </p>

          <a
            href="#paintings"
            onClick={(e) => triggerSparkleBurst(e.clientX, e.clientY, 34)}
            className="exhibition-outline-cta group mt-6 inline-block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--glow-color)]"
          >
            <span className="exhibition-outline-text block font-display text-[clamp(2.5rem,7.2vw,6.2rem)] font-black uppercase leading-[0.95] tracking-tight">
              ENTER THE EXHIBITION
            </span>
          </a>

          <p className="mx-auto mt-6 max-w-lg text-sm text-[#5c5775] dark:text-[#c4bdd8]">
            Receive private catalogue access and early acquisition priority 48 hours prior to public opening.
          </p>

          <form
            onSubmit={handleRsvp}
            className="mx-auto mt-8 flex max-w-md flex-col items-stretch gap-3 sm:flex-row"
          >
            <label htmlFor="rsvp-email" className="sr-only">
              Collector email address
            </label>
            <input
              id="rsvp-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="collector@atelier.com"
              className="min-h-[48px] flex-1 rounded-full border border-[#ffe58f] bg-white/85 px-5 text-sm text-[#2a2540] backdrop-blur-md placeholder:text-[#7c7894] focus:border-[var(--glow-color)] focus:outline-none dark:border-[#8ec9ff]/30 dark:bg-[#141c38]/85 dark:text-[#f8f4fb] dark:placeholder:text-[#c4bdd8]/60"
            />
            <button
              type="submit"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/85 px-7 text-xs font-bold uppercase tracking-[0.2em] text-[#2a2540] transition-transform duration-200 hover:scale-[1.03] whitespace-nowrap"
              style={{
                background:
                  'linear-gradient(135deg, #ffe58f 0%, #ffd1e3 52%, #cfe8ff 100%)',
                boxShadow:
                  '0 10px 26px rgba(var(--glow-rgb), 0.35), 0 0 18px rgba(var(--glow-secondary-rgb), 0.3)',
              }}
            >
              <span>Request Pass</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>

          {submitted && (
            <p
              role="status"
              className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#2a2540] dark:text-[#ffe58f]"
            >
              <Check className="h-4 w-4 text-[var(--glow-color)]" aria-hidden="true" />
              Invitation registered for Season IV Private View
            </p>
          )}
        </div>
      </section>

      {/* Section 12: Minimal Uppercase Footer */}
      <footer className="relative z-10 border-t border-[#ffe58f]/75 bg-[#fffcf2]/88 py-10 backdrop-blur-md dark:border-[#8ec9ff]/18 dark:bg-[#0b1020]/90">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#5c5775] dark:text-[#c4bdd8] sm:flex-row sm:px-8">
          <span className="font-display text-sm font-black tracking-[0.14em] text-[#2a2540] dark:text-[#f8f4fb]">
            ART WORLD
          </span>

          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center justify-center gap-6">
            <a href="#paintings" className="transition-colors hover:text-[#2a2540] dark:hover:text-[#f8f4fb]">
              Paintings
            </a>
            <a href="#story" className="transition-colors hover:text-[#2a2540] dark:hover:text-[#f8f4fb]">
              Story
            </a>
            <a href="#orbit" className="transition-colors hover:text-[#2a2540] dark:hover:text-[#f8f4fb]">
              Orbit
            </a>
            <a href="#sketchbook" className="transition-colors hover:text-[#2a2540] dark:hover:text-[#f8f4fb]">
              Sketchbook
            </a>
            <a href="#studio" className="transition-colors hover:text-[#2a2540] dark:hover:text-[#f8f4fb]">
              Studio
            </a>
          </nav>

          <div className="flex items-center gap-5">
            <a
              href="#exhibition"
              className="transition-colors hover:text-[var(--glow-color)]"
            >
              Instagram
            </a>
            <a
              href="#exhibition"
              className="transition-colors hover:text-[var(--glow-color)]"
            >
              Artsy
            </a>
            <span className="text-[#7c7894]">© 2026</span>
          </div>
        </div>
      </footer>
    </>
  );
}
