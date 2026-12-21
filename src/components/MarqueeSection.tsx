const TICKER_ITEMS = [
  'Modern Masters',
  'Original Sketches',
  'Limited Editions',
  'Golden Light Boxes',
  'Hand-Drawn Manga Folios',
  'Private Curations',
];

export default function MarqueeSection() {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <section
      id="marquee"
      aria-label="Exhibition highlights"
      className="relative z-10 my-6 overflow-hidden border-y border-[#ffd966]/70 bg-gradient-to-r from-[#fff3b0]/90 via-[#ffeaf3]/92 to-[#cfe8ff]/90 py-5 backdrop-blur-md -rotate-[1.25deg] scale-[1.02] dark:border-[#ffe58f]/25 dark:from-[#1b2138]/90 dark:via-[#1e2545]/95 dark:to-[#131a35]/90"
      style={{
        boxShadow:
          '0 14px 40px rgba(250, 204, 21, 0.18), 0 0 28px rgba(255, 143, 196, 0.16)',
      }}
    >
      <div className="animate-marquee items-center">
        {repeated.map((label, idx) => (
          <div key={idx} className="flex items-center">
            <span className="px-6 font-display text-xl font-bold uppercase tracking-[0.14em] text-[#2a2540] dark:text-[#f8f4fb] sm:px-9 sm:text-2xl">
              {label}
            </span>
            <span
              aria-hidden="true"
              className="inline-block h-3.5 w-3.5 rotate-45 rounded-[3px] border-[1.75px]"
              style={{
                borderColor:
                  idx % 3 === 0
                    ? '#facc15'
                    : idx % 3 === 1
                      ? 'var(--glow-secondary)'
                      : '#6ec1ff',
                boxShadow:
                  idx % 3 === 0
                    ? '0 0 12px rgba(250, 204, 21, 0.85)'
                    : '0 0 12px rgba(var(--glow-secondary-rgb), 0.75)',
              }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
