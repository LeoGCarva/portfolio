import Image from "next/image";
import { projects, type Project } from "@/content/projects";
import { site } from "@/content/site";
import { ExternalLink, ImageSlot, Section, SectionAside } from "../Section";

/** Featured project (screenshot beside the text), then the others in a grid. */
export function Projects() {
  const [featured, ...others] = projects;

  return (
    <Section
      id="projects"
      title="Projects"
      aside={
        <SectionAside text="A selection of what I’ve built. Each project links to its live version and its code.">
          <ExternalLink href={site.github}>See all on GitHub</ExternalLink>
        </SectionAside>
      }
    >
      <article data-reveal className="flex flex-wrap items-center gap-x-[clamp(32px,4vw,72px)] gap-y-8">
        <Screenshot project={featured} sizes="(max-width: 1000px) 100vw, 55vw" className="min-w-0 flex-[1.5_1_520px]" />
        <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-5">
          <span className="text-sm text-muted">
            Featured project, {featured.category}, {featured.year}
          </span>
          <h3 className="font-display text-[clamp(40px,3.4vw,64px)] leading-[1.02] font-light tracking-[-0.03em]">
            {featured.name}
          </h3>
          {/* 27.6em = 46ch in Jost. */}
          <p className="max-w-[27.6em] text-lg leading-[1.6] text-soft">{featured.summary}</p>
          {featured.role && <p className="text-[15px] text-muted">My role: {featured.role}</p>}
          <Tags tags={featured.tags} />
          <ProjectLinks project={featured} />
        </div>
      </article>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-x-[clamp(24px,2.4vw,40px)] gap-y-12 border-t border-line pt-[clamp(40px,3vw,56px)]">
        {others.map((project, index) => (
          <article key={index} data-reveal className="flex flex-col gap-4">
            <Screenshot project={project} sizes="(max-width: 768px) 100vw, 30vw" />
            <span className="text-sm text-muted">
              {project.category}, {project.year}
            </span>
            <h3 className="font-display text-[clamp(28px,2.2vw,40px)] leading-[1.1] tracking-[-0.015em]">
              {project.name}
            </h3>
            <p className="text-base leading-[1.6] text-soft">{project.summary}</p>
            <Tags tags={project.tags} />
            <ProjectLinks project={project} />
          </article>
        ))}
      </div>
    </Section>
  );
}

function Screenshot({ project, sizes, className = "" }: { project: Project; sizes: string; className?: string }) {
  if (!project.image) {
    // A placeholder name keeps its own brackets out of the label: "[Project two screenshot]".
    const name = project.name.replace(/^\[(.*)\]$/, "$1");
    return <ImageSlot label={`[${name} screenshot]`} className={`aspect-16/10 ${className}`} />;
  }
  return (
    <span className={`relative block aspect-16/10 overflow-hidden rounded-[2px] border border-line bg-surface ${className}`}>
      <Image src={project.image} alt="" fill sizes={sizes} className="object-cover" />
    </span>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
      {tags.map((tag) => (
        <li key={tag} className="border border-line px-3 py-1.5 text-[13px] text-soft">
          {tag}
        </li>
      ))}
    </ul>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap gap-x-7 gap-y-3">
      <ExternalLink href={project.liveUrl} label={`View ${project.name} live`}>
        View live
      </ExternalLink>
      <ExternalLink href={project.codeUrl} label={`${project.name} code on GitHub`}>
        Code on GitHub
      </ExternalLink>
    </div>
  );
}
