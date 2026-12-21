import { useEffect, useImperativeHandle, useRef, forwardRef } from 'react';

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  setVolume: (vol: number) => void;
  getVolume: () => number;
  mute: () => void;
  unMute: () => void;
  destroy: () => void;
}

declare global {
  interface Window {
    YT?: {
      Player: new (
        el: string | HTMLElement,
        options: {
          height: string;
          width: string;
          videoId: string;
          playerVars?: Record<string, string | number>;
          events?: {
            onReady?: () => void;
            onStateChange?: (e: { data: number }) => void;
          };
        }
      ) => YTPlayer;
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

export interface YouTubeAudioHandle {
  startWithFade: () => void;
  setMutedState: (playing: boolean) => void;
}

interface YouTubeAudioEngineProps {
  onPlaybackReady?: () => void;
}

const VIDEO_ID = 'Oax2evcIK4A';

const YouTubeAudioEngine = forwardRef<YouTubeAudioHandle, YouTubeAudioEngineProps>(
  ({ onPlaybackReady }, ref) => {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const playerRef = useRef<YTPlayer | null>(null);
    const isReadyRef = useRef(false);
    const pendingPlayRef = useRef(false);
    const fadeRafRef = useRef<number>(0);

    const fadeVolumeIn = (targetVol = 68, durationMs = 3000) => {
      const player = playerRef.current;
      if (!player) return;
      cancelAnimationFrame(fadeRafRef.current);

      try {
        player.unMute?.();
        player.setVolume?.(0);
        player.playVideo?.();
      } catch {
        return;
      }

      const start = performance.now();
      const step = (now: number) => {
        const elapsed = now - start;
        const progress = Math.min(1, elapsed / durationMs);
        const eased = 1 - Math.pow(1 - progress, 3);
        const currentVol = Math.round(eased * targetVol);
        try {
          player.setVolume?.(currentVol);
        } catch {
          // Ignore transient YT API error
        }
        if (progress < 1) {
          fadeRafRef.current = requestAnimationFrame(step);
        }
      };
      fadeRafRef.current = requestAnimationFrame(step);
    };

    useImperativeHandle(ref, () => ({
      startWithFade: () => {
        if (isReadyRef.current && playerRef.current) {
          fadeVolumeIn(68, 3000);
        } else {
          pendingPlayRef.current = true;
        }
      },
      setMutedState: (shouldPlay: boolean) => {
        const player = playerRef.current;
        if (!player || !isReadyRef.current) return;
        if (shouldPlay) {
          fadeVolumeIn(68, 1400);
        } else {
          cancelAnimationFrame(fadeRafRef.current);
          try {
            player.pauseVideo?.();
          } catch {
            // Ignore
          }
        }
      },
    }));

    useEffect(() => {
      const initPlayer = () => {
        if (!containerRef.current || !window.YT?.Player || playerRef.current) return;
        playerRef.current = new window.YT.Player(containerRef.current, {
          height: '200',
          width: '200',
          videoId: VIDEO_ID,
          playerVars: {
            enablejsapi: 1,
            autoplay: 0,
            controls: 0,
            disablekb: 1,
            fs: 0,
            loop: 1,
            playlist: VIDEO_ID,
            modestbranding: 1,
            playsinline: 1,
            rel: 0,
          },
          events: {
            onReady: () => {
              isReadyRef.current = true;
              onPlaybackReady?.();
              if (pendingPlayRef.current) {
                pendingPlayRef.current = false;
                fadeVolumeIn(68, 3000);
              }
            },
            onStateChange: (event) => {
              // YT.PlayerState.ENDED === 0: reinforce seamless loop
              if (event.data === 0) {
                playerRef.current?.playVideo();
              }
            },
          },
        });
      };

      if (window.YT?.Player) {
        initPlayer();
      } else {
        const existingScript = document.querySelector(
          'script[src="https://www.youtube.com/iframe_api"]'
        );
        const prevReady = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = () => {
          prevReady?.();
          initPlayer();
        };
        if (!existingScript) {
          const tag = document.createElement('script');
          tag.src = 'https://www.youtube.com/iframe_api';
          tag.async = true;
          document.head.appendChild(tag);
        }
      }

      return () => {
        cancelAnimationFrame(fadeRafRef.current);
        try {
          playerRef.current?.destroy();
        } catch {
          // Ignore cleanup errors
        }
        playerRef.current = null;
      };
    }, [onPlaybackReady]);

    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -left-[9999px] -top-[9999px] h-[200px] w-[200px] overflow-hidden opacity-0"
      >
        <div ref={containerRef} />
      </div>
    );
  }
);

YouTubeAudioEngine.displayName = 'YouTubeAudioEngine';
export default YouTubeAudioEngine;
