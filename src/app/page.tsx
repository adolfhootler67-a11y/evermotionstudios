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
  );
}
