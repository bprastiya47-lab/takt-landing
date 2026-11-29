import Lenis from 'lenis';
import { gsap, ScrollTrigger, prefersReducedMotion } from './gsap';

let lenisInstance: Lenis | null = null;
let tickerCallback: ((time: number) => void) | null = null;

export const scrollState = {
  velocity: 0,
  direction: 1 as 1 | -1,
  scrollY: 0,
};

export function initLenis(): () => void {
  if (typeof window === 'undefined') return () => {};

  if (prefersReducedMotion()) {
    const onScroll = () => {
      scrollState.scrollY = window.scrollY;
      scrollState.velocity = 0;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }

  const lenis = new Lenis({
    duration: 1.05,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.4,
  });

  lenisInstance = lenis;

  lenis.on('scroll', (e: Lenis) => {
    scrollState.velocity = e.velocity;
    scrollState.direction = e.direction >= 0 ? 1 : -1;
    scrollState.scrollY = e.scroll;
    ScrollTrigger.update();
  });

  tickerCallback = (time: number) => {
    lenis.raf(time * 1000);
  };
  gsap.ticker.add(tickerCallback);
  gsap.ticker.lagSmoothing(0);

  const onResize = () => {
    ScrollTrigger.refresh();
  };
  window.addEventListener('resize', onResize);

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      ScrollTrigger.refresh();
    });
  }

  return () => {
    window.removeEventListener('resize', onResize);
    if (tickerCallback) {
      gsap.ticker.remove(tickerCallback);
      tickerCallback = null;
    }
    lenis.destroy();
    lenisInstance = null;
  };
}

export function pauseLenis() {
  lenisInstance?.stop();
}

export function resumeLenis() {
  lenisInstance?.start();
}

export function scrollToTarget(target: string | number) {
  if (lenisInstance) {
    lenisInstance.scrollTo(target, { offset: -24, duration: 1.1 });
  } else if (typeof target === 'string') {
    const el = document.querySelector(target);
    el?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  } else {
    window.scrollTo({ top: target, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }
}
