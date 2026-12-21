interface ArtWorldTitleProps {
  size?: 'sm' | 'md' | 'xl';
  showReflection?: boolean;
  revealed?: boolean;
  className?: string;
}

const LETTERS = 'ART WORLD'.split('');

export default function ArtWorldTitle({
  size = 'xl',
  showReflection = false,
  revealed = true,
  className = '',
}: ArtWorldTitleProps) {
  const sizeClass =
    size === 'xl'
      ? 'text-[clamp(3.25rem,9.2vw,8.5rem)] leading-[0.94] tracking-[-0.02em]'
      : size === 'md'
        ? 'text-[clamp(2.4rem,5.5vw,4.75rem)] leading-[0.98] tracking-[-0.015em]'
        : 'text-xl sm:text-2xl leading-none tracking-[0.04em]';

  return (
    <div
      className={`artworld-title-group relative inline-block select-none [perspective:900px] ${className}`}
      aria-label="ART WORLD"
    >
      <div className="overflow-hidden py-2">
        <div
          className={`font-display font-black uppercase whitespace-nowrap transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${sizeClass}`}
          style={{
            transform: revealed ? 'translateY(0%)' : 'translateY(115%)',
          }}
        >
          {LETTERS.map((char, idx) =>
            char === ' ' ? (
              <span key={idx} className="inline-block w-[0.26em]" aria-hidden="true">
                &nbsp;
              </span>
            ) : (
              <span
                key={idx}
                aria-hidden="true"
                className="artworld-metallic-letter"
                style={{
                  transitionDelay: `${idx * 35}ms`,
                  animationDelay: `${idx * 110}ms`,
                }}
              >
                {char}
              </span>
            )
          )}
        </div>
      </div>

      {showReflection && (
        <div
          aria-hidden="true"
          className={`artworld-reflection font-display font-black uppercase whitespace-nowrap ${sizeClass}`}
        >
          ART WORLD
        </div>
      )}
    </div>
  );
}
