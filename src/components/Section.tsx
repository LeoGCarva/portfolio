import type { ReactNode } from "react";
import { isPlaceholder } from "@/content/site";
import { ArrowUpRightIcon } from "./icons";

/** Underlined text link ("See all on GitHub", "Download full resume (PDF)"…). */
export const textLinkClass =
  "text-base font-medium tracking-[0.02em] underline decoration-1 underline-offset-[7px]";

/** Solid black button ("Send message"). Shrinks a little while pressed. */
export const primaryButtonClass =
  "inline-flex h-[52px] cursor-pointer items-center bg-black px-7 text-[15px] font-medium tracking-[0.04em] text-white no-underline transition-[background-color,scale] duration-150 ease-out-quint hover:bg-soft hover:text-white active:scale-[0.97] disabled:cursor-wait disabled:opacity-60";

type SectionProps = {
  id: string;
  title: string;
  /** Right side of the header: intro text and a link (see SectionAside). */
  aside?: ReactNode;
  /** Off-white band (#F9F9F7) behind the section: About and Blog, as in 9.2. */
  band?: boolean;
  children: ReactNode;
};

/**
 * A page section: anchor + Newsreader title (+ optional aside) + content.
 * scroll-mt-[72px], as in 9.2: a link lands the section 72px down, under the 96px top
 * bar, which stays on screen after a link (SiteHeader), so the title clears it.
 */
export function Section({ id, title, aside, band = false, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`t-${id}`}
      className={`gutter-section section-py section-gap flex scroll-mt-[72px] flex-col ${band ? "bg-band" : ""}`}
    >
      <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-5">
        <h2 id={`t-${id}`} data-reveal="title" className="type-section">
          {title}
        </h2>
        {aside}
      </div>
      {children}
    </section>
  );
}

/** Short intro next to a section title, with an optional link below it. */
export function SectionAside({ text, children }: { text: string; children?: ReactNode }) {
  return (
    <div data-reveal className="flex flex-col items-start gap-[18px]">
      {/* 26.4em = 44ch in Jost. Max-widths are in em, not ch: ch is the width of "0" in the
          font in use, so it changes when the web font replaces its fallback (CONTEXT.md §4). */}
      <p className="max-w-[26.4em] leading-[1.65] text-muted">{text}</p>
      {children}
    </div>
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

/**
 * Empty image slot from the design ("[Your photo]"), shown until a real image is set.
 * `onBand`: white instead of gray, on the off-white About band.
 */
export function ImageSlot({
  label,
  onBand = false,
  className = "",
  ...props
}: { label: string; onBand?: boolean } & React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      {...props}
      className={`flex w-full items-center justify-center rounded-[2px] border border-line text-sm text-muted ${onBand ? "bg-white" : "bg-surface"} ${className}`}
    >
      {label}
    </span>
  );
}
