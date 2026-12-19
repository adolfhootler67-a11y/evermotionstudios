
"use client";

import Link from "next/link";
import Image from "next/image";
import { useCallback, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Nav } from "@/components/site/nav";
import { Footer } from "@/components/site/footer";
import { Marquee } from "@/components/site/marquee";
import GradientASCII from "@/components/GradientASCII";
import { useScramble } from "@/lib/use-scramble";
import { useIsTouch } from "@/lib/use-is-touch";

const ease = [0.16, 1, 0.3, 1] as const;

const services = [
  {
    number: "01",
    title: "Custom Website Design",
    description:
      "Distinctive website designs built around your business, brand identity, and goals.",
  },
  {
    number: "02",
    title: "Responsive Development",
    description:
      "Seamless experiences across desktop, tablet, and mobile devices, with every detail considered.",
  },
  {
    number: "03",
    title: "Business Websites",
    description:
      "Professional websites that communicate your value, build trust, and turn visitors into potential customers.",
  },
  {
    number: "04",
    title: "SEO Foundations",
    description:
      "Well-structured pages, metadata, and technical foundations that help search engines understand your website.",
  },
];

const steps = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We learn about your business, audience, goals, and what makes your brand different.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "We shape the visual direction and create a website experience that fits your brand.",
  },
  {
    number: "03",
    title: "Development",
    description:
      "We build a responsive, high-performance website and refine the details across devices.",
  },
  {
    number: "04",
    title: "Launch",
    description:
      "We prepare your website for launch and help bring your business online.",
  },
];

const faqs = [
  {
    question: "How much does a professional website cost?",
    answer:
      "Our website projects start from $290. The final price depends on the number of pages, features, and requirements of your project.",
  },
  {
    question: "Will my website work on mobile devices?",
    answer:
      "Yes. We design responsive websites that adapt to mobile phones, tablets, laptops, and desktop screens.",
  },
  {
    question: "Can you design a website for my business?",
    answer:
      "Yes. We work with businesses across different industries and create websites tailored to their brand, goals, and audience.",
  },
  {
    question: "Do you work with clients worldwide?",
    answer:
      "Yes. EverMotion Studios works remotely with businesses around the world, making collaboration simple and flexible.",
  },
];

