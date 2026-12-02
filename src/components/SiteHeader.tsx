"use client";

import { useRef, useState, type ReactNode } from "react";
import { emailHref, sections, site } from "@/content/site";
import { CloseIcon, MenuIcon } from "./icons";

/** 3-column bar shared by the sticky nav and the open menu: empty | brand | pill. */
const barClass =
  "gutter-x grid h-[120px] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-4";

const brandClass =
  "pl-[0.24em] text-xl font-medium tracking-[0.24em] whitespace-nowrap uppercase no-underline max-sm:text-base max-sm:tracking-[0.2em]";

function Pill({
  label,
  icon,
  ...props
}: { label: string; icon: ReactNode } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      className="inline-flex h-[52px] cursor-pointer items-center gap-3.5 justify-self-end rounded-full border border-line bg-[rgba(20,20,20,0.7)] pr-2.5 pl-[22px] text-base font-medium text-ivory backdrop-blur-[10px] max-sm:pl-2.5"
      {...props}
    >
      {/* On phones only the icon shows; the button keeps its aria-label. */}
      <span className="max-sm:sr-only">{label}</span>
      <span aria-hidden="true" className="inline-flex size-8 items-center justify-center rounded-full bg-line">
        {icon}
      </span>
    </button>
  );
}

/**
 * Sticky top bar (Portfolio + Menu) and the full-screen menu.
 * The menu is a native <dialog> opened with showModal(): the browser traps focus,
 * makes the page behind it inert, closes it on Esc and returns focus to the Menu button.
 */
export function SiteHeader() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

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
      <nav
        aria-label="Principal"
        className={`${barClass} sticky top-0 z-20 -mb-[120px] bg-linear-to-b from-black/90 via-black/55 via-60% to-transparent`}
      >
        <span />
        <a href="#inicio" className={brandClass}>
          Portfolio
        </a>
        <Pill
          label="Menu"
          icon={<MenuIcon />}
          aria-label="Abrir menu"
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={openMenu}
        />
      </nav>

      <dialog
        id="site-menu"
        ref={dialogRef}
        aria-label="Menu"
        onClose={() => setOpen(false)}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-black p-0 text-ivory backdrop:bg-black open:flex open:flex-col"
      >
        <div className={`${barClass} shrink-0`}>
          <span />
          <span className={brandClass}>Portfolio</span>
          <Pill label="Fechar" icon={<CloseIcon />} aria-label="Fechar menu" onClick={closeMenu} />
        </div>

        <nav aria-label="Seções" className="flex grow items-center justify-center">
          <ul className="m-0 flex list-none flex-col items-center gap-0.5 p-0 text-center">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  onClick={(event) => goTo(event, section.id)}
                  className="font-display text-[clamp(52px,6vw,112px)] leading-[1.1] tracking-[-0.02em] text-dim no-underline hover:text-ivory focus-visible:text-ivory"
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mx-[clamp(20px,5vw,96px)] flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-line pt-7 pb-11 text-[15px] text-muted">
          <a href={emailHref()}>{site.email}</a>
          <span>{site.availabilityNote}</span>
        </div>
      </dialog>
    </>
  );
}
