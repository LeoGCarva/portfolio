"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { emailHref, sections, site } from "@/content/site";
import { CvLink } from "./CvLink";
import { CloseIcon, MenuIcon } from "./icons";

const nameClass = "text-[17px] font-medium tracking-[0.02em] whitespace-nowrap";

/** Height of the top bar (h-24). */
const BAR_HEIGHT = 96;
/** Scroll distance, in px, that hides the bar (going down) or brings it back (going up). */
const SCROLL_SLACK = 6;
/** After an in-page link, the bar stays on screen until the jump ends (or this long). */
const PIN_MS = 1500;

/**
 * The top bar's three looks, as in 9.2. Over the hero it is see-through, in white;
 * once the hero has scrolled past it, it turns white (94%, blurred) with black text.
 * Before hydration ("blend") it doesn't know where it is yet, so it uses
 * mix-blend-mode: difference: white over the black hero, black over the white page.
 */
const barLooks = {
  blend: { bar: "border-transparent text-white mix-blend-difference", pill: "border-white/50", dot: "bg-white/16" },
  clear: { bar: "border-transparent bg-white/0 text-white", pill: "border-white/50", dot: "bg-white/16" },
  solid: { bar: "border-line bg-white/94 text-black backdrop-blur-md", pill: "border-black/25", dot: "bg-black/6" },
};
type BarLook = keyof typeof barLooks;

/**
 * Where the top bar is: its look, and whether it has slid away.
 * As in 9.2, past the hero it hides while the page scrolls down and comes back as soon
 * as it scrolls up, or when focus enters it. Not in the design: it stays on screen
 * through a jump to a section (an in-page link, a page opened at /#contact, back and
 * forward), since sections have a 72px scroll margin meant to sit under it.
 */
function useBar() {
  const [look, setLook] = useState<BarLook>("blend");
  const [hidden, setHidden] = useState(false);
  const [settled, setSettled] = useState(false);
  const hiddenRef = useRef(false);

  useEffect(() => {
    const hero = document.querySelector("[data-hero]");
    if (!hero) return;
    let lastY: number | undefined;
    let pinnedUntil = 0;
    const pinNow = () => {
      pinnedUntil = performance.now() + PIN_MS;
    };
    // Opened at /#section: the browser's own jump to it counts as one.
    if (location.hash) pinNow();

    const update = () => {
      const y = window.scrollY;
      const delta = y - (lastY ?? y);
      const past = hero.getBoundingClientRect().bottom <= BAR_HEIGHT;
      const pinned = performance.now() < pinnedUntil;
      if (!past || pinned) hiddenRef.current = false;
      else if (delta > SCROLL_SLACK) hiddenRef.current = true;
      else if (delta < -SCROLL_SLACK) hiddenRef.current = false;
      if (lastY === undefined || !past || pinned || Math.abs(delta) > SCROLL_SLACK) lastY = y;
      setLook(past ? "solid" : "clear");
      setHidden(hiddenRef.current);
    };
    const pin = (event: MouseEvent) => {
      if (event.target instanceof Element && event.target.closest('a[href^="#"]')) pinNow();
    };
    const unpin = () => {
      pinnedUntil = 0;
    };

    // First look without transitions; they switch on a frame later (see bar-motion).
    let frame = requestAnimationFrame(() => {
      update();
      frame = requestAnimationFrame(() => setSettled(true));
    });
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("scrollend", unpin);
    window.addEventListener("hashchange", pinNow);
    document.addEventListener("click", pin, true);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("scrollend", unpin);
      window.removeEventListener("hashchange", pinNow);
      document.removeEventListener("click", pin, true);
    };
  }, []);

  function show() {
    hiddenRef.current = false;
    setHidden(false);
  }

  return { look, hidden, settled, show };
}

function Pill({
  label,
  icon,
  pillClass,
  dotClass,
  className = "",
  ...props
}: {
  label: string;
  icon: ReactNode;
  pillClass: string;
  dotClass: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      className={`inline-flex h-12 cursor-pointer items-center gap-3 rounded-full border bg-transparent pr-2.5 pl-5 text-base font-medium active:scale-[0.97] max-[360px]:pl-2.5 ${pillClass} ${className}`}
      {...props}
    >
      {/* On the narrowest phones only the icon shows; the button keeps its aria-label. */}
      <span className="max-[360px]:sr-only">{label}</span>
      <span aria-hidden="true" className={`inline-flex size-[30px] items-center justify-center rounded-full ${dotClass}`}>
        {icon}
      </span>
    </button>
  );
}

