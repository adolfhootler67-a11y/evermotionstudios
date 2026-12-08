"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { studio } from "@/lib/site-data";
import { useScramble } from "@/lib/use-scramble";
import { useIsTouch } from "@/lib/use-is-touch";
import { Marquee } from "./marquee";
import GradientASCII from "@/components/GradientASCII";

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const isTouch = useIsTouch();

  // --- Scramble trigger: increments on each hover of the title. ---
  const [scrambleTrigger, setScrambleTrigger] = useState(0);
  const [titleHovered, setTitleHovered] = useState(false);

  const line1 = useScramble("EVERMOTION", scrambleTrigger);
  const line2 = useScramble("STUDIOS", scrambleTrigger);

  const onTitleEnter = useCallback(() => {
    setTitleHovered(true);
    setScrambleTrigger((v) => v + 1);
  }, []);
  const onTitleLeave = useCallback(() => setTitleHovered(false), []);

  // --- Floating cursor target ---
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const sx = useSpring(cursorX, { stiffness: 280, damping: 24, mass: 0.6 });
  const sy = useSpring(cursorY, { stiffness: 280, damping: 24, mass: 0.6 });
  const onTitleMove = useCallback(
    (e: React.MouseEvent) => {
      if (isTouch) return;
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    },
    [cursorX, cursorY, isTouch]
  );

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col overflow-hidden"
    >
      {/* GradientASCII — animated violet ASCII field, the hero's signature backdrop.
          Pointer listeners are window-level, so content above never blocks them. */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <GradientASCII
          colors={["#000000", "#703885", "#a22ad0", "#4a0c61"]}
          shape="horizon"
          characters=" =+xX0S8#@"
          cellSize={18}
          density={0.8}
          className="h-full w-full"
        />
      </div>
      {/* soft ink veil so headline contrast stays editorial-black */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 65% at 50% 50%, rgba(8,9,11,0.55) 0%, rgba(8,9,11,0.15) 60%, rgba(8,9,11,0) 100%)",
        }}
      />

      <div className="relative z-10 flex w-full flex-1 flex-col items-center justify-center px-6 pt-20 pb-10 text-center">
        {/* ES monogram — official brand mark, transparent, no container */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease }}
          className="mb-6"
        >
          <Image
            src="/logo.png"
            alt="EverMotion Studios {ES} monogram"
            width={63}
            height={36}
            priority
            className="h-9 w-auto"
          />
        </motion.div>

        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-hairline bg-white/[0.03] px-4 py-1.5 backdrop-blur-sm"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
          <span className="font-body text-[12px] tracking-[0.18em] text-neutral-300 uppercase">
            Web Design & Development Studio
          </span>
        </motion.div>

        {/* Title — scramble + floating cursor target */}
        <div
          className="relative"
          onMouseEnter={onTitleEnter}
          onMouseLeave={onTitleLeave}
          onMouseMove={onTitleMove}
        >
          <h1 className="font-integral display-tight cursor-default text-white">
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.32, ease }}
              className="block text-[clamp(2.5rem,11.5vw,10rem)] font-bold"
            >
              {line1}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.46, ease }}
              className="block text-[clamp(2.5rem,11.5vw,10rem)] font-bold"
              style={{
                WebkitTextStroke: "1.5px rgba(255,255,255,0.85)",
                color: "transparent",
              }}
            >
              {line2}
              <span className="text-accent">.</span>
            </motion.span>
          </h1>
        </div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7, ease }}
          className="mt-8 max-w-2xl font-display text-[clamp(1.1rem,2.4vw,1.6rem)] font-medium italic text-neutral-200"
        >
          {studio.tagline}
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.82, ease }}
          className="mt-5 max-w-xl font-body text-[15px] leading-relaxed text-neutral-400 md:text-base"
        >
          {studio.description}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.94, ease }}
          className="mt-10 flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-center sm:gap-4"
        >
          <a
            href="#work"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 font-body text-sm font-medium text-ink transition-transform duration-300 hover:scale-[1.02] sm:w-auto"
          >
            Explore Our Work
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
          <a
            href="#contact"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-hairline bg-white/[0.02] px-7 py-3.5 font-body text-sm font-medium text-white backdrop-blur-sm transition-colors duration-300 hover:border-white/40 hover:bg-white/[0.06] sm:w-auto"
          >
            Start a Project
            <span className="h-1 w-1 rounded-full bg-accent transition-transform duration-300 group-hover:scale-150" />
          </a>
        </motion.div>
      </div>

      {/* Marquee strip pinned to the bottom of the hero viewport */}
      <Marquee />

      {/* Floating cursor target — desktop / hover devices only */}
      {!isTouch && (
        <motion.div
          className="pointer-events-none fixed left-0 top-0 z-40 hidden md:block"
          style={{ x: sx, y: sy }}
          aria-hidden="true"
        >
          <AnimatePresence>
            {titleHovered && (
              <motion.div
                initial={{ scale: 0, opacity: 0, rotate: -20 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                exit={{ scale: 0.6, opacity: 0, rotate: 30 }}
                transition={{ duration: 0.45, ease }}
                className="relative flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-ink-3/80 backdrop-blur-md shadow-2xl shadow-black/50"
              >
                {/* rotating outer ring */}
                <motion.span
                  className="absolute inset-1 rounded-full border border-dashed border-white/15"
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
                <div className="flex flex-col items-center gap-0.5">
                  <ArrowUpRight size={16} className="text-white" />
                  <span className="font-body text-[8px] font-medium tracking-[0.2em] text-white uppercase">
                    Explore
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </section>
  );
}
