"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { packages, type Package } from "@/lib/site-data";
import { Reveal } from "./reveal";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

export function Services() {
  return (
    <section id="services" className="relative px-6 py-24 md:px-10 md:py-36">
      {/* subtle accent backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 80% 30%, rgba(91,157,255,0.07), transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-[1600px]">
        <Reveal className="flex items-center gap-3">
          <span className="h-px w-8 bg-accent" />
          <span className="font-body text-[12px] tracking-[0.2em] text-neutral-500 uppercase">
            What we do
          </span>
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="mt-5 font-display display-tight text-[clamp(2.75rem,8vw,7.5rem)] font-semibold lowercase text-white">
            services <span className="text-accent">&amp;</span> packages
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-6 max-w-2xl font-display text-xl font-medium leading-snug text-neutral-200 md:text-2xl">
            Transparent, all-in-one pricing. Design and development included
            — no hidden fees, no surprises.
          </p>
        </Reveal>

        {/* Package cards */}
        <div className="mt-12 grid gap-5 md:mt-16 md:grid-cols-2 md:gap-6">
          {packages.map((p, i) => (
            <Reveal key={p.no} delay={0.08 + i * 0.07}>
              <PackageCard pkg={p} />
            </Reveal>
          ))}
        </div>

        {/* Flexible-scope note */}
        <Reveal delay={0.12}>
          <div className="mt-6 rounded-xl border border-hairline bg-ink-2/60 px-5 py-4 md:px-6 md:py-5">
            <p className="max-w-3xl font-body text-sm leading-relaxed text-neutral-400">
              Building a small business on a tight budget?{" "}
              <a href="#contact" className="link-underline text-white">
                Reach out
              </a>{" "}
              — we offer flexible scopes and tailored payment plans to help
              early-stage brands get online.
            </p>
          </div>
        </Reveal>

        {/* Direct CTA — replaces the old "Get a tailored quote" link */}
        <Reveal delay={0.16}>
          <a
            href="#contact"
            className="group mt-10 inline-flex items-center gap-2 font-body text-sm text-white"
          >
            <span className="link-underline">Get a tailored quote</span>
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function PackageCard({ pkg }: { pkg: Package }) {
  const popular = pkg.popular === true;
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease }}
      className={cn(
        "relative flex h-full flex-col rounded-2xl border p-6 backdrop-blur-sm transition-colors duration-300 md:p-8",
        popular
          ? "border-accent/45 bg-accent/[0.05] hover:border-accent/70"
          : "border-hairline bg-elevated/30 hover:border-white/25"
      )}
    >
      {/* number + badge */}
      <div className="flex items-start justify-between gap-4">
        <span className="font-body text-sm text-neutral-600 tabular-nums">
          {pkg.no}
        </span>
        {popular && (
          <span className="rounded-full border border-accent/40 bg-accent/10 px-3 py-1 font-body text-[10px] font-medium tracking-[0.18em] text-accent uppercase">
            Most Popular
          </span>
        )}
        {pkg.addon && !popular && (
          <span className="rounded-full border border-hairline bg-white/[0.03] px-3 py-1 font-body text-[10px] tracking-[0.18em] text-neutral-400 uppercase">
            {pkg.addon}
          </span>
        )}
      </div>

      <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-white md:text-[1.75rem]">
        {pkg.title}
      </h3>

      <p className="mt-2 font-display text-3xl font-semibold tracking-tight text-white md:text-4xl">
        {pkg.price}
      </p>

      <p className="mt-1.5 font-body text-[13px] text-neutral-500">
        {pkg.tagline}
      </p>

      <p className="mt-4 font-body text-sm leading-relaxed text-neutral-400">
        {pkg.summary}
      </p>

      {pkg.includes.length > 0 && (
        <>
          <div className="my-6 h-px w-full bg-hairline" />
          <span className="font-body text-[11px] tracking-[0.18em] text-neutral-500 uppercase">
            Includes
          </span>
          <ul className="mt-4 space-y-2.5">
            {pkg.includes.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 font-body text-sm text-neutral-300"
              >
                <Check size={14} className="mt-[3px] shrink-0 text-accent" />
                {item}
              </li>
            ))}
          </ul>
        </>
      )}
    </motion.article>
  );
}
