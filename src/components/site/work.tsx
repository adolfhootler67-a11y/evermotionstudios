"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  type MotionValue,
} from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { projects } from "@/lib/site-data";
import { useMediaQuery } from "@/lib/use-media-query";
import PatternWaves from "@/components/PatternWaves";

const ease = [0.16, 1, 0.3, 1] as const;

// Horizontal panel sizing (viewport-width units).
const INTRO_PANEL_VW = 58;
const PROJECT_PANEL_VW = 82;
const END_PAD_VW = 12;

export function Work() {
  // The immersive pinned experience needs enough horizontal room; below the
  // md breakpoint we fall back to a touch-friendly snap-scroll gallery.
  const isDesktop = useMediaQuery("(min-width: 768px)");

  if (!isDesktop) return <WorkMobile />;
  return <WorkDesktop />;
}

/* ------------------------------------------------------------------ *
 * Desktop — pinned, scroll-linked horizontal gallery
 * ------------------------------------------------------------------ */

function WorkDesktop() {
  const sectionRef = useRef<HTMLElement>(null);
  const [travel, setTravel] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Direct 1:1 mapping to vertical scroll (smooth + tightly connected).
  const x = useTransform(scrollYProgress, [0, 1], [0, -travel]);
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  // Current project index for the indicator (subscribes to progress).
  const [activeIdx, setActiveIdx] = useState(0);
  useEffect(() => {
    const unsub = scrollYProgress.on("change", (v) => {
      const n = projects.length;
      const idx = Math.round(v * (n - 1));
      setActiveIdx(Math.max(0, Math.min(n - 1, idx)));
    });
    return () => unsub();
  }, [scrollYProgress]);

  // Compute horizontal travel (px) from panel widths + viewport.
  useEffect(() => {
    const recompute = () => {
      const vw = window.innerWidth;
      const trackVw =
        INTRO_PANEL_VW + projects.length * PROJECT_PANEL_VW + END_PAD_VW;
      const travelVw = Math.max(0, trackVw - 100);
      setTravel((travelVw / 100) * vw);
    };
    recompute();
    window.addEventListener("resize", recompute);
    return () => window.removeEventListener("resize", recompute);
  }, []);

  // Section height controls how much vertical scroll the pin lasts.
  const sectionHeightVh = projects.length * 100;

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative bg-ink"
      style={{ height: `${sectionHeightVh}vh` }}
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        <HorizontalTrack x={x} onActiveChange={setActiveIdx} />

        {/* Edge fades so outgoing/incoming panels soften gracefully */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 md:w-24"
          style={{
            background:
              "linear-gradient(to right, var(--ink) 0%, rgba(8,9,11,0) 100%)",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 md:w-20"
          style={{
            background:
              "linear-gradient(to left, var(--ink) 0%, rgba(8,9,11,0) 100%)",
          }}
        />

        {/* Pinned "work" label + progress indicator (always visible) */}
        <div className="pointer-events-none absolute bottom-6 left-6 z-20 md:bottom-8 md:left-10">
          <div className="flex items-center gap-3">
            <span className="font-display text-sm font-semibold lowercase tracking-tight text-white">
              work
            </span>
            <span className="font-body text-[11px] tracking-[0.2em] text-neutral-500 uppercase">
              {String(activeIdx + 1).padStart(2, "0")} /{" "}
              {String(projects.length).padStart(2, "0")}
            </span>
          </div>
          <div className="mt-3 h-px w-40 overflow-hidden bg-white/10 md:w-56">
            <motion.div
              className="h-full bg-white/70"
              style={{ width: progressWidth }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function HorizontalTrack({
  x,
  onActiveChange,
}: {
  x: MotionValue<number>;
  onActiveChange: (i: number) => void;
}) {
  // Floating cursor-follow preview state.
  const [previewIdx, setPreviewIdx] = useState<number | null>(null);
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const sx = useSpring(cursorX, { stiffness: 350, damping: 30, mass: 0.5 });
  const sy = useSpring(cursorY, { stiffness: 350, damping: 30, mass: 0.5 });

  const handleMove = (e: React.MouseEvent) => {
    const w = 360;
    const h = 260;
    const px = e.clientX;
    const py = e.clientY;
    const flip = px + w / 2 > window.innerWidth - 24;
    cursorX.set(px + (flip ? -w / 2 - 10 : w / 2 + 10));
    cursorY.set(py - h / 2);
  };

  return (
    <>
      <motion.div
        className="flex h-full items-stretch will-change-transform"
        style={{ x }}
        onMouseMove={handleMove}
        onMouseLeave={() => {
          setPreviewIdx(null);
          onActiveChange(0);
        }}
      >
        {/* Intro panel — PatternWaves lives BEHIND the heading / intro copy only,
            clipped to this panel so it never touches the project showcase. */}
        <div
          className="relative flex h-full shrink-0 flex-col justify-center overflow-hidden px-10 md:px-16"
          style={{ width: `${INTRO_PANEL_VW}vw` }}
        >
          <div className="absolute inset-0" aria-hidden="true">
            <PatternWaves
              preset="silk"
              color="#a22ad0"
              backgroundColor="#08090b"
              opacity={0.45}
              fade="edges"
              interactive={false}
              className="h-full w-full"
            />
          </div>
          <div className="relative z-10">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-accent" />
              <span className="font-body text-[12px] tracking-[0.2em] text-neutral-500 uppercase">
                Selected Work
              </span>
            </div>
            <h2 className="font-display display-tight text-[clamp(3.5rem,11vw,9rem)] font-semibold text-white lowercase">
              work
            </h2>
            <p className="mt-6 max-w-xs font-body text-sm leading-relaxed text-neutral-400">
              A selection of concept &amp; studio projects. Each one explores a
              different idea — full case studies on request.
            </p>
            <div className="mt-8 flex items-center gap-2 font-body text-[11px] tracking-[0.2em] text-neutral-500 uppercase">
              <span>Scroll to explore</span>
              <motion.span
                animate={{ x: [0, 6, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              >
                <ArrowRight size={14} />
              </motion.span>
            </div>
          </div>
        </div>

        {/* Project panels */}
        {projects.map((p, i) => (
          <ProjectPanel
            key={p.slug}
            project={p}
            index={i}
            onEnter={() => {
              setPreviewIdx(i);
              onActiveChange(i);
            }}
          />
        ))}

        {/* Trailing spacer so the last project has breathing room */}
        <div style={{ width: `${END_PAD_VW}vw` }} className="shrink-0" />
      </motion.div>

      {/* Floating cursor-follow preview card */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-30"
        style={{ x: sx, y: sy }}
        aria-hidden="true"
      >
        <AnimatePresence mode="popLayout">
          {previewIdx !== null && (
            <PreviewCard key={projects[previewIdx].slug} index={previewIdx} />
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}

function ProjectPanel({
  project,
  index,
  onEnter,
}: {
  project: (typeof projects)[number];
  index: number;
  onEnter: () => void;
}) {
  return (
    <div
      className="group relative flex h-full shrink-0 items-center overflow-hidden border-r border-hairline"
      style={{ width: `${PROJECT_PANEL_VW}vw` }}
      onMouseEnter={onEnter}
    >
      {/* giant faint index number */}
      <span className="pointer-events-none absolute -left-2 top-1/2 -translate-y-1/2 select-none font-display text-[42vw] font-semibold leading-none text-white/[0.03] md:text-[28vw]">
        {String(index + 1).padStart(2, "0")}
      </span>

      <div className="relative z-10 w-full px-10 md:px-16">
        <div className="mb-5 flex items-center gap-3">
          <span
            className="h-2 w-2 rounded-full"
            style={{ background: project.accent }}
          />
          <span className="font-body text-[12px] tracking-[0.2em] text-neutral-500 uppercase">
            {project.category}
          </span>
        </div>
        <h3 className="font-display text-[clamp(3rem,9vw,7rem)] font-semibold lowercase leading-[0.9] tracking-tight text-white transition-transform duration-500 group-hover:translate-x-2">
          {project.title}
        </h3>
        <div className="mt-6 flex items-start gap-6">
          <span className="mt-0.5 font-body text-sm text-neutral-500">
            {project.year}
          </span>
          <span className="mt-0.5 font-body text-sm text-neutral-600">—</span>
          <span className="max-w-md font-body text-sm leading-relaxed text-neutral-500">
            {project.description}
          </span>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          {/* Live demo link — placeholder destination until real URLs exist */}
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white/[0.02] px-5 py-2.5 font-body text-[11px] font-medium tracking-[0.18em] text-white uppercase transition-colors duration-300 hover:border-white/40 hover:bg-white/[0.06]"
            aria-label={`View live demo — ${project.title}`}
          >
            View Live Demo
            <ArrowUpRight size={13} className="text-accent" />
          </a>
          <span className="inline-flex items-center gap-2 font-body text-[11px] tracking-[0.2em] text-neutral-400 uppercase">
            <span>Hover to preview</span>
            <ArrowUpRight size={13} className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </div>
  );
}

function PreviewCard({ index }: { index: number }) {
  const p = projects[index];
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
      animate={{ opacity: 1, scale: 1, rotate: -3 }}
      exit={{ opacity: 0, scale: 0.9, rotate: -2 }}
      transition={{ duration: 0.4, ease }}
      className="crisp-img relative h-[260px] w-[360px] overflow-hidden rounded-xl border border-white/15 shadow-2xl shadow-black/60"
    >
      <img
        src={p.image}
        alt={p.title}
        className="h-full w-full object-cover"
        loading="eager"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
      <div className="absolute bottom-4 left-4 right-4">
        <div className="font-body text-[11px] tracking-[0.15em] text-white/70 uppercase">
          {p.category}
        </div>
        <div className="font-display text-xl font-semibold text-white">
          {p.title}
        </div>
      </div>
      <span
        className="absolute right-3 top-3 h-2 w-2 rounded-full"
        style={{ background: p.accent }}
      />
    </motion.div>
  );
}

/* ------------------------------------------------------------------ *
 * Mobile / touch — horizontal snap gallery with inline images
 * ------------------------------------------------------------------ */

function WorkMobile() {
  const trackRef = useRef<HTMLDivElement>(null);

  return (
    <section id="work" className="relative bg-ink py-20 md:py-28">
      {/* PatternWaves behind the mobile header block only — cards stay clean */}
      <div className="relative overflow-hidden px-6 md:px-10">
        <div className="absolute inset-0" aria-hidden="true">
          <PatternWaves
            preset="silk"
            color="#a22ad0"
            backgroundColor="#08090b"
            opacity={0.35}
            fade="edges"
            interactive={false}
            className="h-full w-full"
          />
        </div>
        <div className="relative z-10">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-accent" />
            <span className="font-body text-[12px] tracking-[0.2em] text-neutral-500 uppercase">
              Selected Work
            </span>
          </div>
          <h2 className="font-display display-tight text-[clamp(3.5rem,16vw,6rem)] font-semibold text-white lowercase">
            work
          </h2>
          <p className="mt-4 max-w-xs font-body text-sm leading-relaxed text-neutral-400">
            Swipe through a selection of concept &amp; studio projects.
          </p>
        </div>
      </div>

      <div
        ref={trackRef}
        className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-6 [scrollbar-width:none] md:px-10 [&::-webkit-scrollbar]:hidden"
      >
        {/* Intro card */}
        <div className="flex h-[60vh] min-h-[420px] w-[78vw] shrink-0 snap-center flex-col justify-center rounded-2xl border border-hairline bg-ink-2 px-7">
          <span className="font-body text-[11px] tracking-[0.2em] text-neutral-500 uppercase">
            EverMotion Studios
          </span>
          <span className="mt-3 font-display text-2xl font-semibold text-white">
            Concept &amp; studio projects
          </span>
          <span className="mt-2 font-body text-sm text-neutral-500">
            Swipe →
          </span>
        </div>

        {projects.map((p, i) => (
          <div
            key={p.slug}
            className="relative h-[60vh] min-h-[420px] w-[78vw] shrink-0 snap-center overflow-hidden rounded-2xl border border-hairline"
          >
            <img
              src={p.image}
              alt={p.title}
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
            <div className="absolute left-5 top-5 flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full"
                style={{ background: p.accent }}
              />
              <span className="font-body text-[11px] tracking-[0.2em] text-white/70 uppercase">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <div className="absolute bottom-5 left-5 right-5">
              <div className="font-body text-[11px] tracking-[0.15em] text-white/70 uppercase">
                {p.category}
              </div>
              <div className="font-display text-3xl font-semibold lowercase text-white">
                {p.title}
              </div>
              <div className="mt-1 font-body text-xs text-white/60">
                {p.year}
              </div>
              <p className="mt-3 font-body text-[13px] leading-relaxed text-white/65">
                {p.description}
              </p>
              {/* Live demo link — placeholder destination until real URLs exist */}
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-4 py-2 font-body text-[10px] font-medium tracking-[0.18em] text-white uppercase backdrop-blur-sm transition-colors duration-300 hover:border-white/40 hover:bg-white/[0.12]"
                aria-label={`View live demo — ${p.title}`}
              >
                View Live Demo
                <ArrowUpRight size={12} className="text-accent" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
