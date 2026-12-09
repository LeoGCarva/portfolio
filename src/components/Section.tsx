import type { ReactNode } from "react";

/** Underlined text link used next to section titles ("Ver currículo completo"…). */
export const textLinkClass =
  "text-base font-medium tracking-[0.02em] underline decoration-1 underline-offset-8";

/** Solid ivory button ("Baixar currículo em PDF", "Enviar mensagem"). */
export const primaryButtonClass =
  "inline-flex h-14 cursor-pointer items-center bg-ivory px-8 text-[15px] font-medium tracking-[0.04em] text-black no-underline hover:text-black hover:bg-white disabled:cursor-wait disabled:opacity-60";

type SectionProps = {
  id: string;
  title: string;
  /** Right side of the header: intro text and a link or button (see SectionAside). */
  aside?: ReactNode;
  /** Side padding of the whole section; Projetos moves it to its inner parts. */
  className?: string;
  headerClassName?: string;
  children: ReactNode;
};

/** A page section: anchor + big Bodoni title (+ optional aside) + content. */
export function Section({
  id,
  title,
  aside,
  className = "gutter-x",
  headerClassName = "",
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`t-${id}`}
      className={`section-pt section-gap flex scroll-mt-[120px] flex-col ${className}`}
    >
      <div className={`flex flex-wrap items-end justify-between gap-x-16 gap-y-7 ${headerClassName}`}>
        <h2 id={`t-${id}`} className="type-section">
          {title}
        </h2>
        {aside}
      </div>
      {children}
    </section>
  );
}

/** Short intro next to a section title, with an optional action below it. */
export function SectionAside({ text, children }: { text: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-6">
      {/* 24em = 40ch in Jost. Max-widths are in em, not ch: ch is the width of "0" in the
          font in use, so it changes when the web font replaces its fallback (CONTEXT.md §4). */}
      <p className="max-w-[24em] leading-[1.65] text-muted">{text}</p>
      {children}
    </div>
  );
}

/** Empty image slot from the design ("[Sua foto]"), shown until a real image is set. */
export function ImageSlot({ label, className = "" }: { label: string; className?: string }) {
  return (
    <span
      className={`flex w-full items-center justify-center rounded-[2px] border border-line bg-surface text-sm text-muted ${className}`}
    >
      {label}
    </span>
  );
}
