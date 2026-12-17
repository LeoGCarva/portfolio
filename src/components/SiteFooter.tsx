import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="mx-[clamp(24px,10vw,192px)] flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-line pt-8 pb-12 text-[15px] text-muted">
      <span>
        {site.name}, {site.roleLong}
      </span>
      <a href="#top" className="text-muted underline underline-offset-[6px]">
        Back to top
      </a>
      <span>© {site.year}</span>
    </footer>
  );
}
