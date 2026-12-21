import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArtworkItem,
  GLOW_THEMES,
  GlowTheme,
  getArtworksConfig,
} from './config/artworks';
import MovingOvalsCanvas from './components/MovingOvalsCanvas';
import SparkleAndCursorLayer from './components/SparkleAndCursorLayer';
import YouTubeAudioEngine, { YouTubeAudioHandle } from './components/YouTubeAudioEngine';
import LoaderAndEnterScreen from './components/LoaderAndEnterScreen';
import TopNav from './components/TopNav';
import HeroSection from './components/HeroSection';
import MarqueeSection from './components/MarqueeSection';
import ScrollStoryThree from './components/ScrollStoryThree';
import LuxuryGallerySection from './components/LuxuryGallerySection';
import OrbitGallery3D from './components/OrbitGallery3D';
import AnimeSketchbookSection from './components/AnimeSketchbookSection';
import GlowAndStudioSections from './components/GlowAndStudioSections';
import ArtworkLightbox from './components/ArtworkLightbox';

export default function App() {
  const [entered, setEntered] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [activeTheme, setActiveTheme] = useState<GlowTheme>(GLOW_THEMES[0]);
  const [selectedArtwork, setSelectedArtwork] = useState<ArtworkItem | null>(null);
  const audioRef = useRef<YouTubeAudioHandle | null>(null);

  const artworks = useMemo(() => getArtworksConfig(), []);
  const paintings = useMemo(
    () => artworks.filter((item) => item.type === 'painting'),
    [artworks]
  );
  const sketches = useMemo(
    () => artworks.filter((item) => item.type === 'sketch'),
    [artworks]
  );

  // Sync Pick Your Glow CSS variables across the entire document
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--glow-color', activeTheme.hex);
    root.style.setProperty('--glow-rgb', activeTheme.rgb);
    root.style.setProperty('--glow-secondary', activeTheme.secondaryHex);
    root.style.setProperty('--glow-secondary-rgb', activeTheme.secondaryRgb);
  }, [activeTheme]);

  // Sync optional Deep Navy (#0b1020) dark mode class
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  // IntersectionObserver for smooth reveal-on-scroll headings
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal-block');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.16 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleEnter = (withSound: boolean) => {
    setEntered(true);
    setSoundOn(withSound);
    if (withSound) {
      audioRef.current?.startWithFade();
    }
  };

  const handleToggleSound = () => {
    setSoundOn((prev) => {
      const next = !prev;
      audioRef.current?.setMutedState(next);
      return next;
    });
  };

  return (
    <div className="relative min-h-screen bg-[#fffcf2] text-[#2a2540] transition-colors duration-500 [perspective:1800px] dark:bg-[#0b1020] dark:text-[#f8f4fb]">
      {/* Hidden YouTube Ambient Player (Oax2evcIK4A) */}
      <YouTubeAudioEngine ref={audioRef} />

      {/* Signature Moving Pastel Ovals & Twinkling Star Sparkles */}
      <MovingOvalsCanvas theme={activeTheme} darkMode={darkMode} />

      {/* Custom Lerp Pastel Oval Cursor, Mouse Trail Sparkles & Click Bursts */}
      <SparkleAndCursorLayer theme={activeTheme} />

      {/* Loader (000-100 + Pastel Gallery Curtain) & Enter Screen */}
      {!entered && <LoaderAndEnterScreen onEnter={handleEnter} />}

      {/* Persistent 3-Zone Top Navigation with Equalizer Sound Toggle */}
      <TopNav soundOn={soundOn} onToggleSound={handleToggleSound} />

      {/* Main Scroll-Driven Gallery Corridor */}
      <main>
        <HeroSection
          featuredPainting={paintings[0]}
          theme={activeTheme}
          entered={entered}
          onSelectArtwork={setSelectedArtwork}
        />

        <MarqueeSection />

        <ScrollStoryThree theme={activeTheme} darkMode={darkMode} />

        {/* Pastel Glow Divider Wipe */}
        <div
          aria-hidden="true"
          className="relative z-10 h-px w-full bg-gradient-to-r from-transparent via-[var(--glow-color)] to-transparent opacity-55"
        />

        <LuxuryGallerySection
          paintings={paintings}
          onSelectArtwork={setSelectedArtwork}
        />

        <OrbitGallery3D
          artworks={artworks}
          onSelectArtwork={setSelectedArtwork}
        />

        <AnimeSketchbookSection
          sketches={sketches}
          onSelectArtwork={setSelectedArtwork}
        />

        <GlowAndStudioSections
          activeTheme={activeTheme}
          onSelectTheme={setActiveTheme}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode((prev) => !prev)}
        />
      </main>

      {/* Fullscreen Artwork Lightbox */}
      <ArtworkLightbox
        artwork={selectedArtwork}
        onClose={() => setSelectedArtwork(null)}
      />
    </div>
  );
}
