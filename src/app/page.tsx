import { Hero } from "@/components/Hero";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { sections } from "@/content/site";

export default function Home() {
  return (
    <div id="inicio" className="flex min-h-screen flex-col">
      <SiteHeader />
      <Hero />
      <main>
        {sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="gutter-x section-pt min-h-[60vh] scroll-mt-[120px]"
          >
            <h2 className="type-section">{section.label}</h2>
          </section>
        ))}
      </main>
      <SiteFooter />
    </div>
  );
}
