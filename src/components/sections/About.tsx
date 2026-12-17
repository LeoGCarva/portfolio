import Image from "next/image";
import { about } from "@/content/about";
import { ImageSlot, Section } from "../Section";

export function About() {
  return (
    <Section id="about" title="About" band>
      <div className="flex flex-wrap items-start gap-x-[clamp(48px,6vw,120px)] gap-y-12">
        <figure className="m-0 flex min-w-[240px] flex-[0_1_400px] flex-col gap-3.5">
          {about.photo ? (
            <span data-reveal="image" className="relative block aspect-4/5 overflow-hidden rounded-[2px] border border-line bg-white">
              <Image
                src={about.photo}
                alt={about.photoAlt}
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                placeholder="blur"
                className="object-cover"
              />
            </span>
          ) : (
            <ImageSlot label="[Your photo]" onBand className="aspect-4/5" data-reveal="image" />
          )}
          <figcaption data-reveal className="text-sm text-muted">{about.photoCaption}</figcaption>
        </figure>

        <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-7">
          {/* 13.77em = 24ch in light Newsreader ("0" is 0.5736em wide). */}
          <p data-reveal className="max-w-[13.77em] font-display text-[clamp(32px,3vw,56px)] leading-[1.15] font-light tracking-[-0.02em]">
            {about.lead}
          </p>
          <div data-reveal className="flex flex-wrap gap-x-12 gap-y-5">
            {about.paragraphs.map((text) => (
              <p key={text} className="max-w-[27.6em] flex-[1_1_300px] leading-[1.7] text-muted">
                {text}
              </p>
            ))}
          </div>
        </div>
      </div>

      <div data-reveal className="flex flex-col gap-7 border-t border-line pt-[clamp(40px,3vw,56px)]">
        <h3 className="font-display text-[clamp(28px,2.2vw,40px)] leading-[1.1] tracking-[-0.015em]">Stack</h3>
        <div className="flex flex-wrap gap-x-[clamp(40px,4vw,80px)] gap-y-8">
          {about.stack.map(({ group, items }) => (
            <div key={group} className="flex flex-[1_1_220px] flex-col gap-3.5">
              <h4 className="text-sm font-medium text-muted">{group}</h4>
              <ul className="m-0 flex list-none flex-col gap-2 p-0 text-lg">
                {items.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
