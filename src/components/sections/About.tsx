import Image from "next/image";
import { about } from "@/content/about";
import { site } from "@/content/site";
import { ImageSlot, Section } from "../Section";

export function About() {
  const facts = [
    { label: "Localização", value: site.location },
    { label: "Foco", value: site.focus },
    { label: "Disponibilidade", value: site.availability },
  ];

  return (
    <Section id="sobre" title="Sobre">
      <div className="flex flex-wrap items-start gap-x-[clamp(48px,6vw,120px)] gap-y-14">
        <figure className="m-0 flex min-w-[260px] flex-[0_1_460px] flex-col gap-3.5">
          {about.photo ? (
            <span className="relative block aspect-4/5 overflow-hidden rounded-[2px] border border-line bg-surface">
              <Image
                src={about.photo}
                alt={about.photoAlt}
                fill
                sizes="(max-width: 768px) 100vw, 460px"
                placeholder="blur"
                className="object-cover"
              />
            </span>
          ) : (
            <ImageSlot label="[Sua foto]" className="aspect-4/5" />
          )}
          <figcaption className="text-sm text-muted">{about.photoCaption}</figcaption>
        </figure>

        <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-8">
          <p className="max-w-[13.63em] font-display text-[clamp(32px,3vw,56px)] leading-[1.15] tracking-[-0.01em]">
            {about.lead}
          </p>
          <div className="flex flex-wrap gap-x-12 gap-y-6">
            {about.paragraphs.map((text) => (
              <p key={text} className="max-w-[27.6em] flex-[1_1_300px] leading-[1.7] text-muted">
                {text}
              </p>
            ))}
          </div>
          <dl className="mt-4 max-w-[640px] border-b border-line text-base">
            {facts.map((fact) => (
              <div key={fact.label} className="flex justify-between gap-6 border-t border-line py-4">
                <dt className="text-muted">{fact.label}</dt>
                <dd className="m-0 text-right">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
