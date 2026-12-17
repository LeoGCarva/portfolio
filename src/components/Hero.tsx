import Image from "next/image";
import { Suspense } from "react";
import { site } from "@/content/site";
import { hasCv } from "@/lib/cv";
import { pickRandomHero } from "@/lib/hero";
import { CvLink } from "./CvLink";
import { ArrowDownIcon } from "./icons";

const buttonClass =
  "inline-flex h-[52px] items-center px-7 text-[15px] font-medium tracking-[0.04em] no-underline transition-[background-color,border-color,scale] duration-150 ease-out-quint active:scale-[0.97]";

export function Hero() {
  return (
    <header
      data-hero
      aria-label="Introduction"
      className="gutter-x relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-black pt-[120px] pb-[150px] text-ivory"
    >
      <Suspense fallback={null}>
        <RandomPhoto />
      </Suspense>

      {/* Dark ellipse behind the text, a dark band under the top bar, and a fade to black at the bottom. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_46%_44%_at_50%_52%,rgba(0,0,0,0.78)_0%,rgba(0,0,0,0.45)_55%,rgba(0,0,0,0)_100%)]"
      />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[200px] bg-linear-to-b from-black/85 to-transparent" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-60 bg-linear-to-t from-black to-transparent" />

      <div className="relative flex flex-col items-center gap-[clamp(20px,1.6vw,28px)] text-center">
        <h1 className="flex flex-col items-center font-hero text-[clamp(64px,7vw,134px)] leading-[0.94] font-light tracking-[-0.035em] [text-shadow:0_2px_30px_rgba(0,0,0,0.7)]">
          <span data-enter="first" className="mr-[clamp(40px,10.6vw,204px)]">{site.firstName}</span>
          <span data-enter="last" className="ml-[clamp(40px,10.6vw,204px)]">{site.lastName}</span>
        </h1>
        <div aria-hidden="true" data-enter="rule" className="h-px w-12 bg-dark-muted" />
        <span data-enter="role" className="pl-[0.32em] text-[15px] font-medium tracking-[0.32em] text-dark-soft uppercase">
          {site.role}
        </span>
        {/* 24em = 40ch in Jost. */}
        <p
          data-enter="intro"
          className="mt-2 max-w-[24em] text-[clamp(18px,1.3vw,22px)] leading-[1.5] text-dark-body [text-shadow:0_1px_16px_rgba(0,0,0,0.8)]"
        >
          {site.intro}
        </p>
        <p data-enter="status" className="inline-flex items-center gap-2.5 text-[15px] text-dark-soft">
          <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-ivory shadow-[0_0_10px_rgba(242,240,236,0.8)]" />
          {site.availability}
        </p>
        <div data-enter="actions" className="mt-2 flex flex-wrap justify-center gap-3">
          <a href="#projects" className={`${buttonClass} bg-ivory text-black hover:bg-white hover:text-black`}>
            View projects
          </a>
          <CvLink available={hasCv} className={`${buttonClass} border border-ivory/45 text-ivory hover:border-ivory hover:text-ivory`}>
            Download resume (PDF)
          </CvLink>
        </div>
      </div>

      {/* Hidden on phones, where the buttons above already lead down. */}
      <a
        href="#projects"
        aria-label="Scroll to projects"
        data-enter="cue"
        className="absolute bottom-10 left-1/2 flex size-14 -translate-x-1/2 items-center justify-center rounded-full border border-ivory/30 text-ivory no-underline hover:border-ivory max-[700px]:hidden"
      >
        <ArrowDownIcon className="animate-nudge" />
      </a>
    </header>
  );
}

/**
 * Runs as soon as the browser reads it, right after the photo, without waiting for
 * React or any other JS: switches the wrapper to "ready" once the image file has
 * loaded (or at once, if it already had). globals.css keeps the photo and its credit
 * hidden until then, so the photo is never seen half loaded: it fades in from black.
 */
const PHOTO_READY_SCRIPT = `(function(s){var w=s.parentNode,i=w.querySelector("img");function r(){w.setAttribute("data-photo","ready")}i.complete&&i.naturalWidth?r():i.addEventListener("load",r,{once:true})})(document.currentScript)`;

async function RandomPhoto() {
  const hero = await pickRandomHero();

  return (
    // Covers the whole hero, so the photo (fill) and the credit sit where they did on the
    // header; the overlays after it in the header still paint on top of the photo.
    // The script changes data-photo before React hydrates: suppressHydrationWarning.
    <div data-photo="loading" suppressHydrationWarning className="absolute inset-0">
      <Image
        src={hero.image}
        alt={hero.alt}
        fill
        sizes="100vw"
        loading="eager"
        fetchPriority="high"
        className="object-cover"
        style={{ objectPosition: hero.position, opacity: hero.opacity }}
        data-hero={hero.id}
      />
      <p className="absolute right-[clamp(20px,5vw,96px)] bottom-12 z-10 m-0 max-w-[640px] text-right text-[13px] leading-[1.6] text-dark-muted max-md:left-[clamp(20px,5vw,96px)] max-md:text-xs">
        {hero.credit[0]}
        <br />
        {hero.credit[1]}
      </p>
      <script dangerouslySetInnerHTML={{ __html: PHOTO_READY_SCRIPT }} />
    </div>
  );
}
