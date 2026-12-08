import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-ink px-6 py-24 text-center">
      {/* CRT tube */}
      <div className="crt-screen crt-scanlines crt-vignette relative w-full max-w-3xl rounded-[18px] border border-hairline px-6 py-16 md:px-14 md:py-20">
        {/* phosphor content — flicker + subtle horizontal sync roll */}
        <div className="crt-flicker relative z-10">
          <p className="font-body text-[11px] tracking-[0.3em] text-[#b18cd9]/80 uppercase">
            ERR_CHANNEL_NOT_FOUND
          </p>

          <h1
            className="font-integral crt-extruded mt-6 select-none text-[clamp(5.5rem,22vw,13rem)] font-bold leading-[0.85]"
            aria-label="404 — Page not found"
          >
            404
          </h1>

          <p className="mt-10 font-body text-sm leading-relaxed text-[#9a9da4] md:text-base">
            The signal is lost. This page has drifted beyond the grid —
            it may have been moved, renamed, or never existed at all.
          </p>

          <p className="mt-3 font-body text-[12px] tracking-[0.18em] text-[#6f7480] uppercase">
            EverMotion Studios — transmission ended
          </p>

          {/* Return control — styled like the site&apos;s primary CTA */}
          <div className="mt-12 flex w-full flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 font-body text-sm font-medium text-ink transition-transform duration-300 hover:scale-[1.02] sm:w-auto"
            >
              <ArrowLeft
                size={17}
                className="transition-transform duration-300 group-hover:-translate-x-0.5"
              />
              Return to homepage
            </Link>
            <Link
              href="/#contact"
              className="inline-flex w-full items-center justify-center rounded-full border border-hairline bg-white/[0.02] px-7 py-3.5 font-body text-sm font-medium text-white transition-colors duration-300 hover:border-white/40 hover:bg-white/[0.06] sm:w-auto"
            >
              Contact the studio
            </Link>
          </div>
        </div>

        {/* phosphor glow wash */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 55% at 50% 42%, rgba(162,42,208,0.10) 0%, rgba(8,9,11,0) 70%)",
          }}
        />
      </div>

      {/* caption outside the tube */}
      <p className="mt-8 font-body text-[12px] tracking-[0.2em] text-neutral-600 uppercase">
        404 — Page not found
      </p>
    </main>
  );
}
