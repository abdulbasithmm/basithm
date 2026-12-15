import Lenis from 'lenis';

let lenisInstance: Lenis | null = null;
let rafId: number | null = null;

export type LenisScrollHandler = (lenis: Lenis) => void;
const scrollListeners = new Set<LenisScrollHandler>();

export const initLenis = (): Lenis | null => {
  if (typeof window === 'undefined') return null;

  if (!lenisInstance) {
    lenisInstance = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.8,
      infinite: false,
    });

    lenisInstance.on('scroll', (e) => {
      scrollListeners.forEach((listener) => {
        try {
          listener(e);
        } catch (err) {
          console.error('Error in Lenis scroll listener:', err);
        }
      });
    });

    const raf = (time: number) => {
      lenisInstance?.raf(time);
      rafId = requestAnimationFrame(raf);
    };

    rafId = requestAnimationFrame(raf);
  }

  return lenisInstance;
};

export const getLenis = (): Lenis | null => lenisInstance;

/**
 * Register a scroll callback to receive Lenis scroll updates.
 * Fires immediately with the current state if Lenis is already instantiated.
 * Returns an unsubscribe cleanup function.
 */
export const onLenisScroll = (listener: LenisScrollHandler): (() => void) => {
  scrollListeners.add(listener);

  if (lenisInstance) {
    try {
      listener(lenisInstance);
    } catch (err) {
      console.error('Error in Lenis scroll listener:', err);
    }
  }

  return () => {
    scrollListeners.delete(listener);
  };
};

export const destroyLenis = () => {
  if (rafId !== null) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
  if (lenisInstance) {
    lenisInstance.destroy();
    lenisInstance = null;
  }
  scrollListeners.clear();
};

export const smoothScrollTo = (
  target: string | number | HTMLElement,
  options?: { offset?: number; duration?: number; onComplete?: () => void }
) => {
  if (lenisInstance) {
    lenisInstance.scrollTo(target, {
      offset: options?.offset ?? -64,
      duration: options?.duration ?? 1.2,
      onComplete: options?.onComplete,
    });
  } else {
    if (typeof target === 'string') {
      const selector = target.startsWith('#') ? target : `#${target}`;
      const el = document.querySelector(selector);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'smooth' });
    } else if (target instanceof HTMLElement) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }
};
