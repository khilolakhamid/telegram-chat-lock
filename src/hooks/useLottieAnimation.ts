import { useEffect, useRef, useState } from 'react';
import { loadTgs } from '@/utils/loadTgs';

export type LottieStatus = 'idle' | 'loading' | 'ready' | 'error';

/**
 * Plays a TGS/Lottie animation from a URL inside the returned container
 * (lottie-web light SVG renderer, no expressions). The player is lazy-loaded
 * as a separate chunk. Without `src` the hook stays `idle`.
 */
export function useLottieAnimation<T extends HTMLElement>(src: string | undefined, { loop = true } = {}) {
  const containerRef = useRef<T>(null);
  const [status, setStatus] = useState<LottieStatus>(src ? 'loading' : 'idle');

  useEffect(() => {
    if (!src) {
      setStatus('idle');
      return;
    }
    let cancelled = false;
    let destroy: (() => void) | undefined;
    setStatus('loading');

    Promise.all([loadTgs(src), import('lottie-web/build/player/lottie_light')])
      .then(([animationData, { default: lottie }]) => {
        const container = containerRef.current;
        if (cancelled || !container) return;
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const animation = lottie.loadAnimation({
          container,
          renderer: 'svg',
          loop,
          autoplay: !reduceMotion,
          animationData,
          rendererSettings: { preserveAspectRatio: 'xMidYMid meet', progressiveLoad: false },
        });
        destroy = () => animation.destroy();
        setStatus('ready');
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        console.warn(`[useLottieAnimation] Failed to load animation ${src}:`, error);
        setStatus('error');
      });

    return () => {
      cancelled = true;
      destroy?.();
    };
  }, [src, loop]);

  return { containerRef, status };
}
