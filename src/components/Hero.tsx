import Image from "next/image";
import { Suspense } from "react";
import { site } from "@/content/site";
import { pickRandomHero } from "@/lib/hero";
import { ArrowDownIcon } from "./icons";

/**
 * Full-bleed hero. Everything is static (prerendered) except the photo and its
 * credit, which are picked at random per request and stream in through <Suspense>.
 *
 * It fills the screen the site opens on (100svh: the viewport with the mobile
 * browser bars showing). The minimum height grows with the name's font size so
 * the scroll arrow never runs into the role line on short, wide windows.
 */
export function Hero() {
  return (
    <header
      aria-label="Início"
      className="relative h-svh min-h-[clamp(640px,42vw,760px)] overflow-hidden"
    >
      <Suspense fallback={null}>
        <RandomPhoto />
      </Suspense>

      {/* Dark ellipse behind the name, and a fade to black at the bottom. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_42%_36%_at_50%_56%,rgba(0,0,0,0.72)_0%,rgba(0,0,0,0.4)_55%,rgba(0,0,0,0)_100%)]"
      />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-60 bg-linear-to-t from-black to-transparent" />

      <div className="absolute inset-x-0 top-[39%] flex flex-col items-center gap-[clamp(20px,1.6vw,30px)] text-center">
        <h1 className="flex flex-col items-center font-hero text-[clamp(64px,7vw,134px)] leading-[0.94] font-light tracking-[-0.035em] [text-shadow:0_2px_30px_rgba(0,0,0,0.7)]">
          <span className="mr-[clamp(40px,10.6vw,204px)]">{site.firstName}</span>
          <span className="ml-[clamp(40px,10.6vw,204px)]">{site.lastName}</span>
        </h1>
        <div aria-hidden="true" className="h-px w-12 bg-muted" />
        <span className="pl-[0.32em] text-[15px] font-medium tracking-[0.32em] text-soft uppercase">
          {site.role}
        </span>
        {/* Phones: the arrow sits under the role, leaving the bottom to the photo credit. */}
        <ScrollCue className="mt-4 md:hidden" />
      </div>

      <ScrollCue className="absolute bottom-10 left-1/2 -translate-x-1/2 max-md:hidden" />
    </header>
  );
}

function ScrollCue({ className }: { className: string }) {
  return (
    <a
      href="#sobre"
      aria-label="Rolar para ver mais conteúdo"
      className={`flex size-14 items-center justify-center rounded-full border border-ivory/30 no-underline hover:border-ivory ${className}`}
    >
      <ArrowDownIcon className="animate-nudge" />
    </a>
  );
}

async function RandomPhoto() {
  const hero = await pickRandomHero();

  return (
    <>
      <Image
        src={hero.image}
        alt={hero.alt}
        fill
        sizes="100vw"
        placeholder="blur"
        loading="eager"
        fetchPriority="high"
        className="object-cover"
        style={{ objectPosition: hero.position, opacity: hero.opacity }}
        data-hero={hero.id}
      />
      <p className="absolute right-[clamp(20px,5vw,96px)] bottom-12 z-10 m-0 max-w-[640px] text-right text-[13px] leading-[1.6] text-muted max-md:left-[clamp(20px,5vw,96px)] max-md:text-xs">
        {hero.credit[0]}
        <br />
        {hero.credit[1]}
      </p>
    </>
  );
}
