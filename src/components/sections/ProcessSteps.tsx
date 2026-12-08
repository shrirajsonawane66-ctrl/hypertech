import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { processSteps } from "@/data/home";

export function ProcessSteps() {
  return (
    <section className="w-full bg-surface py-space-xl">
      <Container>
        <SectionHeader
          eyebrow="Step-by-Step Methodology"
          title="Our Proven Implementation Process"
          description="A structured, risk-free roadmap guiding your SMT project from initial concept to full-scale production."
        />

        <div className="relative grid grid-cols-1 gap-space-lg md:grid-cols-5">
          {processSteps.map((step) => (
            <div
              key={step.number}
              className="relative flex flex-col items-start rounded-xl bg-surface-container-low p-space-lg"
            >
              <span
                aria-hidden="true"
                className="mb-space-sm font-headline-xl text-secondary/30"
              >
                {step.number}
              </span>
              <h3 className="mb-space-xs font-headline-sm text-on-surface">
                {step.title}
              </h3>
              <p className="font-body-sm text-on-surface-variant">{step.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
