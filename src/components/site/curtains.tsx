"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { useLenisCtx } from "@/lib/lenis";

/**
 * Curtains: Stagger Wipe — a cinematic page transition.
 *
 * Six vertical panels rise from the top (staggered) to cover the screen,
 * the destination is scrolled into view while covered, then the panels
 * collapse downward (staggered) to reveal it.
 *
 * Palette uses only the existing EverMotion dark shades — no introduced
 * colours — so the wipe blends seamlessly with the site.
 */

const PANEL_COUNT = 6;
// Snappy ease — quick start, smooth settle. Keeps the wipe feeling responsive.
const EASE = [0.4, 0, 0.2, 1] as const;

// Existing EverMotion dark palette (no introduced colours).
const PANEL_COLORS = [
  "#08090b", // ink
  "#0c0d10", // ink-2
  "#101216", // ink-3
  "#16181d", // elevated
  "#0c0d10", // ink-2
  "#08090b", // ink
];

// Timing (ms) — snappy cinematic wipe. Cover/reveal are short and tight,
// and the destination scroll fires the instant the screen is covered.
const COVER_DURATION = 300; // per-panel grow time
const COVER_STAGGER = 22; // delay between panels during cover
const REVEAL_DURATION = 300; // per-panel collapse time
const REVEAL_STAGGER = 22;
const COVER_TOTAL = COVER_DURATION + COVER_STAGGER * (PANEL_COUNT - 1); // screen fully covered
const SCROLL_WINDOW = 60; // brief hold so the scroll can commit while covered
const REVEAL_TOTAL = REVEAL_DURATION + REVEAL_STAGGER * (PANEL_COUNT - 1);

type Phase = "idle" | "cover" | "reveal";

type CurtainContextValue = {
  /** Play the curtain wipe, then scroll to the target section. */
  transitionTo: (target: string) => void;
  /** True while a transition is in progress. */
  isTransitioning: boolean;
};

const CurtainContext = createContext<CurtainContextValue>({
  transitionTo: () => {},
  isTransitioning: false,
});

export function useCurtains() {
  return useContext(CurtainContext);
}

const containerVariants: Variants = {
  cover: { transition: { staggerChildren: COVER_STAGGER / 1000 } },
  reveal: { transition: { staggerChildren: REVEAL_STAGGER / 1000 } },
};

const panelVariants: Variants = {
  cover: {
    scaleY: 1,
    transition: { duration: COVER_DURATION / 1000, ease: EASE },
  },
  reveal: {
    scaleY: 0,
    transition: { duration: REVEAL_DURATION / 1000, ease: EASE },
  },
};

export function CurtainProvider({ children }: { children: ReactNode }) {
  const { scrollTo } = useLenisCtx();
  const [phase, setPhase] = useState<Phase>("idle");
  const guard = useRef(false);
  const timers = useRef<number[]>([]);

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  const transitionTo = useCallback(
    (target: string) => {
      if (guard.current) return; // prevent overlapping transitions
      guard.current = true;

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduceMotion) {
        // Skip the visual wipe — just smooth-scroll.
        scrollTo(target, { duration: 0.8 });
        window.setTimeout(() => {
          guard.current = false;
        }, 300);
        return;
      }

      setPhase("cover");

      // As soon as the screen is covered, jump-scroll to the destination
      // quickly so it's in place before the reveal starts.
      timers.current.push(
        window.setTimeout(() => {
          scrollTo(target, { duration: 0.45, offset: -72 });
        }, COVER_TOTAL)
      );

      // Begin the reveal immediately after the scroll has committed.
      timers.current.push(
        window.setTimeout(() => {
          setPhase("reveal");
        }, COVER_TOTAL + SCROLL_WINDOW)
      );

      // Reset to idle once the reveal completes (+ small safety margin).
      timers.current.push(
        window.setTimeout(() => {
          setPhase("idle");
          guard.current = false;
        }, COVER_TOTAL + SCROLL_WINDOW + REVEAL_TOTAL + 30)
      );
    },
    [scrollTo]
  );

  const origin = phase === "cover" ? "top" : "bottom";

  return (
    <CurtainContext.Provider
      value={{ transitionTo, isTransitioning: phase !== "idle" }}
    >
      {children}
      <AnimatePresence>
        {phase !== "idle" && (
          <motion.div
            key="curtains"
            className="fixed inset-0 z-[70] flex"
            aria-hidden="true"
            // Block stray pointer events during the wipe.
            style={{ pointerEvents: "auto" }}
            variants={containerVariants}
            initial="cover"
            animate={phase}
            exit={{ opacity: 1 }}
          >
            {Array.from({ length: PANEL_COUNT }).map((_, i) => (
              <motion.div
                key={i}
                className="h-full flex-1"
                style={{
                  backgroundColor: PANEL_COLORS[i % PANEL_COLORS.length],
                  transformOrigin: origin,
                  scaleY: 0,
                }}
                variants={panelVariants}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </CurtainContext.Provider>
  );
}
