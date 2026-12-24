import Image from "next/image";
import { about } from "@/content/about";
import { Section, SectionTitle, splitClass, splitMainClass, splitSideClass } from "../Section";

const photoClass = "w-full max-w-[400px] aspect-4/5 rounded-[14px] bg-slot";

export function About() {
  return (
    <Section id="about" tone="band" className={splitClass}>
      <div className={`flex flex-col gap-[clamp(28px,2.4vw,44px)] ${splitSideClass}`}>
        <SectionTitle id="about">About</SectionTitle>
        {about.photo ? (
          <div data-reveal="image" className={`relative overflow-hidden ${photoClass}`}>
            <Image
              src={about.photo}
              alt={about.photoAlt}
              fill
              sizes="(max-width: 440px) 100vw, 400px"
              placeholder="blur"
              className="object-cover"
            />
          </div>
        ) : (
          <div data-reveal="image" className={`flex items-center justify-center text-base ${photoClass}`}>
            [Your photo]
          </div>
        )}
      </div>

      <div className={`flex flex-col gap-8 ${splitMainClass}`}>
        {/* 18.1em = 26ch in Prata ("0" is 0.696em). */}
        <p
          data-reveal
          className="max-w-[18.1em] font-display text-[clamp(28px,2.3vw,42px)] leading-[1.22] tracking-[-0.012em] text-pretty"
        >
          {about.lead}
        </p>
        <div data-reveal className="flex flex-col gap-[18px]">
          {about.paragraphs.map((text) => (
            <p key={text} className="max-w-[34.72em] leading-[1.65]">
              {text}
            </p>
          ))}
        </div>
        <dl data-reveal aria-label="Stack" className="mt-2 border-b border-line">
          {about.stack.map(({ group, items }) => (
            <div key={group} className="flex flex-wrap gap-x-8 gap-y-1 border-t border-line py-[18px] leading-[1.5]">
              <dt className="flex-[0_0_190px] text-base leading-[1.5]">{group}</dt>
              <dd className="flex-[1_1_260px]">{items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
