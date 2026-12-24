import Image from "next/image";
import still from "@/assets/moon/hero-still.webp";
import { site } from "@/content/site";
import { hasCv } from "@/lib/cv";
import { buttonClass, buttonLooks } from "./buttons";
import { CvLink } from "./CvLink";
import { HeroScene } from "./HeroScene";
import { ArrowDownIcon, DownloadIcon } from "./icons";

/**
 * Runs as soon as the browser reads it, before the first paint and without waiting for
 * React: puts the hero in the dark ("night") when the sunrise is going to play, so the
 * still image, already lit, never flashes first. If the scene hasn't started 6 seconds
 * later (slow network, failed script), the still image shows. With reduced motion, data
 * saver or no JS, the still image is there from the start.
 */
const NIGHT_SCRIPT = `(function(h){var c=navigator.connection;if(matchMedia("(prefers-reduced-motion: reduce)").matches||c&&c.saveData)return;h.setAttribute("data-scene","night");setTimeout(function(){if(h.getAttribute("data-scene")==="night")h.setAttribute("data-scene","still")},6000)})(document.currentScript.parentNode)`;

export function Hero() {
  return (
    // The script changes data-scene before React hydrates: suppressHydrationWarning.
    <section data-hero aria-label="Introduction" className="hero" suppressHydrationWarning>
      <script dangerouslySetInnerHTML={{ __html: NIGHT_SCRIPT }} />
      <Image
        src={still}
        alt="Sunrise on the Moon: the light climbs over Mare Imbrium and stops at the bay of Sinus Iridum."
        fill
        // The 16:9 image covers the full-height hero, so on tall screens it is wider than the window.
        sizes="max(100vw, 178vh)"
        loading="eager"
        className="hero-still"
      />
      <HeroScene>
        <div aria-hidden="true" className="hero-veil" />

        <h1 className="hero-name">
          <span className="hero-first">{site.firstName}</span>{" "}
          <span className="hero-side">
            <span className="hero-last">
              <span className="hero-lit">{site.lastName}</span>
              <span aria-hidden="true" className="hero-dark">
                {site.lastName}
              </span>
            </span>
          </span>
        </h1>

        <div className="hero-side hero-text">
          <div className="hero-copy">
            <div className="hero-lit">
              <p className="hero-lead">{site.lead}</p>
              <div className="hero-actions">
                <a href="#projects" className={`hero-solid ${buttonClass} ${buttonLooks.black}`}>
                  View projects
                </a>
                <CvLink available={hasCv} className={`${buttonClass} ${buttonLooks.outline}`}>
                  Download resume <DownloadIcon />
                </CvLink>
              </div>
            </div>
            {/* The same text in white, for the night side: see hero.css. */}
            <div aria-hidden="true" className="hero-dark">
              <p className="hero-lead">{site.lead}</p>
              <div className="hero-actions">
                <span className={`hero-solid ${buttonClass} ${buttonLooks.white}`}>View projects</span>
                <span className={`${buttonClass} ${buttonLooks.outline} ${hasCv ? "" : "opacity-60"}`}>
                  Download resume <DownloadIcon />
                </span>
              </div>
            </div>
          </div>
        </div>

        <a href="#projects" aria-label="Scroll to projects" className="hero-control hero-down">
          <ArrowDownIcon />
        </a>
      </HeroScene>
    </section>
  );
}
