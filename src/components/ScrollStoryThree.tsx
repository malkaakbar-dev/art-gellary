import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { GlowTheme } from '../config/artworks';

interface ScrollStoryThreeProps {
  theme: GlowTheme;
  darkMode: boolean;
}

const STORY_CHAPTERS = [
  {
    index: '01',
    title: 'Vision',
    subtitle: 'Sunlit Architecture',
    copy: 'Every composition begins inside a suspended glass light box—framing warm golden radiance, quiet pearl light, and serene depth.',
  },
  {
    index: '02',
    title: 'Brushwork',
    subtitle: 'Gold Impasto & Pastel',
    copy: 'Layered blush-rose, sunlit yellow, and sky-blue pigments meet iridescent mother-of-pearl ridges that shimmer with motion.',
  },
  {
    index: '03',
    title: 'Legacy',
    subtitle: 'Collectors & Permanence',
    copy: 'Each canvas and anime ink folio is issued in strictly numbered museum editions, built to anchor luminous modern spaces.',
  },
];

export default function ScrollStoryThree({ theme, darkMode }: ScrollStoryThreeProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const themeRef = useRef<GlowTheme>(theme);
  const darkModeRef = useRef<boolean>(darkMode);
  const scrollTargetRef = useRef(0);
  const [chapterProgress, setChapterProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    darkModeRef.current = darkMode;
  }, [darkMode]);

  useEffect(() => {
    let ticking = false;

    const updateScroll = () => {
      ticking = false;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const raw = -rect.top / scrollable;
      const clamped = Math.max(0, Math.min(1, raw));
      scrollTargetRef.current = clamped;
      setChapterProgress(clamped);
      const nextIdx = clamped < 0.33 ? 0 : clamped < 0.67 ? 1 : 2;
      setActiveIndex(nextIdx);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Three.js WebGL Sculptural 3D Glass & Gold Box Ensemble
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer: THREE.WebGLRenderer | null = null;
    let frameId = 0;
    let disposed = false;
    let onResize = () => {};
    let cleanupResources = () => {};

    try {
      const isSoftwareGl = (() => {
        try {
          const gl = document.createElement('canvas').getContext('webgl2');
          if (!gl) return true;
          const ext = gl.getExtension('WEBGL_debug_renderer_info');
          const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
          const gpu = String(gl.getParameter(param));
          gl.getExtension('WEBGL_lose_context')?.loseContext();
          return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
        } catch {
          return true;
        }
      })();

      let width = container.clientWidth || window.innerWidth;
      let height = container.clientHeight || window.innerHeight;

      const scene = new THREE.Scene();
      const bgColor = new THREE.Color(darkModeRef.current ? 0x0b1020 : 0xfffcf2);
      scene.background = bgColor;
      scene.fog = new THREE.FogExp2(bgColor.getHex(), 0.055);

      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      camera.position.set(0, 0, 7.2);

      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);
      container.appendChild(renderer.domElement);

      const pmremGenerator = new THREE.PMREMGenerator(renderer);
      const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTexture;
      pmremGenerator.dispose();

      // Sunlit Museum Daylight + Warm Yellow & Pink Rim Lights
      const hemiLight = new THREE.HemisphereLight(0xfffbeb, 0xcfe8ff, 1.2);
      scene.add(hemiLight);

      const keyLight = new THREE.DirectionalLight(0xfff7d6, 2.3);
      keyLight.position.set(5, 6, 5);
      scene.add(keyLight);

      const rimLight = new THREE.PointLight(0xfacc15, 16, 24);
      rimLight.position.set(-4.5, -2.5, 3.5);
      scene.add(rimLight);

      const secondaryLight = new THREE.PointLight(0xff8fc4, 12, 20);
      secondaryLight.position.set(4.5, 2.5, -2);
      scene.add(secondaryLight);

      // Composite 7-Part 3D Box & Pearl Frame Sculpture
      const sculpture = new THREE.Group();
      scene.add(sculpture);

      const goldMat = new THREE.MeshPhysicalMaterial({
        color: 0xffd966,
        metalness: 0.72,
        roughness: 0.14,
        iridescence: 0.85,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
      });

      const skyBlueMat = new THREE.MeshPhysicalMaterial({
        color: 0x8ec9ff,
        metalness: 0.55,
        roughness: 0.18,
        clearcoat: 1.0,
      });

      const blushPinkMat = new THREE.MeshPhysicalMaterial({
        color: 0xff9ec7,
        metalness: 0.5,
        roughness: 0.2,
        clearcoat: 1.0,
      });

      const neonMat = new THREE.MeshStandardMaterial({
        color: 0xfacc15,
        emissive: 0xfacc15,
        emissiveIntensity: 1.35,
        roughness: 0.18,
        metalness: 0.35,
      });

      const coreCubeMat = new THREE.MeshPhysicalMaterial({
        color: 0xfff3b0,
        metalness: 0.2,
        roughness: 0.08,
        iridescence: 1.0,
        clearcoat: 1.0,
        reflectivity: 1.0,
        emissive: 0xffd1e3,
        emissiveIntensity: 0.25,
      });

      // Outer 4-sided 3D Box Frame using rectangular torus (4 segments = square!)
      const outerBox = new THREE.Mesh(new THREE.TorusGeometry(2.15, 0.085, 16, 4), goldMat);
      outerBox.rotation.z = Math.PI / 4;
      sculpture.add(outerBox);

      const midBox = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.1, 16, 4), skyBlueMat);
      midBox.rotation.z = Math.PI / 4;
      sculpture.add(midBox);

      const innerNeonBox = new THREE.Mesh(new THREE.TorusGeometry(1.38, 0.038, 12, 4), neonMat);
      innerNeonBox.rotation.z = Math.PI / 4;
      sculpture.add(innerNeonBox);

      const coreCube = new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.05, 1.05), coreCubeMat);
      sculpture.add(coreCube);

      const gimbalA = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.03, 12, 4), blushPinkMat);
      gimbalA.rotation.x = Math.PI / 3;
      sculpture.add(gimbalA);

      const gimbalB = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.03, 12, 4), goldMat);
      gimbalB.rotation.y = Math.PI / 3;
      sculpture.add(gimbalB);

      // 36 floating orbiting cube satellites
      const satelliteCount = 36;
      const satGeo = new THREE.BoxGeometry(0.11, 0.11, 0.11);
      const satInst = new THREE.InstancedMesh(satGeo, goldMat, satelliteCount);
      const dummy = new THREE.Object3D();
      for (let i = 0; i < satelliteCount; i++) {
        const a = (i / satelliteCount) * Math.PI * 2;
        const r = 2.4 + (i % 3) * 0.36;
        dummy.position.set(Math.cos(a) * r, Math.sin(a) * r, Math.sin(a * 3) * 0.65);
        dummy.rotation.set(a, a * 0.5, 0);
        const s = 0.7 + (i % 4) * 0.25;
        dummy.scale.set(s, s, s);
        dummy.updateMatrix();
        satInst.setMatrixAt(i, dummy.matrix);
      }
      satInst.computeBoundingSphere();
      sculpture.add(satInst);

      if (!isSoftwareGl) {
        renderer.compile(scene, camera);
      }

      const clock = new THREE.Clock();
      const targetColor = new THREE.Color();
      const targetBg = new THREE.Color();
      let currentProgress = 0;

      const afterDraw = (cb: () => void) => {
        if (!renderer) return;
        const gl = renderer.getContext() as WebGL2RenderingContext;
        if (!gl || typeof gl.fenceSync !== 'function') {
          frameId = window.setTimeout(cb, 80);
          return;
        }
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      };

      const tick = () => {
        if (disposed || !renderer) return;
        const delta = Math.min(clock.getDelta(), 0.1);
        const elapsed = clock.getElapsedTime();

        const activeTheme = themeRef.current;
        targetColor.set(activeTheme.hex);
        neonMat.color.lerp(targetColor, 0.12);
        neonMat.emissive.lerp(targetColor, 0.12);
        rimLight.color.lerp(targetColor, 0.12);

        targetBg.set(darkModeRef.current ? 0x0b1020 : 0xfffcf2);
        if (scene.background instanceof THREE.Color) {
          scene.background.lerp(targetBg, 0.12);
        }
        if (scene.fog instanceof THREE.FogExp2) {
          scene.fog.color.lerp(targetBg, 0.12);
        }

        currentProgress = THREE.MathUtils.damp(currentProgress, scrollTargetRef.current, 6, delta);

        const morphSin = Math.sin(currentProgress * Math.PI * 2);
        const idle = prefersReducedMotion ? 0 : elapsed;

        sculpture.rotation.y = currentProgress * Math.PI * 2.4 + idle * 0.22;
        sculpture.rotation.x = Math.sin(currentProgress * Math.PI) * 0.45 + Math.sin(idle * 0.5) * 0.08;
        sculpture.scale.setScalar(0.88 + Math.sin(currentProgress * Math.PI) * 0.28);

        outerBox.scale.set(1 + morphSin * 0.14, 1 - morphSin * 0.12, 1);
        midBox.rotation.z = Math.PI / 4 + currentProgress * Math.PI * 1.5;
        innerNeonBox.rotation.y = -currentProgress * Math.PI * 2 + idle * 0.4;
        coreCube.rotation.y = -idle * 0.55;
        coreCube.rotation.x = currentProgress * Math.PI * 1.2 + idle * 0.25;
        gimbalA.rotation.z = idle * 0.45 + currentProgress * 2.2;
        gimbalB.rotation.x = -idle * 0.38 - currentProgress * 1.8;

        camera.position.z = THREE.MathUtils.damp(
          camera.position.z,
          7.3 - Math.sin(currentProgress * Math.PI) * 1.35,
          5,
          delta
        );

        renderer.render(scene, camera);

        if (prefersReducedMotion) return;
        if (isSoftwareGl) {
          afterDraw(tick);
        } else {
          frameId = requestAnimationFrame(tick);
        }
      };

      tick();

      onResize = () => {
        if (!container || !renderer) return;
        width = container.clientWidth || window.innerWidth;
        height = container.clientHeight || window.innerHeight;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
      };

      window.addEventListener('resize', onResize, { passive: true });

      cleanupResources = () => {
        outerBox.geometry.dispose();
        midBox.geometry.dispose();
        innerNeonBox.geometry.dispose();
        coreCube.geometry.dispose();
        gimbalA.geometry.dispose();
        gimbalB.geometry.dispose();
        satGeo.dispose();

        goldMat.dispose();
        skyBlueMat.dispose();
        blushPinkMat.dispose();
        neonMat.dispose();
        coreCubeMat.dispose();
        envTexture.dispose();
      };
    } catch {
      setWebglFailed(true);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      cleanupResources();
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      }
    };
  }, []);

  return (
    <section
      id="story"
      ref={sectionRef}
      aria-label="Exhibition Scroll Story"
      className="relative z-10 h-[360vh]"
    >
      <div className="sticky top-0 flex h-screen w-full items-center overflow-hidden">
        {/* Isolated Three.js WebGL Mount (Zero backdrop-filter over canvas) */}
        <div
          ref={mountRef}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full"
        />
        {webglFailed && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <div
              className="h-[300px] w-[300px] rounded-3xl border-2 transition-transform duration-300 sm:h-[380px] sm:w-[380px]"
              style={{
                borderColor: 'var(--glow-color)',
                boxShadow:
                  '0 0 60px rgba(var(--glow-rgb), 0.35), inset 0 0 50px rgba(var(--glow-secondary-rgb), 0.25)',
                transform: `rotate(${Math.round(chapterProgress * 180)}deg) scale(${0.92 + chapterProgress * 0.16})`,
              }}
            />
          </div>
        )}

        {/* Editorial Story Overlay */}
        <div className="pointer-events-none relative z-10 mx-auto flex h-full w-full max-w-7xl flex-col justify-between px-4 py-24 sm:px-8">
          <div className="flex items-center justify-between border-b border-[#ffe58f]/75 pb-4 dark:border-[#ffe58f]/20">
            <span className="font-mono-num text-xs font-semibold uppercase tracking-[0.26em] text-[#5c5775] dark:text-[#ffe58f]">
              Curatorial Narrative
            </span>
            <span className="font-mono-num text-xs font-medium uppercase tracking-[0.22em] text-[#5c5775] dark:text-[#c4bdd8]">
              {STORY_CHAPTERS[activeIndex].index} / 03 · {STORY_CHAPTERS[activeIndex].title}
            </span>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="relative min-h-[220px] lg:col-span-5">
              {STORY_CHAPTERS.map((ch, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={ch.index}
                    className={`absolute inset-0 flex flex-col justify-center transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isActive
                        ? 'translate-y-0 opacity-100 blur-0'
                        : 'pointer-events-none translate-y-6 opacity-0 blur-md'
                    }`}
                  >
                    <span className="font-mono-num text-xs font-semibold uppercase tracking-[0.28em] text-[#b45309] dark:text-[#ffe58f]">
                      Chapter {ch.index} · {ch.subtitle}
                    </span>
                    <h2 className="glitch-hover mt-3 font-display text-5xl font-black tracking-tight text-[#2a2540] dark:text-[#f8f4fb] sm:text-6xl">
                      {ch.title}
                    </h2>
                    <p className="mt-5 max-w-md text-base leading-relaxed text-[#5c5775] dark:text-[#c4bdd8]">
                      {ch.copy}
                    </p>
                  </div>
                );
              })}
            </div>
            <div className="hidden lg:col-span-7 lg:block" />
          </div>

          {/* Sunlit Yellow to Pink-Blue Glowing Progress Bar */}
          <div className="w-full max-w-md">
            <div className="mb-2 flex justify-between font-mono-num text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5c5775] dark:text-[#c4bdd8]">
              {STORY_CHAPTERS.map((ch, idx) => (
                <span
                  key={ch.index}
                  className={
                    idx === activeIndex
                      ? 'text-[#2a2540] dark:text-[#f8f4fb]'
                      : 'text-[#7c7894]/70 dark:text-[#c4bdd8]/55'
                  }
                >
                  {ch.index}. {ch.title}
                </span>
              ))}
            </div>
            <div className="h-[3px] w-full overflow-hidden rounded-full bg-[#ffe58f]/70 dark:bg-white/15">
              <div
                className="h-full transition-[width] duration-150"
                style={{
                  width: `${Math.round(chapterProgress * 100)}%`,
                  background:
                    'linear-gradient(90deg, #facc15 0%, #ff8fc4 52%, #6ec1ff 100%)',
                  boxShadow: '0 0 14px rgba(var(--glow-rgb), 0.7)',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
