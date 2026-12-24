import { site } from "@/content/site";
import { FooterMoon } from "./FooterMoon";

/** Continues the black Contact section: the Moon, going through its phases, leads back to the top. */
export function SiteFooter() {
  return (
    <footer data-tone="night" className="relative overflow-hidden bg-black text-white">
      <FooterMoon />
      <div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-1.5 pt-14 pb-9 text-base leading-[1.5]">
        <span>
          © {site.year} {site.name}
        </span>
        <span>Moon surface and relief: NASA/LRO and USGS</span>
      </div>
    </footer>
  );
}
