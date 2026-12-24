"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import moon1 from "@/assets/moon/project-1.webp";
import moon2 from "@/assets/moon/project-2.webp";
import moon3 from "@/assets/moon/project-3.webp";
import moon4 from "@/assets/moon/project-4.webp";
import { projects, type Project } from "@/content/projects";
import { site } from "@/content/site";
import { ArrowLeftIcon, ArrowRightIcon } from "../icons";
import { ExternalLink, SectionTitle } from "../Section";

/** The Moon behind each screenshot, in turn. */
const moons = [moon1, moon2, moon3, moon4];

const last = projects.length - 1;
const clamp = (index: number) => Math.max(0, Math.min(last, index));
const twoDigits = (value: number) => String(value).padStart(2, "0");

/** The pointer has to move this far sideways to start a drag, and this far to change project. */
const DRAG_START = 8;
const DRAG_CHANGE = 48;

/**
 * Carousel (styles in projects.css). Ways to move it: the arrows, the progress bars, a click
 * on a card, the arrow keys while one of the buttons has the focus, and dragging sideways.
 */
export function Projects() {
  const [selected, setSelected] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);
  /** The last press was a drag, so the click that ends it doesn't select a card. */
  const dragged = useRef(false);

  function onKeyDown(event: KeyboardEvent) {
    // Not from a card's links: they hide when another card is selected, and the focus would be lost.
    if (!(event.target as Element).closest("button")) return;
    if (event.key === "ArrowLeft") setSelected(clamp(selected - 1));
    else if (event.key === "ArrowRight") setSelected(clamp(selected + 1));
    else return;
    event.preventDefault();
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    const track = event.currentTarget;
    const list = listRef.current;
    if (!list || !event.isPrimary || event.button !== 0 || (event.target as Element).closest("a")) return;
    const { pointerId, clientX: startX, clientY: startY } = event;
    const listening = new AbortController();
    const { signal } = listening;
    let moved = 0;
    let caught = 0;
    let dragging = false;
    dragged.current = false;

    const onMove = (move: globalThis.PointerEvent) => {
      if (move.pointerId !== pointerId) return;
      moved = move.clientX - startX;
      if (!dragging) {
        if (Math.abs(moved) <= DRAG_START || Math.abs(moved) <= Math.abs(move.clientY - startY)) return;
        dragging = true;
        // Caught while still sliding: go on from where it is, not from where it was going.
        const position = () => new DOMMatrix(getComputedStyle(list).transform).m41;
        const sliding = position();
        track.setAttribute("data-dragging", "");
        caught = sliding - position();
        window.getSelection()?.removeAllRanges();
      }
      // Past the first and last cards it follows with resistance.
      const atEdge = (selected === 0 && moved > 0) || (selected === last && moved < 0);
      track.style.setProperty("--drag", `${(caught + (atEdge ? moved * 0.25 : moved)).toFixed(1)}px`);
    };
    const onEnd = (end: globalThis.PointerEvent) => {
      if (end.pointerId !== pointerId) return;
      listening.abort();
      if (!dragging) return;
      dragged.current = true;
      track.removeAttribute("data-dragging");
      track.style.removeProperty("--drag");
      if (end.type === "pointerup" && Math.abs(moved) > DRAG_CHANGE) setSelected(clamp(selected + (moved < 0 ? 1 : -1)));
    };
    window.addEventListener("pointermove", onMove, { signal });
    window.addEventListener("pointerup", onEnd, { signal });
    window.addEventListener("pointercancel", onEnd, { signal });
  }

  return (
    <section
      id="projects"
      data-tone="white"
      aria-labelledby="t-projects"
      onKeyDown={onKeyDown}
      className="projects section-py relative bg-white"
    >
      <div className="wrap flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
        <SectionTitle
          id="projects"
          className="-ml-[0.03em] font-display text-[clamp(56px,7vw,128px)] leading-none tracking-[-0.03em]"
        >
          Projects
        </SectionTitle>
        <div data-reveal className="projects-controls">
          <p className="text-[17px] whitespace-nowrap tabular-nums">
            <span className="sr-only">Project </span>
            <span className="font-semibold">{twoDigits(selected + 1)}</span> <span aria-hidden="true">/</span>
            <span className="sr-only"> of </span> {twoDigits(projects.length)}
          </p>
          <div className="flex gap-2.5">
            <button
              type="button"
              aria-label="Previous project"
              aria-controls="projects-list"
              aria-disabled={selected === 0}
              onClick={() => setSelected(clamp(selected - 1))}
              className="projects-arrow"
            >
              <ArrowLeftIcon />
            </button>
            <button
              type="button"
              aria-label="Next project"
              aria-controls="projects-list"
              aria-disabled={selected === last}
              onClick={() => setSelected(clamp(selected + 1))}
              className="projects-arrow"
            >
              <ArrowRightIcon />
            </button>
          </div>
        </div>
      </div>

      <div data-reveal onPointerDown={onPointerDown} className="projects-track">
        <ul
          ref={listRef}
          id="projects-list"
          className="projects-list"
          style={{ "--selected": selected } as CSSProperties}
        >
          {projects.map((project, index) => (
            <li
              key={index}
              data-selected={index === selected}
              onClick={() => {
                if (!dragged.current) setSelected(index);
              }}
              className="project"
            >
              <ProjectCard project={project} index={index} />
            </li>
          ))}
        </ul>
      </div>

      <div data-reveal className="wrap projects-footer">
        <div role="group" aria-label="Choose a project" className="projects-bars">
          {projects.map((project, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Project ${index + 1} of ${projects.length}: ${project.name}`}
              aria-current={index === selected}
              data-filled={index <= selected}
              onClick={() => setSelected(index)}
            >
              <span />
            </button>
          ))}
        </div>
        <ExternalLink href={site.github}>See all on GitHub</ExternalLink>
      </div>

      <p aria-live="polite" className="sr-only">
        Project {selected + 1} of {projects.length}: {projects[selected].name}
      </p>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <>
      <div className="project-moon">
        <Image
          src={moons[index % moons.length]}
          alt=""
          fill
          sizes="(max-width: 639px) 78vw, (max-width: 1023px) 62vw, 44vw"
          draggable={false}
          className="object-cover"
        />
        <div className="project-window">
          {project.image ? (
            <Image
              src={project.image}
              alt=""
              fill
              sizes="(max-width: 639px) 56vw, (max-width: 1023px) 40vw, 28vw"
              draggable={false}
              className="object-cover"
            />
          ) : (
            // A placeholder name keeps its own brackets out of the label: "[Project two screenshot]".
            `[${project.name.replace(/^\[(.*)\]$/, "$1")} screenshot]`
          )}
        </div>
      </div>
      <div className="project-heading">
        <span aria-hidden="true" className="project-number">
          {twoDigits(index + 1)}
        </span>
        <h3 className="project-name">{project.name}</h3>
        <span className="whitespace-nowrap">{project.year}</span>
      </div>
      <div className="project-details">
        <p className="project-stack">
          {project.category} · {project.tags.join(", ")}
        </p>
        <div className="project-links">
          <ExternalLink href={project.liveUrl} label={`View ${project.name} live`}>
            View live
          </ExternalLink>
          <ExternalLink href={project.codeUrl} label={`${project.name} code on GitHub`}>
            Code on GitHub
          </ExternalLink>
        </div>
      </div>
    </>
  );
}
