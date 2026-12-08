"use client";

import { useEffect, useState } from "react";

const SCRAMBLE_CHARS =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*<>?/+=";

/**
 * Scramble-text-on-hover — recreates the Motion.dev "Scramble Text Hover"
 * effect using vanilla JS + React state (no Motion+ dependency required).
 *
 * Each character animates through random glyphs before resolving back to
 * the original text, with a left-to-right stagger so the reveal feels
 * intentional rather than a hard cut.
 *
 * @param text     The final string that must always resolve.
 * @param trigger  A value that changes each time the scramble should run.
 *                 When it changes (and is > 0), the animation plays once.
 */
export function useScramble(text: string, trigger: number) {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (trigger === 0) return; // skip initial mount

    const total = text.length;
    if (total === 0) return;

    const DURATION = 720; // ms — total scramble time
    const TICK = 32; // ms per frame
    const start = performance.now();

    const id = window.setInterval(() => {
      const elapsed = performance.now() - start;
      let out = "";
      for (let i = 0; i < total; i++) {
        // Stagger: earlier characters resolve sooner.
        const resolveAt = (i / total) * DURATION * 0.72;
        if (elapsed > resolveAt) {
          out += text[i];
        } else {
          out +=
            SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        }
      }
      setDisplay(out);

      if (elapsed > DURATION) {
        setDisplay(text);
        window.clearInterval(id);
      }
    }, TICK);

    return () => window.clearInterval(id);
  }, [trigger, text]);

  return display;
}
