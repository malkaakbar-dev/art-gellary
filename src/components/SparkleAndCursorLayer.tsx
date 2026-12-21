import { useEffect, useRef } from 'react';
import { GlowTheme } from '../config/artworks';

interface SparkleParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  color: string;
  shape: 'star' | 'box';
}

interface SparkleAndCursorLayerProps {
  theme: GlowTheme;
}

export function triggerSparkleBurst(x: number, y: number, count = 22) {
  window.dispatchEvent(
    new CustomEvent('artworld-sparkle-burst', {
      detail: { x, y, count },
    })
  );
}

export default function SparkleAndCursorLayer({ theme }: SparkleAndCursorLayerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const themeRef = useRef<GlowTheme>(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches && window.innerWidth >= 768;

    if (isFinePointer && !prefersReducedMotion) {
      document.body.classList.add('custom-cursor-active');
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles: SparkleParticle[] = [];
    const cursorPos = { x: width * 0.5, y: height * 0.5 };
    const targetPos = { x: width * 0.5, y: height * 0.5 };
    let cursorAngle = 0;
    let isHoverInteractive = false;
    let lastTrailTime = 0;

    const spawnBurst = (x: number, y: number, count: number) => {
      if (prefersReducedMotion) return;
      const activeTheme = themeRef.current;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
        const speed = 1.6 + Math.random() * 5.0;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.8,
          size: 1.8 + Math.random() * 3.1,
          alpha: 1,
          decay: 0.018 + Math.random() * 0.02,
          color:
            i % 4 === 0
              ? '250, 204, 21'
              : i % 4 === 1
                ? activeTheme.rgb
                : i % 4 === 2
                  ? activeTheme.secondaryRgb
                  : '110, 193, 255',
          shape: i % 2 === 0 ? 'box' : 'star',
        });
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      targetPos.x = e.clientX;
      targetPos.y = e.clientY;

      const targetEl = e.target as HTMLElement | null;
      isHoverInteractive = Boolean(
        targetEl?.closest('a, button, input, [role="button"], [data-interactive="true"]')
      );

      if (prefersReducedMotion || !isFinePointer) return;
      const now = performance.now();
      if (now - lastTrailTime > 26) {
        lastTrailTime = now;
        const activeTheme = themeRef.current;
        const roll = Math.random();
        particles.push({
          x: e.clientX + (Math.random() - 0.5) * 10,
          y: e.clientY + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * 0.8,
          vy: 0.35 + Math.random() * 0.85,
          size: 1.6 + Math.random() * 2.5,
          alpha: 0.95,
          decay: 0.025 + Math.random() * 0.02,
          color:
            roll > 0.65
              ? '250, 204, 21'
              : roll > 0.32
                ? activeTheme.rgb
                : '110, 193, 255',
          shape: Math.random() > 0.45 ? 'box' : 'star',
        });
      }
    };

    const onClick = (e: MouseEvent) => {
      const targetEl = e.target as HTMLElement | null;
      if (targetEl?.closest('button, a, [data-interactive="true"]')) {
        spawnBurst(e.clientX, e.clientY, 22);
      }
    };

    const onCustomBurst = (e: Event) => {
      const detail = (e as CustomEvent<{ x: number; y: number; count?: number }>).detail;
      if (detail) {
        spawnBurst(detail.x, detail.y, detail.count ?? 24);
      }
    };

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('click', onClick, { passive: true });
    window.addEventListener('artworld-sparkle-burst', onCustomBurst);
    window.addEventListener('resize', onResize, { passive: true });

    let rafId = 0;

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.035;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.fillStyle = `rgba(${p.color}, ${p.alpha.toFixed(3)})`;
        ctx.shadowColor = `rgba(${p.color}, 0.85)`;
        ctx.shadowBlur = 9;

        if (p.shape === 'star') {
          ctx.beginPath();
          const r = p.size * 1.45;
          ctx.moveTo(0, -r);
          ctx.lineTo(r * 0.28, -r * 0.28);
          ctx.lineTo(r, 0);
          ctx.lineTo(r * 0.28, r * 0.28);
          ctx.lineTo(0, r);
          ctx.lineTo(-r * 0.28, r * 0.28);
          ctx.lineTo(-r, 0);
          ctx.lineTo(-r * 0.28, -r * 0.28);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.rotate(p.alpha * 2.5);
          ctx.fillRect(-p.size, -p.size, p.size * 2, p.size * 2);
        }
        ctx.restore();
      }

      if (isFinePointer && !prefersReducedMotion && cursorRef.current) {
        const dx = targetPos.x - cursorPos.x;
        const dy = targetPos.y - cursorPos.y;
        cursorPos.x += dx * 0.18;
        cursorPos.y += dy * 0.18;

        const speed = Math.hypot(dx, dy);
        if (speed > 0.4) {
          cursorAngle += Math.min(speed * 0.32, 12);
        }

        const scaleX = isHoverInteractive ? 1.45 : 1 + Math.min(speed * 0.015, 0.3);
        const scaleY = isHoverInteractive ? 1.45 : 1 - Math.min(speed * 0.008, 0.14);

        cursorRef.current.style.transform = `translate3d(${cursorPos.x}px, ${cursorPos.y}px, 0) translate(-50%, -50%) rotate(${cursorAngle.toFixed(1)}deg) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`;
        cursorRef.current.dataset.hover = isHoverInteractive ? 'true' : 'false';
      }

      rafId = requestAnimationFrame(tick);
    };

    if (!prefersReducedMotion) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      document.body.classList.remove('custom-cursor-active');
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('click', onClick);
      window.removeEventListener('artworld-sparkle-burst', onCustomBurst);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[80] h-full w-full"
      />
      <div
        ref={cursorRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[95] hidden h-8 w-8 rounded-lg border-[1.75px] backdrop-blur-[2px] transition-[background-color,border-color,box-shadow] duration-200 md:block data-[hover=true]:bg-[rgba(var(--glow-rgb),0.26)] data-[hover=true]:border-[var(--glow-secondary)]"
        style={{
          borderColor: 'var(--glow-color)',
          boxShadow:
            '0 0 16px rgba(var(--glow-rgb), 0.72), inset 0 0 10px rgba(var(--glow-secondary-rgb), 0.35)',
          willChange: 'transform',
        }}
      />
    </>
  );
}
