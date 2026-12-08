"use client";

import { useSyncExternalStore } from "react";

/**
 * Reliable touch-device detection.
 *
 * A real touch device reports BOTH touch points and a coarse pointer.
 * Headless browsers (and some desktops) mis-report `(hover: none)`, so we
 * combine `maxTouchPoints > 0` with `(pointer: coarse)` to avoid false
 * positives that would otherwise disable hover-driven effects on desktop.
 */
const COARSE_QUERY = "(pointer: coarse)";

function subscribe(cb: () => void) {
  const mql = window.matchMedia(COARSE_QUERY);
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
}

function getSnapshot() {
  return (
    typeof navigator !== "undefined" &&
    navigator.maxTouchPoints > 0 &&
    window.matchMedia(COARSE_QUERY).matches
  );
}

function getServerSnapshot() {
  return false;
}

export function useIsTouch() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
