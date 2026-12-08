"use client";

import { useMemo, useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { Reveal } from "./reveal";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

const paragraphs = [
  "EverMotion Studios is a web design and development studio focused on creating modern, visually impressive and functional digital experiences for businesses.",
  "We combine thoughtful design, modern development and attention to detail to build websites that help businesses establish a stronger online presence.",
];

const stats = [
  { value: "48–72h", label: "Fast Turnaround" },
  { value: "100%", label: "Mobile-First & Custom Built" },
  { value: "0%", label: "Platform Commission Solutions" },
];

export function About() {
  const textRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: textRef,
    offset: ["start 0.85", "end 0.5"],
  });

  // Flatten all words across paragraphs to assign each a global reveal range.
  const allWords = useMemo(() => {
    const list: { text: string; para: number; isLastInPara: boolean }[] = [];
    paragraphs.forEach((para, pi) => {
      const words = para.split(" ");
      words.forEach((w, wi) =>
        list.push({ text: w, para: pi, isLastInPara: wi === words.length - 1 })
      );
    });
    return list;
  }, []);

  const total = allWords.length;

  return (
    <section id="about" className="relative px-6 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1600px]">
        <Reveal className="flex items-center gap-3">
          <span className="h-px w-8 bg-accent" />
          <span className="font-body text-[12px] tracking-[0.2em] text-neutral-500 uppercase">
            About the studio
          </span>
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="mt-5 font-display display-tight text-[clamp(3.5rem,11vw,9rem)] font-semibold text-white lowercase">
            about
          </h2>
        </Reveal>

        {/* Editorial text — word-by-word scroll reveal (About section only) */}
        <div ref={textRef} className="mt-14 grid gap-12 md:mt-20 md:grid-cols-12">
          <div className="md:col-span-1 md:col-start-2" />
          <div className="md:col-span-9">
            {paragraphs.map((para, pi) => (
              <p
                key={pi}
                className={`font-display font-medium text-neutral-200 ${
                  pi === 0
                    ? "text-[clamp(1.4rem,3vw,2.4rem)] leading-[1.25] tracking-tight"
                    : "mt-8 text-[clamp(1.1rem,2.2vw,1.6rem)] leading-[1.4] tracking-tight text-neutral-300"
                }`}
              >
                {para.split(" ").map((word, wi) => {
                  // Global index of this word across all paragraphs.
                  let globalIdx = 0;
                  for (let k = 0; k < pi; k++)
                    globalIdx += paragraphs[k].split(" ").length;
                  globalIdx += wi;

                  if (reducedMotion) {
                    return (
                      <span key={wi} className="inline-block">
                        {word}
                        {wi < para.split(" ").length - 1 ? "\u00A0" : ""}
                      </span>
                    );
                  }

                  const start = (globalIdx / total) * 0.8;
                  const end = Math.min(1, start + 0.2);
                  return (
                    <Word
                      key={wi}
                      progress={scrollYProgress}
                      range={[start, end]}
                    >
                      {word}
                      {wi < para.split(" ").length - 1 ? "\u00A0" : ""}
                    </Word>
                  );
                })}
              </p>
            ))}

            {/* Stats row */}
            <div className="mt-14 grid grid-cols-1 gap-8 border-t border-hairline pt-10 sm:grid-cols-3">
              {stats.map((s, i) => (
                <Reveal key={s.label} delay={0.1 + i * 0.08}>
                  <div className="flex flex-col">
                    <span className="font-display text-3xl font-semibold text-white md:text-4xl">
                      {s.value}
                    </span>
                    <span className="mt-2 font-body text-sm text-neutral-500">
                      {s.label}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Word({
  children,
  progress,
  range,
}: {
  children: ReactNode;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  return (
    <motion.span className="inline-block" style={{ opacity }}>
      {children}
    </motion.span>
  );
}
