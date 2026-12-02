import { site } from "@/content/site";

export default function Home() {
  return (
    <div id="inicio" className="flex min-h-screen flex-col">
      <main className="gutter-x section-pt flex flex-col section-gap">
        <h1 className="font-hero text-[clamp(64px,7vw,134px)] leading-[0.94] font-light tracking-[-0.035em]">
          {site.name}
        </h1>
        <h2 className="type-section">Sobre</h2>
        <p className="max-w-[40ch] leading-[1.65] text-muted">{site.description}</p>
      </main>
    </div>
  );
}
