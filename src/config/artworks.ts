export interface ArtworkItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  artist: string;
  year: string;
  price: string;
  edition: string;
  medium: string;
  dimensions: string;
  type: 'painting' | 'sketch';
  description: string;
}

export interface GlowTheme {
  id: string;
  label: string;
  hex: string;
  rgb: string;
  secondaryHex: string;
  secondaryRgb: string;
}

export const GLOW_THEMES: GlowTheme[] = [
  {
    id: 'sunlit-yellow',
    label: 'Sunlit Yellow',
    hex: '#facc15',
    rgb: '250, 204, 21',
    secondaryHex: '#ff8fc4',
    secondaryRgb: '255, 143, 196',
  },
  {
    id: 'blush-pink',
    label: 'Blush Pink',
    hex: '#ff8fc4',
    rgb: '255, 143, 196',
    secondaryHex: '#6ec1ff',
    secondaryRgb: '110, 193, 255',
  },
  {
    id: 'sky-blue',
    label: 'Sky Blue',
    hex: '#6ec1ff',
    rgb: '110, 193, 255',
    secondaryHex: '#facc15',
    secondaryRgb: '250, 204, 21',
  },
  {
    id: 'periwinkle',
    label: 'Periwinkle',
    hex: '#98a8ff',
    rgb: '152, 168, 255',
    secondaryHex: '#ffe58f',
    secondaryRgb: '255, 229, 143',
  },
];

/**
 * Generates high-resolution pastel pearl/rose-gold impasto or cotton-paper manga ink study
 * data URLs for curated editions matching the airy light-pink & baby-blue museum aesthetic.
 */
