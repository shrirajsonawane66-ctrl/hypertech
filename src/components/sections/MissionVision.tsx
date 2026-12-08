import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { aboutStatements } from "@/data/about";

export function MissionVision() {
  return (
    <Section tone="container-low" aria-labelledby="about-mission-title">
      <Container>
        <SectionHeader
          eyebrow="What Drives Us"
          title="Mission, Vision & Approach"
          description="The principles behind how we plan SMT projects and support electronics manufacturers."
          titleId="about-mission-title"
        />

        <div className="grid grid-cols-1 gap-space-lg md:grid-cols-3">
          {aboutStatements.map((statement) => (
            <div
              key={statement.title}
              className="flex flex-col rounded-xl bg-surface p-space-xl shadow-sm"
            >
              <div className="mb-space-lg flex h-12 w-12 items-center justify-center rounded-lg bg-primary-container text-on-primary">
                <Icon name={statement.icon} />
              </div>
              <h3 className="mb-space-sm font-headline-sm text-on-surface">
                {statement.title}
              </h3>
              <p className="font-body-sm leading-relaxed text-on-surface-variant">
                {statement.body}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
