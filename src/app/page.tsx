import { Hero } from "@/components/Hero";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { About } from "@/components/sections/About";
import { Blog } from "@/components/sections/Blog";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Resume } from "@/components/sections/Resume";

/** The whole portfolio is this one page; sections are linked by anchors (#sobre…). */
export default function Home() {
  return (
    <div id="inicio" className="flex min-h-screen flex-col">
      <SiteHeader />
      <Hero />
      <main>
        <About />
        <Experience />
        <Projects />
        <Resume />
        <Blog />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}
