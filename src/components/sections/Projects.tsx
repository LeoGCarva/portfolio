"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import { projects, type Project } from "@/content/projects";
import { ArrowLeftIcon, ArrowRightIcon } from "../icons";
import { ImageSlot, Section } from "../Section";

const roundButtonClass =
  "inline-flex size-[52px] cursor-pointer items-center justify-center rounded-full border border-line bg-transparent text-ivory hover:border-muted aria-disabled:cursor-default aria-disabled:opacity-35 aria-disabled:hover:border-line";

/**
 * Carousel from the 9.1 design: the track slides by one card width + gap per step.
 * Ways to move: prev/next buttons, the progress bars, clicking or focusing a card,
 * arrow keys while focus is inside, and swiping on touch screens.
 */
export function Projects() {
  const [selected, setSelected] = useState(0);
  const swipeStart = useRef<number | null>(null);
  const last = projects.length - 1;

  const go = (index: number) => setSelected(Math.max(0, Math.min(last, index)));

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key === "ArrowLeft") go(selected - 1);
    else if (event.key === "ArrowRight") go(selected + 1);
    else return;
    event.preventDefault();
  }

  function onPointerUp(event: React.PointerEvent) {
    if (swipeStart.current === null) return;
    const dx = event.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(dx) > 50) go(selected + (dx < 0 ? 1 : -1));
  }

  return (
    <Section
      id="projetos"
      title="Projetos"
      className=""
      headerClassName="gutter-x"
      aside={
        <div className="flex items-center gap-5">
          {/* tabular-nums: every digit is equally wide, so the label doesn't twitch from 1 to 2. */}
          <span aria-live="polite" className="text-[15px] tracking-[0.04em] text-muted tabular-nums">
            <span className="text-ivory">{selected + 1}</span> / {projects.length}
          </span>
          <button
            type="button"
            aria-label="Projeto anterior"
            aria-disabled={selected === 0}
            onClick={() => go(selected - 1)}
            className={roundButtonClass}
          >
            <ArrowLeftIcon />
          </button>
          <button
            type="button"
            aria-label="Próximo projeto"
            aria-disabled={selected === last}
            onClick={() => go(selected + 1)}
            className={roundButtonClass}
          >
            <ArrowRightIcon />
          </button>
        </div>
      }
    >
      {/* Arrow keys work anywhere in the track or on the progress bars. */}
      <div onKeyDown={onKeyDown} className="section-gap flex flex-col">
        <div
          onPointerDown={(event) => {
            if (event.pointerType !== "mouse") swipeStart.current = event.clientX;
          }}
          onPointerUp={onPointerUp}
          onPointerCancel={() => (swipeStart.current = null)}
          // overflow-clip (not hidden): a focused off-screen card can't scroll the track by itself.
          className="gutter-x touch-pan-y overflow-clip [--cw:clamp(280px,50vw,940px)] [--gap:clamp(24px,2.4vw,48px)]"
        >
          <ul
            className="m-0 flex list-none gap-(--gap) p-0 transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)]"
            style={{ transform: `translateX(calc(${selected} * -1 * (var(--cw) + var(--gap))))` } as CSSProperties}
          >
            {projects.map((project, index) => (
              <li
                key={index}
                className="flex-[0_0_var(--cw)] transition-opacity duration-500"
                style={{ opacity: index === selected ? 1 : 0.35 }}
              >
                <ProjectCard
                  project={project}
                  selected={index === selected}
                  onSelect={() => setSelected(index)}
                />
              </li>
            ))}
          </ul>
        </div>

        <div className="gutter-x flex gap-2.5">
          {projects.map((project, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Ir para o projeto ${index + 1}`}
              aria-current={index === selected}
              onClick={() => setSelected(index)}
              className="flex h-5 flex-1 cursor-pointer items-center border-0 bg-transparent p-0"
            >
              <span className={`h-px w-full ${index === selected ? "bg-ivory" : "bg-line"}`} />
            </button>
          ))}
        </div>
      </div>
    </Section>
  );
}

function ProjectCard({
  project,
  selected,
  onSelect,
}: {
  project: Project;
  selected: boolean;
  onSelect: () => void;
}) {
  const content = (
    <>
      {project.image ? (
        <span className="relative block aspect-16/10 w-full overflow-hidden rounded-[2px] border border-line bg-surface group-hover:border-muted">
          <Image
            src={project.image}
            alt=""
            fill
            sizes="(max-width: 768px) 90vw, 50vw"
            className="object-cover"
          />
        </span>
      ) : (
        <ImageSlot label={`[Captura de ${project.name}]`} className="aspect-16/10 group-hover:border-muted" />
      )}
      <span className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <span className="font-display text-[clamp(28px,2.4vw,44px)] leading-[1.1] tracking-[-0.01em]">
          {project.name}
        </span>
        <span className="text-[15px] text-muted">
          {project.category}, {project.stack}, {project.year}
        </span>
      </span>
    </>
  );

  const cardClass =
    "group flex w-full cursor-pointer flex-col gap-7 border-0 bg-transparent p-0 text-left text-inherit no-underline";

  // The selected card opens the project, if it has a link.
  if (selected && project.href) {
    return (
      <a href={project.href} target="_blank" rel="noopener" aria-label={`Abrir ${project.name}`} className={cardClass}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onSelect} onFocus={onSelect} aria-label={`Mostrar ${project.name}`} className={cardClass}>
      {content}
    </button>
  );
}
