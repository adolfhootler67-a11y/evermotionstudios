"use client";

import Lenis from "lenis";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from "react";

type ScrollTarget = string | number | HTMLElement;

type LenisContextValue = {
  /** Smooth-scroll to a selector, pixel offset, or element. */
  scrollTo: (target: ScrollTarget, opts?: ScrollOpts) => void;
  /** Pause Lenis (e.g. while an overlay is open). */
  stop: () => void;
  /** Resume Lenis. */
  start: () => void;
};

type ScrollOpts = {
  /** Pixel offset applied to the final scroll position (negative = scroll above target). */
  offset?: number;
  /** Animation duration in ms. */
  duration?: number;
  /** Jump instantly (no easing). */
  immediate?: boolean;
};

const LenisContext = createContext<LenisContextValue>({
  scrollTo: () => {},
  stop: () => {},
  start: () => {},
});

export function useLenisCtx() {
  return useContext(LenisContext);
}

export function LenisProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
      // Respect user preference — no smoothing, native scroll only.
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      // Let the OS handle horizontal touch scrolling inside the work section.
      syncTouch: false,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = useCallback(
    (target: ScrollTarget, opts?: ScrollOpts) => {
      const lenis = lenisRef.current;
      const offset = opts?.offset ?? -72; // leave room for the fixed nav

      if (lenis) {
        lenis.scrollTo(target, {
          offset,
          duration: opts?.immediate ? 0 : (opts?.duration ?? 1.2),
          immediate: opts?.immediate,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
        return;
      }

      // Fallback (reduced-motion / no lenis): native smooth scroll.
      let top: number;
      if (typeof target === "number") top = target;
      else if (typeof target === "string") {
        const el = document.querySelector(target);
        if (!el) return;
        top = el.getBoundingClientRect().top + window.scrollY;
      } else {
        top = target.getBoundingClientRect().top + window.scrollY;
      }
      window.scrollTo({
        top: top + offset,
        behavior: opts?.immediate ? "auto" : "smooth",
      });
    },
    []
  );

  const stop = useCallback(() => {
    lenisRef.current?.stop();
  }, []);

  const start = useCallback(() => {
    lenisRef.current?.start();
  }, []);

  return (
    <LenisContext.Provider value={{ scrollTo, stop, start }}>
      {children}
    </LenisContext.Provider>
  );
}
