import { useEffect, useRef } from 'react';
import { GlowTheme } from '../config/artworks';

interface BoxEntity {
  x: number;
  y: number;
  w: number;
  h: number;
  baseW: number;
  baseH: number;
  vx: number;
  vy: number;
  angle: number;
  vAngle: number;
  depth: number;
  breathPhase: number;
  breathSpeed: number;
  variant: 'outline' | 'filled' | 'gradient' | 'cube-glass';
  colorMode: 'yellow' | 'sun-gold' | 'blush' | 'rose' | 'sky-blue' | 'glow';
}

interface StarGlitter {
  x: number;
  y: number;
  size: number;
  phase: number;
  speed: number;
  tint: 'yellow' | 'pink' | 'blue' | 'white';
}

interface MovingOvalsCanvasProps {
  theme: GlowTheme;
  darkMode: boolean;
}

const BOX_PALETTE_RGB: Record<BoxEntity['colorMode'], string> = {
  yellow: '250, 204, 21',
  'sun-gold': '255, 217, 102',
  blush: '255, 182, 213',
  rose: '255, 143, 196',
  'sky-blue': '110, 193, 255',
  glow: '250, 204, 21',
};

export default function MovingOvalsCanvas({ theme, darkMode }: MovingOvalsCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef<GlowTheme>(theme);
  const darkModeRef = useRef<boolean>(darkMode);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    darkModeRef.current = darkMode;
  }, [darkMode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const boxCount = prefersReducedMotion ? 16 : isMobile ? 20 : 38;
    const glitterCount = prefersReducedMotion ? 22 : isMobile ? 42 : 95;

    const variants: BoxEntity['variant'][] = ['outline', 'filled', 'gradient', 'cube-glass'];
    const colorModes: BoxEntity['colorMode'][] = [
      'yellow',
      'sun-gold',
      'blush',
      'sky-blue',
      'yellow',
      'rose',
      'glow',
    ];

    const boxes: BoxEntity[] = Array.from({ length: boxCount }, (_, i) => {
      const depth = 0.18 + (i / boxCount) * 0.82;
      const baseW = (isMobile ? 34 : 50) + Math.random() * (isMobile ? 80 : 140) * depth;
      const baseH = baseW * (0.72 + Math.random() * 0.45);
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        w: baseW,
        h: baseH,
        baseW,
        baseH,
        vx: (Math.random() - 0.5) * 0.28 * depth,
        vy: (Math.random() - 0.5) * 0.22 * depth,
        angle: (Math.random() - 0.5) * Math.PI,
        vAngle: (Math.random() - 0.5) * 0.0028,
        depth,
        breathPhase: Math.random() * Math.PI * 2,
        breathSpeed: 0.012 + Math.random() * 0.014,
        variant: variants[i % variants.length],
        colorMode: colorModes[i % colorModes.length],
      };
    });

    const glitters: StarGlitter[] = Array.from({ length: glitterCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 0.9 + Math.random() * 2.1,
      phase: Math.random() * Math.PI * 2,
      speed: 0.02 + Math.random() * 0.04,
      tint:
        i % 4 === 0
          ? 'yellow'
          : i % 4 === 1
            ? 'pink'
            : i % 4 === 2
              ? 'blue'
              : 'white',
    }));

    const mouse = { x: -9999, y: -9999 };
    let lastScrollY = window.scrollY;
    let scrollDelta = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const onMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const onScroll = () => {
      const current = window.scrollY;
      scrollDelta += (current - lastScrollY) * 0.35;
      lastScrollY = current;
    };

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    let rafId = 0;

    const drawRoundedBox = (x: number, y: number, w: number, h: number, r: number) => {
      const radius = Math.min(r, w / 2, h / 2);
      ctx.beginPath();
      ctx.moveTo(x + radius, y);
      ctx.lineTo(x + w - radius, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
      ctx.lineTo(x + w, y + h - radius);
      ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
      ctx.lineTo(x + radius, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
      ctx.lineTo(x, y + radius);
      ctx.quadraticCurveTo(x, y, x + radius, y);
      ctx.closePath();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const activeTheme = themeRef.current;
      const isDark = darkModeRef.current;

      // Ambient Sunlit Yellow, Blush Pink & Sky Blue Background Washes
      const yellowWash = ctx.createRadialGradient(
        width * 0.52,
        height * 0.16,
        24,
        width * 0.52,
        height * 0.24,
        Math.max(width, height) * 0.72
      );
      yellowWash.addColorStop(
        0,
        isDark ? 'rgba(250, 204, 21, 0.16)' : 'rgba(255, 229, 143, 0.55)'
      );
      yellowWash.addColorStop(
        0.55,
        isDark ? 'rgba(255, 217, 102, 0.05)' : 'rgba(255, 243, 176, 0.26)'
      );
      yellowWash.addColorStop(1, 'rgba(255, 252, 242, 0)');
      ctx.fillStyle = yellowWash;
      ctx.fillRect(0, 0, width, height);

      const pinkWash = ctx.createRadialGradient(
        width * 0.14,
        height * 0.55,
        20,
        width * 0.14,
        height * 0.55,
        Math.max(width, height) * 0.68
      );
      pinkWash.addColorStop(
        0,
        isDark ? 'rgba(255, 143, 196, 0.14)' : 'rgba(255, 209, 227, 0.42)'
      );
      pinkWash.addColorStop(1, 'rgba(255, 252, 242, 0)');
      ctx.fillStyle = pinkWash;
      ctx.fillRect(0, 0, width, height);

      const blueWash = ctx.createRadialGradient(
        width * 0.86,
        height * 0.72,
        20,
        width * 0.86,
        height * 0.72,
        Math.max(width, height) * 0.7
      );
      blueWash.addColorStop(
        0,
        isDark ? 'rgba(110, 193, 255, 0.16)' : 'rgba(207, 232, 255, 0.48)'
      );
      blueWash.addColorStop(1, 'rgba(255, 252, 242, 0)');
      ctx.fillStyle = blueWash;
      ctx.fillRect(0, 0, width, height);

      // Subtle architectural grid box pattern across the gallery backdrop
      const gridSize = 96;
      const gridOffset = ((window.scrollY * 0.18) % gridSize + gridSize) % gridSize;
      ctx.strokeStyle = isDark ? 'rgba(255, 229, 143, 0.045)' : 'rgba(245, 158, 11, 0.065)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let gx = 0; gx < width; gx += gridSize) {
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
      }
      for (let gy = -gridOffset; gy < height; gy += gridSize) {
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
      }
      ctx.stroke();

      const parallaxShift = scrollDelta;
      scrollDelta *= 0.82;

      // Twinkling sparkles in yellow, pink, blue & white
      for (let i = 0; i < glitters.length; i++) {
        const g = glitters[i];
        if (!prefersReducedMotion) {
          g.phase += g.speed;
        }
        const alpha = 0.28 + ((Math.sin(g.phase) + 1) * 0.5) * 0.68;
        const colorRgb =
          g.tint === 'yellow'
            ? '250, 204, 21'
            : g.tint === 'pink'
              ? activeTheme.secondaryRgb
              : g.tint === 'blue'
                ? '110, 193, 255'
                : '255, 255, 255';
        ctx.fillStyle = `rgba(${colorRgb}, ${alpha.toFixed(3)})`;

        if (i % 4 === 0) {
          const r = g.size * 1.8;
          ctx.beginPath();
          ctx.moveTo(g.x, g.y - r);
          ctx.lineTo(g.x + r * 0.28, g.y - r * 0.28);
          ctx.lineTo(g.x + r, g.y);
          ctx.lineTo(g.x + r * 0.28, g.y + r * 0.28);
          ctx.lineTo(g.x, g.y + r);
          ctx.lineTo(g.x - r * 0.28, g.y + r * 0.28);
          ctx.lineTo(g.x - r, g.y);
          ctx.lineTo(g.x - r * 0.28, g.y - r * 0.28);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.fillRect(g.x - g.size * 0.6, g.y - g.size * 0.6, g.size * 1.2, g.size * 1.2);
        }
      }

      // Drifting, breathing, rotating 3D-inspired floating Boxes
      for (let i = 0; i < boxes.length; i++) {
        const b = boxes[i];

        if (!prefersReducedMotion) {
          b.x += b.vx;
          b.y += b.vy - parallaxShift * b.depth * 0.35;
          b.angle += b.vAngle;
          b.breathPhase += b.breathSpeed;

          const breath = Math.sin(b.breathPhase);
          b.w = b.baseW * (1 + breath * 0.08);
          b.h = b.baseH * (1 - breath * 0.05);

          const dx = b.x - mouse.x;
          const dy = b.y - mouse.y;
          const distSq = dx * dx + dy * dy;
          const repelRadius = 220;
          if (distSq < repelRadius * repelRadius && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const force = ((repelRadius - dist) / repelRadius) * 2.1 * b.depth;
            b.x += (dx / dist) * force;
            b.y += (dy / dist) * force;
            b.angle += force * 0.01;
          }
        }

        const pad = Math.max(b.baseW, b.baseH) + 50;
        if (b.x < -pad) b.x = width + pad;
        if (b.x > width + pad) b.x = -pad;
        if (b.y < -pad) b.y = height + pad;
        if (b.y > height + pad) b.y = -pad;

        const rgbStr =
          b.colorMode === 'glow' ? activeTheme.rgb : BOX_PALETTE_RGB[b.colorMode];
        const cornerRadius = 10 * b.depth;

        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(b.angle);

        if (b.variant === 'filled') {
          drawRoundedBox(-b.w / 2, -b.h / 2, b.w, b.h, cornerRadius);
          ctx.fillStyle = `rgba(${rgbStr}, ${(isDark ? 0.12 : 0.18 * b.depth).toFixed(3)})`;
          ctx.fill();
          ctx.strokeStyle = `rgba(${rgbStr}, ${(0.32 * b.depth).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        } else if (b.variant === 'gradient') {
          drawRoundedBox(-b.w / 2, -b.h / 2, b.w, b.h, cornerRadius);
          const grad = ctx.createLinearGradient(-b.w / 2, -b.h / 2, b.w / 2, b.h / 2);
          grad.addColorStop(0, `rgba(${rgbStr}, ${(0.28 * b.depth).toFixed(3)})`);
          grad.addColorStop(0.55, `rgba(255, 229, 143, ${(0.18 * b.depth).toFixed(3)})`);
          grad.addColorStop(1, `rgba(${activeTheme.secondaryRgb}, 0.08)`);
          ctx.fillStyle = grad;
          ctx.fill();
          ctx.strokeStyle = `rgba(${rgbStr}, ${(0.38 * b.depth).toFixed(3)})`;
          ctx.lineWidth = 1.25;
          ctx.stroke();
        } else if (b.variant === 'cube-glass') {
          // 3D Floating Cube / Glass Box with depth offset face & corner struts
          const offsetX = 12 * b.depth;
          const offsetY = -12 * b.depth;

          // Back face
          drawRoundedBox(-b.w / 2 + offsetX, -b.h / 2 + offsetY, b.w, b.h, cornerRadius);
          ctx.strokeStyle = `rgba(${rgbStr}, ${(0.22 * b.depth).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();

          // Connecting 3D box struts
          ctx.beginPath();
          ctx.moveTo(-b.w / 2 + 4, -b.h / 2 + 4);
          ctx.lineTo(-b.w / 2 + offsetX + 4, -b.h / 2 + offsetY + 4);
          ctx.moveTo(b.w / 2 - 4, -b.h / 2 + 4);
          ctx.lineTo(b.w / 2 + offsetX - 4, -b.h / 2 + offsetY + 4);
          ctx.moveTo(b.w / 2 - 4, b.h / 2 - 4);
          ctx.lineTo(b.w / 2 + offsetX - 4, b.h / 2 + offsetY - 4);
          ctx.moveTo(-b.w / 2 + 4, b.h / 2 - 4);
          ctx.lineTo(-b.w / 2 + offsetX + 4, b.h / 2 + offsetY - 4);
          ctx.strokeStyle = `rgba(${rgbStr}, ${(0.24 * b.depth).toFixed(3)})`;
          ctx.stroke();

          // Front frosted glass face
          drawRoundedBox(-b.w / 2, -b.h / 2, b.w, b.h, cornerRadius);
          ctx.fillStyle = isDark
            ? `rgba(255, 255, 255, ${(0.045 * b.depth).toFixed(3)})`
            : `rgba(255, 255, 255, ${(0.36 * b.depth).toFixed(3)})`;
          ctx.fill();
          ctx.shadowColor = `rgba(${rgbStr}, 0.55)`;
          ctx.shadowBlur = 16 * b.depth;
          ctx.strokeStyle = `rgba(${rgbStr}, ${(0.42 + b.depth * 0.28).toFixed(3)})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        } else {
          // Outline box with crisp corner glints
          drawRoundedBox(-b.w / 2, -b.h / 2, b.w, b.h, cornerRadius * 0.7);
          ctx.strokeStyle = `rgba(${rgbStr}, ${(0.34 + b.depth * 0.28).toFixed(3)})`;
          ctx.lineWidth = 1.35;
          ctx.stroke();
        }

        ctx.restore();
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] h-full w-full"
    />
  );
}
