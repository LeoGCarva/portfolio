"use client";

import { useEffect, useRef, useState } from "react";
import { sections, site } from "@/content/site";
import { buttonClass, buttonLooks } from "./buttons";
import { CvLink } from "./CvLink";
import { CloseIcon, DownloadIcon, MenuIcon } from "./icons";

/** Height of the top bar (min-h-[76px]). */
const BAR_HEIGHT = 76;
/** Scroll distance, in px, that hides the bar (going down) or brings it back (going up). */
const SCROLL_SLACK = 6;
/** Share of the hero scrolled past at which the bar, still over it, turns white. */
const SOLID_AT = 0.24;
/** A section is the current one while it covers this line, in px from the top of the window. */
const CURRENT_LINE = 240;

/**
 * The top bar's looks. Over the hero it is see-through, in white; then white; and past the
 * hero it takes the tone of the section under it (data-tone, see Section.tsx).
 * Before hydration ("blend") it doesn't know where it is yet, so it uses
 * mix-blend-mode: difference: white over the black hero, black over the white page.
 */
const barLooks = {
  blend: "border-transparent text-white mix-blend-difference",
  clear: "border-transparent bg-white/0 text-white",
  solid: "border-transparent bg-white text-black",
  white: "border-black/14 bg-white text-black",
  band: "border-black/14 bg-band text-black",
  night: "border-white/26 bg-black text-white",
};

type Bar = {
  look: keyof typeof barLooks;
  /** The hero has scrolled past: the bar shows the name and the CV button. */
  past: boolean;
  /** Slid away: past the hero, while the page scrolls down. */
  hidden: boolean;
  /** Section under the middle of the window's top, underlined in the bar. */
  current: string;
};

function useBar() {
  const [bar, setBar] = useState<Bar>({ look: "blend", past: false, hidden: false, current: "" });
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const hero = document.querySelector("[data-hero]");
    if (!hero) return;
    const toned = Array.from(document.querySelectorAll<HTMLElement>("[data-tone]"));
    let lastY: number | undefined;

    const update = () => {
      const y = window.scrollY;
      const delta = y - (lastY ?? y);
      const { bottom, height } = hero.getBoundingClientRect();
      const past = bottom <= BAR_HEIGHT;
      if (lastY === undefined || !past || Math.abs(delta) > SCROLL_SLACK) lastY = y;

      const under = (line: number) =>
        toned.find((element) => {
          const box = element.getBoundingClientRect();
          return box.top <= line && box.bottom > line;
        });
      const tone = under(BAR_HEIGHT / 2)?.dataset.tone as "white" | "band" | "night" | undefined;
      const look = past ? (tone ?? "white") : y > (height - BAR_HEIGHT) * SOLID_AT ? "solid" : "clear";
      const current = y > 0 ? (under(CURRENT_LINE)?.id ?? "") : "";

      setBar((bar) => {
        const hidden = past && (delta > SCROLL_SLACK || (bar.hidden && delta >= -SCROLL_SLACK));
        return bar.look === look && bar.past === past && bar.hidden === hidden && bar.current === current
          ? bar
          : { look, past, hidden, current };
      });
    };

    // First look without transitions; they switch on a frame later (see bar-motion).
    let frame = requestAnimationFrame(() => {
      update();
      frame = requestAnimationFrame(() => setSettled(true));
    });
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return { ...bar, settled, show: () => setBar((bar) => (bar.hidden ? { ...bar, hidden: false } : bar)) };
}

const brandClass =
  "font-display text-[23px] leading-none tracking-[-0.01em] whitespace-nowrap max-[379px]:text-[20px] max-[349px]:text-[17.9px]";
const rowClass = "wrap flex items-center justify-between gap-6 max-[379px]:gap-4 max-[349px]:gap-3";
const pillClass =
  "inline-flex min-h-11 cursor-pointer items-center gap-2.5 rounded-full border border-current px-[18px] text-base leading-none font-medium transition-[scale] duration-[160ms] ease-out-quint focus-visible:rounded-full active:scale-[0.97] max-[349px]:px-3.5";

/**
 * Top bar and full-screen menu.
 * From 1024px wide the bar shows the section links and, past the hero, a "Download resume"
 * button; below that, a Menu button opens the menu.
 * The menu is a native <dialog> opened with showModal(): the browser traps focus,
 * makes the page behind it inert, closes it on Esc and returns focus to the Menu button.
 * `hasCv` comes from the server (lib/cv.ts): this is a client component.
 */
