import Image from "next/image";

import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StatTile } from "@/components/ui/StatTile";
import { site } from "@/config/site";
import { aboutStory } from "@/data/about";
import { getCategories } from "@/data/categories";
import { expertise } from "@/data/home";

export function AboutStory() {
  const stats = [
    {
      value: `${site.yearsExperience}+`,
      label: "Years of industry experience",
    },
    {
      value: String(expertise.length).padStart(2, "0"),
      label: "Areas of expertise",
    },
    {
      value: String(getCategories().length).padStart(2, "0"),
      label: "Solution categories",
    },
  ];

  return (
    <Section tone="surface" aria-labelledby="about-story-title">
      <Container>
        <SectionHeader
          align="split"
          eyebrow="Our Story"
          title="Two Decades of Electronics Manufacturing Experience"
          description="A foundation built on practical experience with Juki Corporation's SMT Division and the complete PCBA production process."
          titleId="about-story-title"
        />

        <div className="grid grid-cols-1 items-start gap-space-xl lg:grid-cols-12">
          <div className="lg:col-span-7">
            {aboutStory.map((paragraph) => (
              <p
                key={paragraph.slice(0, 24)}
                className="mb-space-md font-body-lg leading-relaxed text-on-surface-variant last:mb-0"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-[420px] overflow-hidden rounded-xl bg-surface-container-high shadow-xl">
              <Image
                src="/placeholders/facility-floor.webp"
                alt="Electronics manufacturing facility floor with SMT production equipment"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-primary/70 via-transparent to-transparent p-space-xl">
                <div className="text-on-primary">
                  <span className="font-label-md uppercase tracking-wider text-secondary-fixed-dim">
                    JUKI Association
                  </span>
                  <p className="font-headline-md text-on-primary">
                    Project coordination &amp; technical support
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-space-xl grid grid-cols-1 gap-space-lg sm:grid-cols-3">
          {stats.map((stat) => (
            <StatTile key={stat.label} value={stat.value} label={stat.label} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
