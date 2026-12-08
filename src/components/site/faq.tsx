"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { faqs } from "@/lib/site-data";
import { Reveal } from "./reveal";

const ease = [0.16, 1, 0.3, 1] as const;

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative px-6 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1600px]">
        <Reveal className="flex items-center gap-3">
          <span className="h-px w-8 bg-accent" />
          <span className="font-body text-[12px] tracking-[0.2em] text-neutral-500 uppercase">
            FAQ
          </span>
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="mt-5 font-display display-tight text-[clamp(3rem,11vw,9rem)] font-semibold lowercase text-white">
            common questions.
          </h2>
        </Reveal>

        {/* Accordion */}
        <Reveal delay={0.1} className="mt-14 md:mt-20">
          <div className="border-t border-hairline">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q} className="border-b border-hairline">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    className="group flex w-full items-center justify-between gap-6 py-6 text-left md:py-7"
                  >
                    <span className="flex items-baseline gap-5 md:gap-8">
                      <span className="w-[1.75rem] shrink-0 font-body text-sm text-neutral-600 tabular-nums">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-xl font-semibold tracking-tight text-white md:text-2xl">
                        {f.q}
                      </span>
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.3, ease }}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-hairline transition-colors duration-300 group-hover:border-white/40"
                    >
                      <Plus size={14} className="text-neutral-300" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease }}
                        className="overflow-hidden"
                      >
                        <div className="flex gap-5 pb-7 md:gap-8">
                          <span
                            aria-hidden
                            className="w-[1.75rem] shrink-0"
                          />
                          <p className="max-w-2xl font-body text-sm leading-relaxed text-neutral-400 md:text-[15px]">
                            {f.a}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
