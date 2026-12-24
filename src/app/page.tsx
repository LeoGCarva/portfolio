import { Hero } from "@/components/Hero";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { About } from "@/components/sections/About";
import { Blog } from "@/components/sections/Blog";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { hasCv } from "@/lib/cv";

/** The whole portfolio is this one page; sections are linked by anchors (#projects…). */
export default function Home() {
  return (
    <div id="top" className="flex min-h-screen flex-col">
      <SiteHeader hasCv={hasCv} />
      <Hero />
      {/* 6px over the end of the hero: at fractional zoom levels no line shows between the two.
          The hero ends 8px below the screen (--below in hero.css), so this never shows on load. */}
      <main className="relative -mt-1.5 bg-white pt-1.5">
        <Projects />
        <About />
        <Experience />
        <Blog />
        <Contact />
      </main>
      <SiteFooter />
      <ScrollReveal />
    </div>
  );
}
