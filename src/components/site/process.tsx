"use client";

import { processSteps } from "@/lib/site-data";
import { Reveal } from "./reveal";

export function Process() {
  return (
    <section id="process" className="relative px-6 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1600px]">
        <Reveal className="flex items-center gap-3">
          <span className="h-px w-8 bg-accent" />
          <span className="font-body text-[12px] tracking-[0.2em] text-neutral-500 uppercase">
            Our Process
          </span>
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="mt-5 font-display display-tight text-[clamp(2.5rem,6.5vw,5.75rem)] font-semibold lowercase text-white">
            from idea to launch
            <span className="block">
              in <span className="text-accent">3 simple steps</span>.
            </span>
          </h2>
        </Reveal>

        {/* Steps */}
        <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-3 md:gap-12">
          {processSteps.map((s, i) => (
            <Reveal key={s.no} delay={0.08 + i * 0.1}>
              <div className="border-t border-hairline pt-8">
                <span
                  aria-hidden
                  className="font-display text-[clamp(3.25rem,4.5vw,4.25rem)] font-semibold leading-none tracking-tight"
                  style={{
                    WebkitTextStroke: "1.5px rgba(255,255,255,0.35)",
                    color: "transparent",
                  }}
                >
                  {s.no}
                </span>
                <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight text-white md:text-3xl">
                  {s.title}
                </h3>
                <p className="mt-4 max-w-sm font-body text-sm leading-relaxed text-neutral-400 md:text-[15px]">
                  {s.summary}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
