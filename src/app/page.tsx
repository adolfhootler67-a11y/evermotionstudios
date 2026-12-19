
import Script from "next/script";
import { Nav } from "@/components/site/nav";
import { Hero } from "@/components/site/hero";
import { Work } from "@/components/site/work";
import { About } from "@/components/site/about";
import { Process } from "@/components/site/process";
import { Services } from "@/components/site/services";
import { Faq } from "@/components/site/faq";
import { Contact } from "@/components/site/contact";
import { Footer } from "@/components/site/footer";

export default function Home() {
  return (
    <>
      <Script
        id="organization-schema"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "EverMotion Studios",
            url: "https://evermotionstudios.com",
            logo: "https://evermotionstudios.com/logo.png",
            description:
              "EverMotion Studios creates modern, responsive websites for businesses through professional web design and custom development.",
          }),
        }}
      />

      <div className="grain relative flex min-h-screen flex-col bg-ink">
        <Nav />
        <main className="flex-1">
          <Hero />
          <Work />
          <About />
          <Process />
          <Services />
          <Faq />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
