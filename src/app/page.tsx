import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { sections, site } from "@/content/site";

export default function Home() {
  return (
    <div id="inicio" className="flex min-h-screen flex-col">
      <SiteHeader />
      <header className="gutter-x flex h-[clamp(640px,56.25vw,1080px)] items-center">
        <h1 className="font-hero text-[clamp(64px,7vw,134px)] leading-[0.94] font-light tracking-[-0.035em]">
          {site.name}
        </h1>
      </header>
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
