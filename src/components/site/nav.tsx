"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks, studio } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { useCurtains } from "./curtains";
import { useLenisCtx } from "@/lib/lenis";

const ease = [0.16, 1, 0.3, 1] as const;

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { transitionTo } = useCurtains();
  const { scrollTo, stop, start } = useLenisCtx();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Pause Lenis while the mobile menu overlay is open; resume on close.
  useEffect(() => {
    if (open) stop();
    else start();
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
      start();
    };
  }, [open, stop, start]);

  // Smooth-scroll a section into view via Lenis (used for the logo).
  const goTop = (e: React.MouseEvent) => {
    e.preventDefault();
    scrollTo("#top", { offset: 0, duration: 1.1 });
  };

  // Curtains transition for in-page nav targets.
  const goSection = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    transitionTo(href);
  };

  return (
    <>
      <motion.header
        initial={{ y: -28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease, delay: 0.1 }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
          scrolled
            ? "bg-ink/70 backdrop-blur-xl border-b border-hairline"
            : "bg-transparent border-b border-transparent"
        )}
      >
        <nav className="mx-auto flex h-16 md:h-20 max-w-[1600px] items-center justify-between px-6 md:px-10">
          {/* Logo — official {ES} monogram + wordmark, smooth scroll to top (no curtain) */}
          <a
            href="#top"
            onClick={goTop}
            className="group flex items-center gap-2.5"
            aria-label="EverMotion Studios — home"
          >
            <Image
              src="/logo.png"
              alt="EverMotion Studios {ES} monogram"
              width={49}
              height={28}
              priority
              className="h-7 w-auto"
            />
            <span className="font-display text-[15px] font-semibold tracking-tight text-white">
              EverMotion Studios
            </span>
          </a>

          {/* Desktop links — curtain transitions */}
          <div className="hidden items-center gap-9 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => goSection(e, link.href)}
                className="link-underline font-body text-[13px] font-medium tracking-wide text-neutral-300 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => goSection(e, "#contact")}
              className="group relative inline-flex items-center gap-2 rounded-full border border-hairline bg-white/0 px-4 py-2 font-body text-[13px] font-medium tracking-wide text-white transition-colors hover:bg-white hover:text-ink"
            >
              Start a Project
              <span className="h-1 w-1 rounded-full bg-accent transition-transform group-hover:scale-150" />
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center text-white md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </motion.header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[60] flex flex-col bg-ink/95 backdrop-blur-xl md:hidden"
          >
            <div className="mt-24 flex flex-col gap-2 px-6">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    setOpen(false);
                    // Defer the curtain transition until the menu overlay has
                    // begun closing so the wipe plays over the page, not the menu.
                    setTimeout(() => transitionTo(link.href), 120);
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.08 + i * 0.06,
                    ease,
                  }}
                  className="border-b border-hairline py-5 font-display text-4xl font-medium tracking-tight text-white"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href={`mailto:${studio.email}`}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.08 + navLinks.length * 0.06,
                  ease,
                }}
                className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-3 font-body text-sm font-medium text-ink"
              >
                Start a Project →
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
