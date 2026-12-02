import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="mx-[clamp(20px,5vw,96px)] mt-[clamp(140px,12vw,240px)] flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-line pt-8 pb-12 text-[15px] text-muted">
      <span>
        {site.name}, {site.roleLong}
      </span>
      <a href="#inicio" className="text-muted underline underline-offset-[6px]">
        Voltar ao início
      </a>
      <span>© {site.year}</span>
    </footer>
  );
}