function createProceduralPastelArtwork(mode: 'pearl-pastel' | 'manga-study'): string {
  if (typeof document === 'undefined') return '';
  try {
    const canvas = document.createElement('canvas');
    canvas.width = 960;
    canvas.height = 1200;
    const ctx = canvas.getContext('2d');
    if (!ctx) return '';
    ctx.scale(0.6, 0.6);

    if (mode === 'manga-study') {
      ctx.fillStyle = '#fff9f5';
      ctx.fillRect(0, 0, 1600, 2000);

      for (let i = 0; i < 2000; i++) {
        const x = Math.random() * 1600;
        const y = Math.random() * 2000;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(169,184,255,0.06)' : 'rgba(255,158,199,0.06)';
        ctx.fillRect(x, y, 2, 2);
      }

      ctx.strokeStyle = 'rgba(142,201,255,0.28)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 14; i++) {
        ctx.beginPath();
        ctx.moveTo(800, 740);
        ctx.lineTo(i * 130, 2000);
        ctx.stroke();
      }

      ctx.strokeStyle = '#2a2540';
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.ellipse(800, 760, 420, 560, -0.08, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = '#ff8fc4';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(800, 760, 392, 532, 0.05, 0.3, Math.PI * 1.75);
      ctx.stroke();

      for (let s = 0; s < 58; s++) {
        const startX = 480 + Math.sin(s * 0.4) * 240 + (Math.random() - 0.5) * 160;
        const startY = 420 + s * 22;
        ctx.strokeStyle =
          s % 6 === 0
            ? 'rgba(255, 143, 196, 0.85)'
            : s % 5 === 0
              ? 'rgba(110, 193, 255, 0.85)'
              : 'rgba(42, 37, 64, 0.82)';
        ctx.lineWidth = 1.5 + Math.random() * 3.8;
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.bezierCurveTo(
          startX + 180,
          startY - 60,
          startX + 340,
          startY + 90,
          startX + 480 + (Math.random() - 0.5) * 120,
          startY + 40
        );
        ctx.stroke();
      }

      ctx.strokeStyle = 'rgba(42,37,64,0.32)';
      ctx.lineWidth = 1.5;
      for (let x = 180; x < 540; x += 14) {
        ctx.beginPath();
        ctx.moveTo(x, 1460);
        ctx.lineTo(x + 90, 1740);
        ctx.stroke();
      }
      return canvas.toDataURL('image/jpeg', 0.9);
    }

    // Airy pearl museum backdrop + pastel framed canvas
    ctx.fillStyle = '#fff8fb';
    ctx.fillRect(0, 0, 1600, 2000);

    const wash = ctx.createRadialGradient(800, 380, 60, 800, 960, 1100);
    wash.addColorStop(0, 'rgba(207, 232, 255, 0.45)');
    wash.addColorStop(0.55, 'rgba(255, 209, 227, 0.32)');
    wash.addColorStop(1, 'rgba(255, 248, 251, 0.96)');
    ctx.fillStyle = wash;
    ctx.fillRect(0, 0, 1600, 2000);

    const cx = 200;
    const cy = 220;
    const cw = 1200;
    const ch = 1540;

    ctx.save();
    ctx.shadowColor = 'rgba(142, 201, 255, 0.35)';
    ctx.shadowBlur = 70;
    ctx.shadowOffsetY = 24;
    ctx.fillStyle = '#fff5fa';
    ctx.fillRect(cx, cy, cw, ch);
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.rect(cx, cy, cw, ch);
    ctx.clip();

    const baseGrad = ctx.createLinearGradient(cx, cy, cx + cw, cy + ch);
    baseGrad.addColorStop(0, '#ffeaf3');
    baseGrad.addColorStop(0.45, '#cfe8ff');
    baseGrad.addColorStop(0.8, '#ffd1e3');
    baseGrad.addColorStop(1, '#fff8fb');
    ctx.fillStyle = baseGrad;
    ctx.fillRect(cx, cy, cw, ch);

    const palette = ['#ffd1e3', '#ff9ec7', '#cfe8ff', '#8ec9ff', '#a9b8ff', '#ffffff'];
    for (let i = 0; i < 160; i++) {
      const px = cx + Math.random() * cw;
      const py = cy + Math.random() * ch;
      const w = 100 + Math.random() * 280;
      const h = 24 + Math.random() * 64;
      const angle = (Math.random() - 0.5) * 1.05;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(angle);
      ctx.fillStyle = palette[i % palette.length];
      ctx.globalAlpha = 0.4 + Math.random() * 0.45;
      ctx.fillRect(-w / 2, -h / 2, w, h);
      ctx.restore();
    }

    // Rose-gold & pearl foil shimmer wave
    ctx.globalAlpha = 0.92;
    for (let g = 0; g < 55; g++) {
      const t = g / 55;
      const gx = cx + t * cw;
      const gy = cy + ch * 0.62 - t * ch * 0.4 + Math.sin(t * 9) * 85;
      const pearlGrad = ctx.createRadialGradient(gx, gy, 4, gx, gy, 60);
      pearlGrad.addColorStop(0, '#ffffff');
      pearlGrad.addColorStop(0.45, '#f9d5e5');
      pearlGrad.addColorStop(1, 'rgba(207, 232, 255, 0)');
      ctx.fillStyle = pearlGrad;
      ctx.beginPath();
      ctx.ellipse(gx, gy, 54, 24, -0.4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    ctx.strokeStyle = '#e5d4e8';
    ctx.lineWidth = 12;
    ctx.strokeRect(cx - 6, cy - 6, cw + 12, ch + 12);

    return canvas.toDataURL('image/jpeg', 0.9);
  } catch {
    return '';
  }
}

let cachedPastelPearlUrl: string | null = null;
let cachedMangaStudyUrl: string | null = null;

export function getArtworksConfig(): ArtworkItem[] {
  if (!cachedPastelPearlUrl) {
    cachedPastelPearlUrl = createProceduralPastelArtwork('pearl-pastel');
    cachedMangaStudyUrl = createProceduralPastelArtwork('manga-study');
  }

  return [
    {
      id: 'pearl-impasto',
      src: '/src/assets/images/pastel_pearl_impasto_1796802702137.jpg',
      alt: 'Luxury contemporary impasto painting in blush pink, baby blue, pearl white, and rose-gold leaf',
      title: 'Celestial Blush',
      artist: 'Elena Vance',
      year: '2026',
      price: '$18,400',
      edition: 'ED. 01 / 05',
      medium: 'Pearl Impasto & Rose-Gold Leaf on Linen',
      dimensions: '150 × 190 cm',
      type: 'painting',
      description:
        'Sculptural blush-rose and sky-blue pigment reliefs intersected by luminous pearl white and delicate rose-gold leaf.',
    },
    {
      id: 'sky-fluid',
      src: '/src/assets/images/pastel_sky_fluid_1796802702978.jpg',
      alt: 'Dreamy fluid contemporary painting in sky blue, soft blush rose, and pearl white on sunlit gallery wall',
      title: 'Zephyr Veil',
      artist: 'Julian Kurosawa',
      year: '2026',
      price: '$22,000',
      edition: 'ED. 01 / 03',
      medium: 'Liquid Resin, Mineral Pigment & Mother-of-Pearl',
      dimensions: '165 × 210 cm',
      type: 'painting',
      description:
        'Weightless mineral currents suspended in crystal gloss with baby-blue tides, soft pink clouds, and iridescent white sheen.',
    },
    {
      id: 'blush-relief',
      src: '/src/assets/images/pastel_blush_relief_1796802702756.jpg',
      alt: 'Modern palette-knife painting in periwinkle blue, pastel pink, and alabaster white on bright museum wall',
      title: 'Periwinkle Horizon IV',
      artist: 'Sora Takahashi',
      year: '2025',
      price: '$15,800',
      edition: 'ORIGINAL 1 / 1',
      medium: 'Palette-Knife Oil & Silver Pearl on Linen',
      dimensions: '180 × 135 cm',
      type: 'painting',
      description:
        'Sweeping architectural strokes balancing airy periwinkle blue against tactile blush rose and alabaster highlights.',
    },
    {
      id: 'iris-dream',
      src: '/src/assets/images/pastel_iris_dream_1796802702379.jpg',
      alt: 'Layered abstract painting in pearl white, blush pink, sky blue, and champagne highlights',
      title: 'Iris Reverie',
      artist: 'Elena Vance',
      year: '2026',
      price: '$19,600',
      edition: 'ED. 02 / 06',
      medium: 'Translucent Glaze & Iridescent Gesso on Panel',
      dimensions: '140 × 175 cm',
      type: 'painting',
      description:
        'Soft pastel strata veiled in satin pearlescent washes that shift subtly from dawn pink to cool sky blue.',
    },
    {
      id: 'opalescent-tide',
      src: cachedPastelPearlUrl || '/src/assets/images/pastel_pearl_impasto_1796802702137.jpg',
      alt: 'Pastel pearl impasto study blending soft pink and baby blue pigment ribbons',
      title: 'Opalescent Tide',
      artist: 'Julian Kurosawa',
      year: '2026',
      price: '$14,500',
      edition: 'ED. 01 / 04',
      medium: 'Oil, Pearl Dust & Pastel Foil on Canvas',
      dimensions: '145 × 180 cm',
      type: 'painting',
      description:
        'An atmospheric pastel study celebrating translucent pink ribbons drifting through baby-blue morning light.',
    },
    {
      id: 'ronin-ink',
      src: '/src/assets/images/sketch_ronin_ink_1796801601100.jpg',
      alt: 'Original anime-style wandering muse sketch in graphite pencil and ink on ivory sketchbook paper',
      title: 'Wandering Muse — Folio I',
      artist: 'Kaito Ren',
      year: '2026',
      price: '$4,600',
      edition: 'ARCHIVE FOLIO 01',
      medium: 'Graphite, Fine Ink & Pastel Wash on Cotton Paper',
      dimensions: '42 × 56 cm',
      type: 'sketch',
      description:
        'Original character study rendered in expressive manga linework with cross-hatched drapery and delicate ink seals.',
    },
    {
      id: 'cyber-maiden',
      src: '/src/assets/images/sketch_cyber_maiden_1796801601864.jpg',
      alt: 'Original anime-style portrait sketch with geometric headpiece in fine liner ink and graphite',
      title: 'Astral Crown — Study II',
      artist: 'Kaito Ren',
      year: '2026',
      price: '$5,200',
      edition: 'ARCHIVE FOLIO 02',
      medium: 'Fine Liner Ink & 4B Graphite on Cold-Press Paper',
      dimensions: '45 × 60 cm',
      type: 'sketch',
      description:
        'Delicate portrait study balancing architectural hair geometry with raw construction lines and soft graphite shading.',
    },
    {
      id: 'eclipse-silhouette',
      src: cachedMangaStudyUrl || '/src/assets/images/sketch_cyber_maiden_1796801601864.jpg',
      alt: 'Original architectural manga ink study framed in an oval aura on pearl cotton paper',
      title: 'Oval Sanctum — Study III',
      artist: 'Sora Takahashi',
      year: '2026',
      price: '$3,900',
      edition: 'ARCHIVE FOLIO 03',
      medium: 'Dip Pen Ink & Pastel Wash on Paper',
      dimensions: '40 × 52 cm',
      type: 'sketch',
      description:
        'Perspective ink study exploring oval spatial geometry and rhythmic calligrapher brushstrokes in pink and sky ink.',
    },
  ];
}

export const ARTIST_STUDIO_CONFIG = {
  src: '/src/assets/images/pastel_artist_studio_1796802703621.jpg',
  alt: 'Contemporary visual artist in bright sunlit studio surrounded by blush pink, sky blue, and rose-gold canvases and sketchbooks',
  name: 'Elena Vance & Atelier Collective',
  role: 'Founding Curators · Paris / Tokyo',
  bio: 'Working between iridescent pastel impasto and razor-sharp graphite linework, the atelier bridges airy museum serenity with dreamy contemporary glow.',
  hotspots: [
    {
      id: 'palette',
      x: 55,
      y: 62,
      label: 'Mother-of-Pearl Palette',
      detail: 'Hand-mixed mineral pastels blending blush rose, baby blue, and mica pearl dust for luminous surface depth.',
    },
    {
      id: 'canvas',
      x: 82,
      y: 44,
      label: 'Pastel Linen Relief',
      detail: 'Sunlit Belgian linen layered with sky-blue gesso washes, soft blush oil, and rose-gold foil accents.',
    },
    {
      id: 'sketchbook',
      x: 34,
      y: 82,
      label: 'Cotton Folio Sketchbook',
      detail: '300gsm acid-free cotton spreads housing every original anime-style character study before canvas translation.',
    },
  ],
};
