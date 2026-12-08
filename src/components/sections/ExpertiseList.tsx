import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { expertise } from "@/data/home";

export function ExpertiseList() {
  return (
    <Section tone="surface" aria-labelledby="about-expertise-title">
      <Container>
        <SectionHeader
          align="split"
          eyebrow="What We Do"
          title="Our Areas of Expertise"
          description="The capabilities we bring to SMT line planning, PCBA production and factory expansion."
          titleId="about-expertise-title"
        />

        <div className="grid grid-cols-1 gap-x-space-xl md:grid-cols-2">
          {expertise.map((item, index) => (
            <Link
              key={item.anchor}
              href={`/services#${item.anchor}`}
              className="group flex items-start gap-space-md border-t border-surface-variant py-space-lg"
            >
              <span className="w-8 shrink-0 pt-0.5 font-label-md font-semibold text-secondary">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="flex-1">
                <h3 className="flex items-center justify-between gap-space-sm font-headline-sm text-on-surface transition-colors group-hover:text-secondary">
                  {item.title}
                  <Icon
                    name="arrow_forward"
                    size="xs"
                    className="shrink-0 text-secondary transition-transform group-hover:translate-x-1"
                  />
                </h3>
                <p className="mt-space-xs font-body-sm text-on-surface-variant">
                  {item.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}
