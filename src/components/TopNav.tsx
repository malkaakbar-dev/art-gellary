interface TopNavProps {
  soundOn: boolean;
  onToggleSound: () => void;
}

export default function TopNav({ soundOn, onToggleSound }: TopNavProps) {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-[#ffe58f]/80 bg-[#fffcf2]/82 backdrop-blur-md transition-colors duration-500 dark:border-[#ffe58f]/20 dark:bg-[#0b1020]/82">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3 sm:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#hero"
          className="font-display text-lg font-black uppercase tracking-[0.08em] text-[#2a2540] transition-colors dark:text-[#f8f4fb] whitespace-nowrap shrink-0"
        >
          <span className="artworld-metallic-letter">ART WORLD</span>
        </a>

        {/* Zone 2: Concise Nav Links */}
        <nav aria-label="Primary Gallery Navigation" className="hidden items-center gap-7 md:flex">
          {[
            { label: 'Gallery', href: '#paintings' },
            { label: 'Story', href: '#story' },
            { label: 'Orbit', href: '#orbit' },
            { label: 'Sketchbook', href: '#sketchbook' },
            { label: 'Studio', href: '#studio' },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative text-xs font-semibold uppercase tracking-[0.18em] text-[#5c5775] transition-colors hover:text-[#2a2540] dark:text-[#c4bdd8] dark:hover:text-[#f8f4fb] whitespace-nowrap shrink-0"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute -bottom-1 left-0 h-[1.5px] w-0 transition-all duration-300 group-hover:w-full"
                style={{
                  background: 'linear-gradient(90deg, var(--glow-color), var(--glow-secondary))',
                  boxShadow: '0 0 10px rgba(var(--glow-rgb), 0.7)',
                }}
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Sound ON / OFF Equalizer Toggle */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundOn ? 'Turn gallery ambient sound off' : 'Turn gallery ambient sound on'}
            aria-pressed={soundOn}
            className="flex min-h-[40px] items-center gap-2.5 rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#2a2540] backdrop-blur-md transition-all duration-200 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--glow-color)] dark:text-[#f8f4fb] whitespace-nowrap shrink-0"
            style={{
              borderColor: soundOn ? 'var(--glow-color)' : 'rgba(169, 184, 255, 0.45)',
              backgroundColor: soundOn
                ? 'rgba(var(--glow-rgb), 0.16)'
                : 'rgba(255, 255, 255, 0.55)',
              boxShadow: soundOn
                ? '0 0 22px rgba(var(--glow-rgb), 0.32)'
                : 'none',
            }}
          >
            <span className="flex h-3.5 items-end gap-[2.5px]" aria-hidden="true">
              {[0, 150, 300, 90].map((delay, i) => (
                <span
                  key={i}
                  className={soundOn ? 'eq-bar w-[2.5px] rounded-full' : 'w-[2.5px] rounded-full'}
                  style={{
                    height: soundOn ? '100%' : `${4 + (i % 2) * 3}px`,
                    backgroundColor: soundOn
                      ? i % 2 === 0
                        ? 'var(--glow-color)'
                        : 'var(--glow-secondary)'
                      : '#7c7894',
                    animationDelay: `${delay}ms`,
                  }}
                />
              ))}
            </span>
            <span>{soundOn ? 'Sound ON' : 'Sound OFF'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
