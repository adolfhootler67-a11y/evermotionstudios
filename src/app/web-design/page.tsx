
import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/site/nav";
import { Footer } from "@/components/site/footer";

export const metadata: Metadata = {
  title: "Professional Web Design for Businesses",
  description:
    "EverMotion Studios designs modern, responsive websites for businesses worldwide. Get a professional website built to grow your online presence.",
  alternates: {
    canonical: "https://evermotionstudios.com/web-design",
  },
  openGraph: {
    title: "Professional Web Design | EverMotion Studios",
    description:
      "Modern, responsive website design for businesses worldwide.",
    url: "https://evermotionstudios.com/web-design",
    siteName: "EverMotion Studios",
    type: "website",
  },
};

export default function WebDesignPage() {
  return (
    <div className="grain relative flex min-h-screen flex-col bg-ink">
      <Nav />

      <main className="flex-1">
        <section className="px-6 pb-24 pt-32 md:px-12 md:pb-32 md:pt-40">
          <div className="mx-auto max-w-6xl">
            <p className="mb-6 text-sm uppercase tracking-[0.25em] text-white/50">
              EverMotion Studios / Web Design
            </p>

            <h1 className="max-w-4xl text-5xl font-semibold leading-tight tracking-tight text-white md:text-7xl">
              Professional Websites
              <span className="text-white/40"> Built to Move Your Business Forward.</span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/60">
              We design modern, responsive websites that help businesses
              establish a stronger online presence, connect with customers,
              and stand out in a competitive digital world.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/#contact"
                className="rounded-full bg-white px-7 py-4 text-sm font-medium text-black transition hover:bg-white/80"
              >
                Start Your Project
              </Link>

              <Link
                href="/#work"
                className="rounded-full border border-white/20 px-7 py-4 text-sm font-medium text-white transition hover:bg-white/10"
              >
                View Our Work
              </Link>
            </div>
          </div>
        </section>

        <section className="border-t border-white/10 px-6 py-24 md:px-12">
          <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
            <div>
              <p className="mb-4 text-sm uppercase tracking-widest text-white/40">
                Why Web Design Matters
              </p>
              <h2 className="text-3xl font-semibold leading-tight text-white md:text-5xl">
                Your website is often the first impression your business makes.
              </h2>
            </div>

            <div className="space-y-6 text-base leading-relaxed text-white/60">
              <p>
                A professional website gives your business credibility,
                communicates your value, and makes it easier for potential
                customers to discover and contact you.
              </p>
              <p>
                We combine thoughtful design, clear messaging, and responsive
                development to create websites that look great and work smoothly
                across desktop, tablet, and mobile devices.
              </p>
            </div>
          </div>
        </section>

        <section className="border-t border-white/10 px-6 py-24 md:px-12">
          <div className="mx-auto max-w-6xl">
            <p className="mb-4 text-sm uppercase tracking-widest text-white/40">
              What We Offer
            </p>
            <h2 className="mb-14 text-3xl font-semibold text-white md:text-5xl">
              Web Design That Works for Your Business
            </h2>

            <div className="grid gap-8 md:grid-cols-3">
              <div className="border-t border-white/20 pt-6">
                <h3 className="text-xl font-medium text-white">
                  Modern Design
                </h3>
                <p className="mt-4 leading-relaxed text-white/50">
                  Clean, professional layouts that reflect your brand and make
                  your business stand out.
                </p>
              </div>

              <div className="border-t border-white/20 pt-6">
                <h3 className="text-xl font-medium text-white">
                  Responsive Websites
                </h3>
                <p className="mt-4 leading-relaxed text-white/50">
                  Websites designed to adapt seamlessly to phones, tablets,
                  laptops, and desktop screens.
                </p>
              </div>

              <div className="border-t border-white/20 pt-6">
                <h3 className="text-xl font-medium text-white">
                  SEO-Friendly Structure
                </h3>
                <p className="mt-4 leading-relaxed text-white/50">
                  A clear website structure and essential technical foundations
                  to help search engines understand your content.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-white/10 px-6 py-24 md:px-12">
          <div className="mx-auto max-w-6xl">
            <p className="mb-4 text-sm uppercase tracking-widest text-white/40">
              Our Approach
            </p>
            <h2 className="mb-12 text-3xl font-semibold text-white md:text-5xl">
              From Idea to Launch
            </h2>

            <div className="grid gap-8 md:grid-cols-4">
              {[
                ["01", "Discovery", "We learn about your business, goals, and audience."],
                ["02", "Design", "We create a website concept that fits your brand."],
                ["03", "Development", "We build and optimize your website for different devices."],
                ["04", "Launch", "We prepare your website for launch and help you get online."],
              ].map(([number, title, description]) => (
                <div key={number} className="border-t border-white/20 pt-6">
                  <p className="text-sm text-white/40">{number}</p>
                  <h3 className="mt-4 text-xl font-medium text-white">{title}</h3>
                  <p className="mt-3 leading-relaxed text-white/50">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/10 px-6 py-24 md:px-12">
          <div className="mx-auto max-w-6xl">
            <p className="mb-4 text-sm uppercase tracking-widest text-white/40">
              Frequently Asked Questions
            </p>
            <h2 className="mb-12 text-3xl font-semibold text-white md:text-5xl">
              Web Design Questions
            </h2>

            <div className="max-w-3xl space-y-8">
              <div className="border-t border-white/20 pt-6">
                <h3 className="text-lg font-medium text-white">
                  How much does a business website cost?
                </h3>
                <p className="mt-3 leading-relaxed text-white/50">
                  Our website projects start from $290. The final price depends
                  on the features, pages, and requirements of your project.
                </p>
              </div>

              <div className="border-t border-white/20 pt-6">
                <h3 className="text-lg font-medium text-white">
                  Will my website work on mobile devices?
                </h3>
                <p className="mt-3 leading-relaxed text-white/50">
                  Yes. We build responsive websites designed to work across
                  mobile phones, tablets, and desktop devices.
                </p>
              </div>

              <div className="border-t border-white/20 pt-6">
                <h3 className="text-lg font-medium text-white">
                  Can you work with businesses worldwide?
                </h3>
                <p className="mt-3 leading-relaxed text-white/50">
                  Yes. EverMotion Studios works with businesses remotely,
                  allowing us to collaborate with clients around the world.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-white/10 px-6 py-24 md:px-12">
          <div className="mx-auto max-w-6xl">
            <h2 className="max-w-3xl text-4xl font-semibold leading-tight text-white md:text-6xl">
              Ready to Build a Better Website for Your Business?
            </h2>
            <p className="mt-6 max-w-xl leading-relaxed text-white/50">
              Let’s create a professional online presence that moves your
              business forward.
            </p>
            <Link
              href="/#contact"
              className="mt-10 inline-block rounded-full bg-white px-7 py-4 text-sm font-medium text-black transition hover:bg-white/80"
            >
              Get in Touch
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