export function SiteHeader({ hasCv }: { hasCv: boolean }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const bar = useBar();

  function openMenu() {
    dialogRef.current?.showModal();
    setOpen(true);
  }

  function closeMenu() {
    dialogRef.current?.close();
  }

  /** Close first, then scroll, so the scroll isn't blocked by the open dialog. */
  function goTo(event: React.MouseEvent<HTMLAnchorElement>, id: string) {
    event.preventDefault();
    closeMenu();
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView();
      history.pushState(null, "", `#${id}`);
    });
  }

  return (
    <>
      <a
        href="#projects"
        className={`fixed top-3 left-4 z-60 -translate-y-20 focus:translate-y-0 focus-visible:shadow-[0_0_0_6px_#000] focus-visible:outline-offset-2 focus-visible:[--focus:#fff] ${buttonClass} ${buttonLooks.black}`}
      >
        Skip to content
      </a>

      {/* Fixed, not sticky (11.1c): the browser scrolls a focused element into view, and
          for a hidden sticky bar that meant jumping back to the top of the page. A fixed
          one is never scrolled to; focus coming in just brings it back (onFocus). */}
      <header
        onFocus={bar.show}
        className={`fixed inset-x-0 top-0 z-30 border-b [--focus:currentColor] ${barLooks[bar.look]} ${bar.hidden && !open ? "-translate-y-[101%]" : ""} ${bar.settled ? "bar-motion" : ""}`}
      >
        <div className={`min-h-[75px] ${rowClass}`}>
          {/* "Portfolio" over the hero, which already shows the name; then the name. */}
          <a href="#top" aria-label={`${site.name}, back to top`} className={`inline-grid min-h-11 items-center ${brandClass}`}>
            <span
              aria-hidden="true"
              className={`col-start-1 row-start-1 transition-opacity duration-[220ms] ${bar.past ? "opacity-0" : ""}`}
            >
              Portfolio
            </span>
            <span
              aria-hidden="true"
              className={`col-start-1 row-start-1 transition-opacity duration-[220ms] ${bar.past ? "" : "opacity-0"}`}
            >
              {site.name}
            </span>
          </a>

          {/* The CV button keeps its place (a fixed 186px + 14px gap) while it is hidden, and the
              links slide over it to the right edge: a transform, so nothing shifts the layout. */}
          <nav aria-label="Main" className="flex items-center gap-3.5 text-base font-medium max-lg:hidden">
            <ul
              className={`flex items-center gap-1 ${bar.settled ? "transition-[translate] duration-[320ms] ease-out-quint" : ""} ${bar.past ? "" : "translate-x-[214px]"}`}
            >
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    aria-current={bar.current === section.id ? "location" : undefined}
                    className="bar-link"
                  >
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className={`transition-[opacity,visibility] duration-[220ms] ${bar.past ? "" : "invisible opacity-0"}`}>
              <CvLink available={hasCv} className={`w-[186px] justify-center whitespace-nowrap ${pillClass}`}>
                Download resume <DownloadIcon />
              </CvLink>
            </div>
          </nav>

          <button
            type="button"
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={openMenu}
            className={`lg:hidden ${pillClass}`}
          >
            Menu
            <MenuIcon />
          </button>
        </div>
      </header>

      <dialog
        id="site-menu"
        ref={dialogRef}
        aria-label="Menu"
        onClose={() => setOpen(false)}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-white p-0 text-black transition-opacity duration-[220ms] ease-out-quint backdrop:bg-white open:flex open:flex-col starting:open:opacity-0"
      >
        <div className={`min-h-[76px] shrink-0 ${rowClass}`}>
          <span className={brandClass}>{site.name}</span>
          <button type="button" onClick={closeMenu} className={pillClass}>
            Close
            <CloseIcon />
          </button>
        </div>

        <nav aria-label="Sections" className="wrap flex grow items-center py-6">
          <ul className="flex flex-col gap-1.5">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  onClick={(event) => goTo(event, section.id)}
                  className="flex min-h-14 items-center font-display text-[44px] leading-[1.2] tracking-[-0.02em]"
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="wrap shrink-0 pb-7">
          <CvLink available={hasCv} className={`${buttonClass} ${buttonLooks.black}`}>
            Download resume <DownloadIcon />
          </CvLink>
        </div>
      </dialog>
    </>
  );
}
