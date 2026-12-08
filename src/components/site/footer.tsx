"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { navLinks, studio } from "@/lib/site-data";

const socials = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "Email", href: `mailto:${studio.email}` },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-hairline bg-ink-2">
      <div className="mx-auto max-w-[1600px] px-6 py-12 md:px-10 md:py-14">
        {/* Top: brand + back to top */}
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <a
              href="#top"
              className="group flex items-center gap-3"
              aria-label="EverMotion Studios — back to top"
            >
              <Image
                src="/logo.png"
                alt="EverMotion Studios {ES} monogram"
                width={63}
                height={36}
                className="h-8 w-auto md:h-9"
              />
              <span className="font-display text-xl font-semibold tracking-tight text-white md:text-2xl">
                EverMotion Studios
              </span>
            </a>
            <p className="mt-3 max-w-xs font-body text-sm leading-relaxed text-neutral-500">
              {studio.tagline}
            </p>
          </div>

          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:gap-14">
            {/* nav */}
            <nav className="flex flex-col gap-2.5">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="link-underline w-fit font-body text-sm text-neutral-400 transition-colors hover:text-white"
                >
                  {l.label}
                </a>
              ))}
            </nav>

            {/* socials */}
            <div className="flex flex-col gap-2.5">
              {socials.map((s) => {
                const isMail = s.href.startsWith("mailto:");
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    {...(isMail
                      ? {}
                      : { target: "_blank", rel: "noopener noreferrer" })}
                    className="link-underline w-fit font-body text-sm text-neutral-400 transition-colors hover:text-white"
                  >
                    {s.label}
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* divider */}
        <div className="my-8 h-px w-full bg-hairline" />

        {/* Bottom bar */}
        <div className="flex flex-col-reverse items-start justify-between gap-6 sm:flex-row sm:items-center">
          <p className="font-body text-xs text-neutral-600">
            © {new Date().getFullYear()} EverMotion Studios. All rights
            reserved.
          </p>
          <p className="font-body text-xs text-neutral-600">
            Made with{" "}
            <span className="text-accent">care</span> &amp; attention to
            detail.
          </p>
          <motion.a
            href="#top"
            whileHover={{ y: -2 }}
            className="group inline-flex items-center gap-2 font-body text-xs text-neutral-400 transition-colors hover:text-white"
          >
            Back to top
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-hairline transition-colors group-hover:border-white/40">
              <ArrowUp size={13} />
            </span>
          </motion.a>
        </div>
      </div>
    </footer>
  );
}
