import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";

export default function Home() {
  return (
    <div id="inicio" className="flex min-h-screen flex-col">
      <SiteHeader />
      <Hero />
      <main>
        <About />
        <Experience />
        {/* Temporary: replaced as each section is built. */}
        <Section id="projetos" title="Projetos">
          <div className="min-h-[40vh]" />
        </Section>
        <Section id="curriculo" title="Currículo">
          <div className="min-h-[40vh]" />
        </Section>
        <Section id="blog" title="Blog">
          <div className="min-h-[40vh]" />
        </Section>
        <Section id="contato" title="Contato">
          <div className="min-h-[40vh]" />
        </Section>
      </main>
      <SiteFooter />
    </div>
  );
}