export default function WebDesignPage() {
  const isTouch = useIsTouch();
  const [scrambleTrigger, setScrambleTrigger] = useState(0);
  const [titleHovered, setTitleHovered] = useState(false);

  const line1 = useScramble("WEB DESIGN", scrambleTrigger);
  const line2 = useScramble("FOR BUSINESS", scrambleTrigger);

  const onTitleEnter = useCallback(() => {
    setTitleHovered(true);
    setScrambleTrigger((v) => v + 1);
  }, []);

  const onTitleLeave = useCallback(() => setTitleHovered(false), []);

  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const sx = useSpring(cursorX, {
    stiffness: 280,
    damping: 24,
    mass: 0.6,
  });
  const sy = useSpring(cursorY, {
    stiffness: 280,
    damping: 24,
    mass: 0.6,
  });

  const onTitleMove = useCallback(
    (e: React.MouseEvent) => {
      if (isTouch) return;
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    },
    [cursorX, cursorY, isTouch]
  );

  return (
    <div className="grain relative flex min-h-screen flex-col bg-ink">
      <Nav />

      <main className="flex-1">
        <section className="relative flex min-h-[100svh] flex-col overflow-hidden">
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

          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 z-0"
            style={{
              background:
                "radial-gradient(ellipse 75% 65% at 50% 50%, rgba(8,9,11,0.55) 0%, rgba(8,9,11,0.15) 60%, rgba(8,9,11,0) 100%)",
            }}
          />

          <div className="relative z-10 flex w-full flex-1 flex-col items-center justify-center px-6 pt-20 pb-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease }}
              className="mb-6"
            >
              <Image
                src="/logo.png"
                alt="EverMotion Studios logo"
                width={63}
                height={36}
                priority
                className="h-9 w-auto"
              />
            </motion.div>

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
                Professional Web Design
              </span>
            </motion.div>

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
                  className="block text-[clamp(2rem,9vw,8rem)] font-bold"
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

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.7, ease }}
              className="mt-8 max-w-2xl font-display text-[clamp(1.1rem,2.4vw,1.6rem)] font-medium italic text-neutral-200"
            >
              Modern websites. Meaningful first impressions.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.82, ease }}
              className="mt-5 max-w-xl font-body text-[15px] leading-relaxed text-neutral-400 md:text-base"
            >
              We design and develop professional websites for businesses
              worldwide, combining thoughtful design, responsive development,
              and a strong digital presence.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.94, ease }}
              className="mt-10 flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-center sm:gap-4"
            >
              <Link
                href="/#contact"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 font-body text-sm font-medium text-ink transition-transform duration-300 hover:scale-[1.02] sm:w-auto"
              >
                Start a Project
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>

              <Link
                href="/#work"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-hairline bg-white/[0.02] px-7 py-3.5 font-body text-sm font-medium text-white backdrop-blur-sm transition-colors duration-300 hover:border-white/40 hover:bg-white/[0.06] sm:w-auto"
              >
                Explore Our Work
                <span className="h-1 w-1 rounded-full bg-accent transition-transform duration-300 group-hover:scale-150" />
              </Link>
            </motion.div>
          </div>

          <Marquee />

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

        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease }}
          className="border-t border-hairline px-6 py-24 md:px-12 md:py-32"
        >
          <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
            <div>
              <p className="mb-4 font-body text-xs tracking-[0.2em] text-neutral-400 uppercase">
                Web Design for Businesses
              </p>
              <h2 className="font-integral text-3xl font-bold leading-tight text-white md:text-5xl">
                Your website is your business&apos; first impression.
              </h2>
            </div>

            <div className="space-y-6 font-body text-base leading-relaxed text-neutral-400">
              <p>
                A professional website helps customers understand who you are,
                what you offer, and why they should choose your business.
                It&apos;s an essential part of building credibility and growing
                your presence online.
              </p>
              <p>
                EverMotion Studios creates modern business websites that
                balance visual identity, usability, responsive layouts, and
                clear communication.
              </p>
            </div>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease }}
          className="border-t border-hairline px-6 py-24 md:px-12 md:py-32"
        >
          <div className="mx-auto max-w-6xl">
            <p className="mb-4 font-body text-xs tracking-[0.2em] text-neutral-400 uppercase">
              What We Do
            </p>
            <h2 className="mb-14 max-w-3xl font-integral text-3xl font-bold leading-tight text-white md:text-5xl">
              Website Design and Development Built Around Your Business.
            </h2>

            <div className="grid gap-x-8 gap-y-12 md:grid-cols-2">
              {services.map((service, i) => (
                <motion.div
                  key={service.number}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: i * 0.1, ease }}
                  className="border-t border-hairline pt-6"
                >
                  <p className="font-body text-sm text-neutral-500">
                    {service.number}
                  </p>
                  <h3 className="mt-4 font-display text-xl font-medium text-white md:text-2xl">
                    {service.title}
                  </h3>
                  <p className="mt-4 max-w-lg font-body leading-relaxed text-neutral-400">
                    {service.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease }}
          className="border-t border-hairline px-6 py-24 md:px-12 md:py-32"
        >
          <div className="mx-auto max-w-6xl">
            <p className="mb-4 font-body text-xs tracking-[0.2em] text-neutral-400 uppercase">
              Our Process
            </p>
            <h2 className="mb-14 font-integral text-3xl font-bold text-white md:text-5xl">
              From Idea to Launch.
            </h2>

            <div className="grid gap-8 md:grid-cols-4">
              {steps.map((step, i) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: i * 0.1, ease }}
                  className="border-t border-hairline pt-6"
                >
                  <p className="font-body text-sm text-neutral-500">
                    {step.number}
                  </p>
                  <h3 className="mt-4 font-display text-xl font-medium text-white">
                    {step.title}
                  </h3>
                  <p className="mt-3 font-body leading-relaxed text-neutral-400">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease }}
          className="border-t border-hairline px-6 py-24 md:px-12 md:py-32"
        >
          <div className="mx-auto max-w-6xl">
            <p className="mb-4 font-body text-xs tracking-[0.2em] text-neutral-400 uppercase">
              Frequently Asked Questions
            </p>
            <h2 className="mb-14 font-integral text-3xl font-bold text-white md:text-5xl">
              Web Design FAQs.
            </h2>

            <div className="max-w-4xl">
              {faqs.map((faq, i) => (
                <motion.div
                  key={faq.question}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.08, ease }}
                  className="border-t border-hairline py-7"
                >
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <h3 className="font-display text-lg font-medium text-white md:text-xl">
                        {faq.question}
                      </h3>
                      <p className="mt-3 font-body leading-relaxed text-neutral-400">
                        {faq.answer}
                      </p>
                    </div>
                    <span className="mt-1 text-neutral-400">
                      <ArrowUpRight size={20} />
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease }}
          className="border-t border-hairline px-6 py-24 md:px-12 md:py-32"
        >
          <div className="mx-auto max-w-6xl">
            <p className="mb-5 font-body text-xs tracking-[0.2em] text-neutral-400 uppercase">
              Let&apos;s Build Something
            </p>
            <h2 className="max-w-4xl font-integral text-4xl font-bold leading-tight text-white md:text-6xl">
              Ready to Build a Better Website for Your Business?
            </h2>
            <p className="mt-6 max-w-xl font-body leading-relaxed text-neutral-400">
              Let&apos;s create a modern, professional online presence that
              reflects your brand and helps your business move forward.
            </p>
            <Link
              href="/#contact"
              className="group mt-10 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-body text-sm font-medium text-ink transition-transform duration-300 hover:scale-[1.02]"
            >
              Start Your Project
              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </motion.section>
      </main>

      <Footer />
    </div>
  );
}
