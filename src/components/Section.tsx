import type { ReactNode } from "react";
import { isPlaceholder } from "@/content/site";
import { textLinkClass } from "./buttons";
import { ArrowUpRightIcon } from "./icons";

/**
 * Background of a section. The top bar reads it from data-tone and takes the color of
 * whatever is under it (SiteHeader); "night" also turns the focus ring white (globals.css).
 */
const tones = {
  white: "bg-white",
  band: "bg-band",
  night: "bg-black text-white scheme-dark",
};

/**
 * A page section: anchor, background and the 1472px column (`className` lays out what is
 * in it). Links land its top at the top of the window: the padding clears the top bar.
 * It is named by its SectionTitle.
 */
export function Section({
  id,
  tone = "white",
  className,
  children,
}: {
  id: string;
  tone?: keyof typeof tones;
  className: string;
  children: ReactNode;
}) {
  return (
    <section id={id} data-tone={tone} aria-labelledby={`t-${id}`} className={`section-py relative ${tones[tone]}`}>
      <div className={`wrap ${className}`}>{children}</div>
    </section>
  );
}

/** Two columns that stack on narrow screens: About and Experience, with the title on the left. */
export const splitClass = "flex flex-wrap items-start gap-x-[clamp(40px,6vw,116px)] gap-y-12";
export const splitSideClass = "min-w-0 flex-[4_1_300px]";
export const splitMainClass = "min-w-0 flex-[7_1_480px]";

export function SectionTitle({
  id,
  className = "type-section",
  children,
}: {
  id: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <h2 id={`t-${id}`} data-reveal="title" className={className}>
      {children}
    </h2>
  );
}

/** Short text under a section title. */
export function SectionIntro({ className = "max-w-[25.76em]", children }: { className?: string; children: ReactNode }) {
  return (
    // 25.76em = 46ch in Hanken Grotesk ("0" is 0.56em). Max-widths are in em, not ch: ch is
    // the width of "0" in the font in use, so it changes when the web font arrives (CONTEXT.md §4).
    <p data-reveal className={`text-[clamp(18px,1.05vw,20px)] leading-[1.6] text-balance ${className}`}>
      {children}
    </p>
  );
}

/**
 * Link to another site, with the ↗ arrow. Opens in a new tab and says so to screen
 * readers; while the URL is still a [placeholder] it points to "#" in the same tab.
 * `label` replaces the accessible name when the visible text is too short alone
 * ("View live" → "View Moedinha live").
 */
export function ExternalLink({
  href,
  label,
  className = textLinkClass,
  children,
}: {
  href: string;
  label?: string;
  className?: string;
  children: ReactNode;
}) {
  const placeholder = isPlaceholder(href);
  return (
    <a
      href={placeholder ? "#" : href}
      {...(!placeholder && { target: "_blank", rel: "noopener" })}
      aria-label={label && (placeholder ? label : `${label} (opens in a new tab)`)}
      className={className}
    >
      {children}
      <ArrowUpRightIcon />
      {!placeholder && !label && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}
