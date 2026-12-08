"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Loader2, Check } from "lucide-react";
import { toast } from "sonner";
import { studio, serviceOptions, FORMSPREE_ENDPOINT } from "@/lib/site-data";
import { useMediaQuery } from "@/lib/use-media-query";
import { Reveal } from "./reveal";
import PatternWaves from "@/components/PatternWaves";
import ASCIIText from "@/components/ASCIIText";

export function Contact() {
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [status, setStatus] = useState<{ kind: "success" | "error"; text: string } | null>(null);
  const doneTimer = useRef<number | null>(null);
  // Narrow viewports get a gentler tilt and finer ASCII cells so the heading
  // stays crisp and legible on small screens.
  const isCompact = useMediaQuery("(max-width: 767px)");

  // Return the button to its normal state a few seconds after success so
  // the form stays usable for another inquiry.
  useEffect(() => {
    return () => {
      if (doneTimer.current) window.clearTimeout(doneTimer.current);
    };
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") || "").trim(),
      email: String(data.get("email") || "").trim(),
      service: String(data.get("service") || "").trim(),
      budget: String(data.get("budget") || "").trim(),
      message: String(data.get("message") || "").trim(),
    };

    // Honeypot — bots that fill the hidden field are silently dropped.
    if (String(data.get("_gotcha") || "").trim() !== "") return;

    if (!payload.name || !payload.email || !payload.message) {
      setStatus({ kind: "error", text: "Please fill in your name, email and a short message." });
      toast.error("Please fill in your name, email and a short message.");
      return;
    }
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email);
    if (!emailOk) {
      setStatus({ kind: "error", text: "Please enter a valid email address." });
      toast.error("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: payload.name,
          email: payload.email,
          service: payload.service,
          budget: payload.budget,
          message: payload.message,
        }),
      });

      if (!res.ok) {
        // Formspree returns JSON errors (e.g. validation / rate limits).
        let reason = "Submission failed. Please try again.";
        try {
          const err = await res.json();
          if (err?.errors?.length && err.errors[0]?.message) {
            reason = err.errors[0].message;
          }
        } catch {
          /* non-JSON error body — use the default message */
        }
        throw new Error(reason);
      }

      setDone(true);
      setStatus({
        kind: "success",
        text: "Message sent — we'll be in touch shortly.",
      });
      toast.success("Message sent — we'll be in touch shortly.");
      form.reset();
      if (doneTimer.current) window.clearTimeout(doneTimer.current);
      doneTimer.current = window.setTimeout(() => setDone(false), 5000);
    } catch (err) {
      const text =
        err instanceof Error && err.message
          ? err.message
          : "Something went wrong. Please email us directly.";
      setStatus({
        kind: "error",
        text: `${text} You can also reach us at ${studio.email}.`,
      });
      toast.error(text);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden px-6 py-24 md:px-10 md:py-36">
      {/* PatternWaves — full-section animated backdrop behind all Contact content.
          Pointer listeners are window-level and never intercept the form. */}
      <div className="absolute inset-0" aria-hidden="true">
        <PatternWaves
          preset="silk"
          color="#a22ad0"
          backgroundColor="#08090b"
          opacity={0.4}
          fade="edges"
          interactive={true}
          className="h-full w-full"
        />
      </div>
      {/* soft veil keeps text/form contrast pristine above the waves */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 70% at 50% 45%, rgba(8,9,11,0.6) 0%, rgba(8,9,11,0.25) 55%, rgba(8,9,11,0) 100%)",
        }}
      />

      <div className="relative mx-auto max-w-[1600px]">
        <Reveal className="flex items-center gap-3">
          <span className="h-px w-8 bg-accent" />
          <span className="font-body text-[12px] tracking-[0.2em] text-neutral-500 uppercase">
            Contact
          </span>
        </Reveal>

        {/* LET'S TALK — React Bits ASCII Text effect (replaces TextPressure, which
            would conflict when stacked with the ASCII renderer). The wrapper is the
            positioned slot the absolute ASCIIText canvas fills. */}
        <Reveal delay={0.05}>
          {/* Local vignette quietly dims the PatternWaves streaks behind the
              heading so the ASCII glyphs keep contrast, plus a soft purple
              halo (drop-shadow) that outlines the letterforms in the
              palette's darker zones. */}
          <div className="relative mt-5 h-[clamp(4.5rem,11vw,9rem)] w-full">
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-x-16 -inset-y-24"
              style={{
                background:
                  "radial-gradient(ellipse 62% 72% at 50% 50%, rgba(8,9,11,0.88) 0%, rgba(8,9,11,0.4) 55%, rgba(8,9,11,0) 82%)",
              }}
            />
            <div
              style={{ filter: "drop-shadow(0 0 10px rgba(162,42,208,0.5))" }}
              className="absolute inset-0"
            >
              <ASCIIText
                text="LET'S TALK"
                colors={["#a22ad0", "#4a0c61", "#703885"]}
                fontFamily="'Space Grotesk', ui-monospace, monospace"
                fontUrl="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&display=swap"
                fontWeight={700}
                textColor="#fdf9f3"
                blocks={0.08}
                autoScale
                textScale={1}
                asciiFontSize={isCompact ? 7 : 8}
                tilt={isCompact ? 0 : 0.35}
                hueShift={0}
                chroma={0.15}
                scramble={0.65}
              />
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-14 md:mt-20 md:grid-cols-12">
          {/* Left — headline + direct email */}
          <Reveal delay={0.1} className="md:col-span-5">
            <p className="font-display text-2xl font-medium leading-snug text-neutral-200 md:text-3xl">
              Let&apos;s build something{" "}
              <span className="text-accent">beyond ordinary</span>.
            </p>
            <p className="mt-5 max-w-sm font-body text-sm leading-relaxed text-neutral-400">
              Tell us about your project. We typically reply within one
              business day with next steps and a tailored quote.
            </p>

            <a
              href={`mailto:${studio.email}`}
              className="group mt-10 inline-flex items-center gap-2 font-display text-xl font-semibold tracking-tight text-white md:text-2xl"
            >
              <span className="link-underline">{studio.email}</span>
              <ArrowUpRight
                size={20}
                className="text-accent transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 font-body text-sm text-neutral-500">
              <span>Websites from $290</span>
              <span className="text-neutral-700">•</span>
              <span>Management $49/mo</span>
              <span className="text-neutral-700">•</span>
              <span>Google Meet / Zoom calls available upon request</span>
            </div>
          </Reveal>

          {/* Right — form */}
          <Reveal delay={0.15} className="md:col-span-6 md:col-start-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-hairline bg-elevated/30 p-6 backdrop-blur-sm md:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Your name" name="name" placeholder="Jane Doe" />
                <Field
                  label="Email"
                  name="email"
                  type="email"
                  placeholder="jane@company.com"
                />
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <SelectField
                  label="Service"
                  name="service"
                  options={serviceOptions}
                  placeholder="Select a service"
                />
                <SelectField
                  label="Budget"
                  name="budget"
                  options={[
                    "$290 — $490",
                    "$490 — $800",
                    "$800 — $1,500",
                    "$1,500+",
                    "Not sure yet",
                  ]}
                  placeholder="Select a range"
                />
              </div>

              <div className="mt-5">
                <FieldArea
                  label="Project details"
                  name="message"
                  placeholder="Tell us what you're looking to build…"
                />
              </div>

              {/* Formspree honeypot — hidden from humans, traps spam bots. */}
              <input
                type="text"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              <button
                type="submit"
                disabled={loading || done}
                className="group mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 font-body text-sm font-medium text-ink transition-all duration-300 hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-80 sm:w-auto"
              >
                {loading ? (
                  <>
                    <Loader2 size={17} className="animate-spin" />
                    Sending…
                  </>
                ) : done ? (
                  <>
                    <Check size={17} className="text-accent" />
                    Message sent
                  </>
                ) : (
                  <>
                    Send message
                    <ArrowUpRight
                      size={17}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </>
                )}
              </button>

              {/* Inline submission status — matches existing design language. */}
              {status && (
                <p
                  role="status"
                  className={`mt-4 font-body text-sm leading-relaxed ${
                    status.kind === "success"
                      ? "text-accent"
                      : "text-neutral-400"
                  }`}
                >
                  {status.text}
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block font-body text-[12px] tracking-[0.1em] text-neutral-400 uppercase">
        {label}
      </span>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        required
        className="w-full rounded-lg border border-hairline bg-ink/60 px-4 py-3 font-body text-sm text-white placeholder:text-neutral-600 transition-colors focus:border-accent/60 focus:outline-none focus:ring-2 focus:ring-accent/20"
      />
    </label>
  );
}

function FieldArea({
  label,
  name,
  placeholder,
}: {
  label: string;
  name: string;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block font-body text-[12px] tracking-[0.1em] text-neutral-400 uppercase">
        {label}
      </span>
      <textarea
        name={name}
        rows={4}
        placeholder={placeholder}
        required
        className="w-full resize-none rounded-lg border border-hairline bg-ink/60 px-4 py-3 font-body text-sm text-white placeholder:text-neutral-600 transition-colors focus:border-accent/60 focus:outline-none focus:ring-2 focus:ring-accent/20"
      />
    </label>
  );
}

function SelectField({
  label,
  name,
  options,
  placeholder,
}: {
  label: string;
  name: string;
  options: string[];
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block font-body text-[12px] tracking-[0.1em] text-neutral-400 uppercase">
        {label}
      </span>
      <select
        name={name}
        defaultValue=""
        className="w-full appearance-none rounded-lg border border-hairline bg-ink/60 px-4 py-3 font-body text-sm text-white transition-colors focus:border-accent/60 focus:outline-none focus:ring-2 focus:ring-accent/20 [&>option]:bg-ink-3 [&>option]:text-white"
      >
        <option value="" disabled className="text-neutral-500">
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}