/** Press feedback, plus the bar's 250ms color change once it has settled. */
const pressMotion = "transition-[scale] duration-150 ease-out-quint";
const barPillMotion = "[transition:scale_150ms_var(--ease-out-quint),border-color_250ms_ease]";
const barDotMotion = "transition-[background-color] duration-[250ms] ease-[ease]";

/**
 * Sticky top bar and the full-screen menu.
 * From 1000px wide the bar shows the section links and a "Download resume" button;
 * below that, a Menu button opens the menu.
 * The menu is a native <dialog> opened with showModal(): the browser traps focus,
 * makes the page behind it inert, closes it on Esc and returns focus to the Menu button.
 * `hasCv` comes from the server (lib/cv.ts): this is a client component.
 */
export function SiteHeader({ hasCv }: { hasCv: boolean }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const bar = useBar();
  const looks = barLooks[bar.look];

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
      {/* Fixed, not sticky (9.2): the browser scrolls a focused element into view, and
          for a hidden sticky bar that meant jumping back to the top of the page. A fixed
          one is never scrolled to; focus coming in just brings it back (onFocus).
          Name, links and CV button take the bar's color (text-inherit, border-current),
          so they follow its 250ms change. */}
      <nav
        aria-label="Main"
        data-enter="bar"
        onFocus={bar.show}
        className={`gutter-x fixed inset-x-0 top-0 z-20 grid h-24 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-6 border-b ${looks.bar} ${bar.hidden && !open ? "-translate-y-full" : ""} ${bar.settled ? "bar-motion" : ""}`}
      >
        <a href="#top" className={`${nameClass} justify-self-start text-inherit no-underline`}>
          {site.name}
        </a>

        <ul className="col-start-2 m-0 hidden list-none items-center gap-[clamp(20px,2.4vw,40px)] justify-self-center p-0 text-[15px] font-medium min-[1000px]:flex">
          {sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className="text-inherit no-underline decoration-1 underline-offset-[6px] hover:underline"
              >
                {section.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="col-start-3 flex items-center gap-3 justify-self-end">
          <CvLink
            available={hasCv}
            className="hidden h-[42px] items-center border border-current px-[18px] text-sm font-medium tracking-[0.04em] whitespace-nowrap text-inherit no-underline transition-[scale] duration-150 ease-out-quint active:scale-[0.97] min-[1000px]:inline-flex"
          >
            Download resume
          </CvLink>
          <Pill
            label="Menu"
            pillClass={`${looks.pill} ${bar.settled ? barPillMotion : pressMotion}`}
            dotClass={`${looks.dot} ${bar.settled ? barDotMotion : ""}`}
            icon={<MenuIcon />}
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={openMenu}
            className="min-[1000px]:hidden"
          />
        </div>
      </nav>

      <dialog
        id="site-menu"
        ref={dialogRef}
        aria-label="Menu"
        onClose={() => setOpen(false)}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-black p-0 text-ivory scheme-dark backdrop:bg-black open:flex open:flex-col"
      >
        <div className="gutter-x flex h-24 shrink-0 items-center justify-between gap-4">
          <span className={nameClass}>{site.name}</span>
          <Pill
            label="Close"
            icon={<CloseIcon />}
            aria-label="Close menu"
            onClick={closeMenu}
            pillClass={`border-ivory/50 text-ivory ${pressMotion}`}
            dotClass="bg-ivory/16"
          />
        </div>

        <nav aria-label="Sections" className="flex grow items-center justify-center">
          <ul className="m-0 flex list-none flex-col items-center gap-0.5 p-0 text-center">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  onClick={(event) => goTo(event, section.id)}
                  className="font-display text-[clamp(48px,6vw,104px)] leading-[1.12] font-light tracking-[-0.03em] text-dark-dim no-underline hover:text-ivory focus-visible:text-ivory"
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mx-[clamp(20px,5vw,96px)] flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-dark-line pt-6 pb-10 text-[15px]">
          <a href={emailHref()} className="text-ivory">
            {site.email}
          </a>
          <CvLink
            available={hasCv}
            className="inline-flex h-11 items-center bg-ivory px-5 text-sm font-medium tracking-[0.04em] text-black no-underline transition-[background-color,scale] duration-150 ease-out-quint hover:bg-white hover:text-black active:scale-[0.97]"
          >
            Download resume (PDF)
          </CvLink>
        </div>
      </dialog>
    </>
  );
}
